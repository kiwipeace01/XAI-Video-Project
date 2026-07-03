#!/usr/bin/env python
"""CLI for CLIP text-to-image similarity search."""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any


DEFAULT_DATASET = "Trkkk/text_to_img_street_scene"
DEFAULT_MODEL = "openai/clip-vit-base-patch32"


@dataclass
class SearchHit:
    index: int
    score: float
    metadata: str | None
    image_name: str
    image: Any


@dataclass
class RuntimeDeps:
    np: Any
    torch: Any
    load_dataset: Any
    cosine_similarity: Any
    clip_model_cls: Any
    clip_processor_cls: Any


@dataclass
class LoadedDataset:
    source: str
    identifier: str
    split: str
    image_column: str
    rows: list[dict[str, Any]]
    embeddings: Any


def slugify(value: str) -> str:
    normalized = re.sub(r"[^a-zA-Z0-9]+", "-", value.strip().lower()).strip("-")
    return normalized or "query"


def unique_slug(value: str, counts: dict[str, int]) -> str:
    base_slug = slugify(value)
    count = counts.get(base_slug, 0)
    counts[base_slug] = count + 1
    return base_slug if count == 0 else f"{base_slug}-{count + 1}"


def sanitize_filename(value: str) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9._-]+", "_", value.strip()).strip("._-")
    return cleaned or "image"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Run CLIP text-to-image similarity search and export results.",
    )
    parser.add_argument(
        "--prompt",
        dest="prompts",
        action="append",
        help="Prompt to search for. Repeat exactly 4 times.",
    )
    parser.add_argument(
        "--dataset",
        default=DEFAULT_DATASET,
        help=f"Hugging Face dataset id when --data-dir is not used. Default: {DEFAULT_DATASET}",
    )
    parser.add_argument(
        "--data-dir",
        help="Local image folder to search. If provided, the script uses it instead of --dataset.",
    )
    parser.add_argument(
        "--split",
        default="train",
        help="Dataset split to load. Default: train",
    )
    parser.add_argument(
        "--samples",
        type=int,
        help="Number of dataset rows to index. Default: use the full split",
    )
    parser.add_argument(
        "--top-k",
        type=int,
        default=4,
        help="Number of matches to export per prompt. Default: 4",
    )
    parser.add_argument(
        "--output-dir",
        default=str(Path(__file__).resolve().parent / "output"),
        help="Directory for results.json and per-prompt image folders.",
    )

    args = parser.parse_args()
    if not args.prompts:
        parser.error("--prompt must be provided exactly 4 times")
    if len(args.prompts) != 4:
        parser.error("--prompt must be provided exactly 4 times")

    if args.samples is not None and args.samples <= 0:
        parser.error("--samples must be greater than 0")
    if args.top_k <= 0:
        parser.error("--top-k must be greater than 0")

    return args


def import_runtime_dependencies() -> RuntimeDeps:
    try:
        import numpy as np
        import torch
        from datasets import load_dataset
        from sklearn.metrics.pairwise import cosine_similarity
        from transformers import CLIPModel, CLIPProcessor
    except ModuleNotFoundError as exc:
        missing = exc.name or "required package"
        raise RuntimeError(
            f"Missing dependency '{missing}'. Install them with: "
            "python -m pip install -r requirements.txt"
        ) from exc

    return RuntimeDeps(
        np=np,
        torch=torch,
        load_dataset=load_dataset,
        cosine_similarity=cosine_similarity,
        clip_model_cls=CLIPModel,
        clip_processor_cls=CLIPProcessor,
    )


def resolve_device(torch: Any) -> Any:
    return torch.device("cuda" if torch.cuda.is_available() else "cpu")


def load_clip(runtime: RuntimeDeps, device: Any) -> tuple[Any, Any]:
    print(f"Loading model '{DEFAULT_MODEL}' on {device}...")
    model = runtime.clip_model_cls.from_pretrained(DEFAULT_MODEL).to(device)
    processor = runtime.clip_processor_cls.from_pretrained(DEFAULT_MODEL)
    model.eval()
    return model, processor


def normalize_embedding(vector: Any, np: Any) -> Any:
    norm = np.linalg.norm(vector)
    if norm == 0:
        raise RuntimeError("Encountered a zero-norm embedding.")
    return vector / norm


def extract_feature_tensor(output: Any) -> Any:
    if hasattr(output, "cpu"):
        return output

    for attr_name in ("pooler_output", "image_embeds", "text_embeds"):
        value = getattr(output, attr_name, None)
        if value is not None and hasattr(value, "cpu"):
            return value

    raise RuntimeError(
        "CLIP feature extraction returned an unsupported output type. "
        f"Received: {type(output).__name__}"
    )


def encode_image(image: Any, model: Any, processor: Any, device: Any, runtime: RuntimeDeps) -> Any:
    pixel_values = processor(images=image, return_tensors="pt").pixel_values.to(device)
    with runtime.torch.no_grad():
        output = model.get_image_features(pixel_values=pixel_values)
        embedding = extract_feature_tensor(output).cpu().numpy().squeeze()
    return normalize_embedding(embedding, runtime.np)


def encode_text(prompt: str, model: Any, processor: Any, device: Any, runtime: RuntimeDeps) -> Any:
    inputs = processor(text=prompt, return_tensors="pt", padding=True).to(device)
    with runtime.torch.no_grad():
        output = model.get_text_features(**inputs)
        embedding = extract_feature_tensor(output).cpu().numpy().squeeze()
    return normalize_embedding(embedding, runtime.np)


def infer_image_column(dataset: Any) -> str:
    if "image" in dataset.column_names:
        return "image"

    for column_name, feature in dataset.features.items():
        if feature.__class__.__name__ == "Image":
            return column_name

    raise ValueError(
        "Could not infer an image column from the dataset. "
        f"Available columns: {dataset.column_names}"
    )


def extract_optional_metadata(row: dict[str, Any], image_column: str) -> str | None:
    for preferred_column in ("caption", "text", "description", "label", "labels"):
        value = row.get(preferred_column)
        if preferred_column != image_column and value is not None:
            return str(value)

    for column_name, value in row.items():
        if column_name != image_column and value is not None and isinstance(value, (str, int, float)):
            return str(value)

    return None


def infer_image_name(row: dict[str, Any], image_column: str, index: int) -> str:
    image = row.get(image_column)
    filename = getattr(image, "filename", None)
    if filename:
        return Path(str(filename)).name

    for key in ("file_name", "filename", "image_name", "path", "name", "id"):
        value = row.get(key)
        if key != image_column and value is not None:
            return Path(str(value).strip()).name

    return f"image_{index:06d}.png"


def resolve_split(split: str, samples: int | None) -> str:
    return split if samples is None else f"{split}[:{samples}]"


def load_rows(dataset: Any) -> list[dict[str, Any]]:
    rows = list(dataset)
    if not rows:
        raise RuntimeError("The selected dataset split is empty.")
    return rows


def load_reference_set(
    runtime: RuntimeDeps,
    data_dir: str | None,
    dataset_name: str,
    split: str,
    samples: int | None,
    model: Any,
    processor: Any,
    device: Any,
) -> LoadedDataset:
    split_spec = resolve_split(split, samples)
    if data_dir:
        source = "imagefolder"
        identifier = str(Path(data_dir).resolve())
        print(f"Loading image folder dataset from '{identifier}' split '{split_spec}'...")
        dataset = runtime.load_dataset("imagefolder", data_dir=data_dir, split=split_spec)
    else:
        source = "hf"
        identifier = dataset_name
        print(f"Loading dataset '{identifier}' split '{split_spec}'...")
        dataset = runtime.load_dataset(identifier, split=split_spec)

    image_column = infer_image_column(dataset)
    print(f"Using image column '{image_column}'.")

    rows = load_rows(dataset)
    print(f"Indexing {len(rows)} images...")
    embeddings = runtime.np.stack(
        [encode_image(row[image_column], model, processor, device, runtime) for row in rows]
    )
    return LoadedDataset(
        source=source,
        identifier=identifier,
        split=split,
        image_column=image_column,
        rows=rows,
        embeddings=embeddings,
    )


def search_prompt(
    prompt: str,
    reference_set: LoadedDataset,
    model: Any,
    processor: Any,
    device: Any,
    runtime: RuntimeDeps,
    top_k: int,
) -> list[SearchHit]:
    query_embedding = encode_text(prompt, model, processor, device, runtime)
    similarities = runtime.cosine_similarity(
        query_embedding.reshape(1, -1), reference_set.embeddings
    ).flatten()
    top_indices = runtime.np.argsort(similarities)[-top_k:][::-1]

    hits: list[SearchHit] = []
    for index in top_indices:
        row = reference_set.rows[int(index)]
        hits.append(
            SearchHit(
                index=int(index),
                score=float(similarities[int(index)]),
                metadata=extract_optional_metadata(row, reference_set.image_column),
                image_name=infer_image_name(row, reference_set.image_column, int(index)),
                image=row[reference_set.image_column],
            )
        )
    return hits


def print_results(prompt: str, hits: list[SearchHit]) -> None:
    print(f"\nPrompt: {prompt}")
    for rank, hit in enumerate(hits, start=1):
        metadata_preview = ""
        if hit.metadata:
            metadata_preview = hit.metadata.replace("\n", " ").strip()
            if len(metadata_preview) > 80:
                metadata_preview = f"{metadata_preview[:77]}..."
            metadata_preview = f" metadata={metadata_preview}"
        print(f"  {rank}. idx={hit.index} score={hit.score:.4f}{metadata_preview}")


def export_results(
    results: list[tuple[str, list[SearchHit]]],
    output_dir: Path,
    reference_set: LoadedDataset,
    samples: int | None,
) -> Path:
    output_dir.mkdir(parents=True, exist_ok=True)
    prompt_slug_counts: dict[str, int] = {}
    prompt_payloads: list[dict[str, Any]] = []
    saved_image_count = 0

    for prompt, hits in results:
        prompt_slug = unique_slug(prompt, prompt_slug_counts)
        prompt_dir = output_dir / prompt_slug
        prompt_dir.mkdir(parents=True, exist_ok=True)

        hit_payloads: list[dict[str, Any]] = []
        for rank, hit in enumerate(hits, start=1):
            source_stem = Path(hit.image_name).stem or f"image_{hit.index:06d}"
            saved_name = f"rank_{rank:02d}_{sanitize_filename(source_stem)}.png"
            image_path = prompt_dir / saved_name
            hit.image.save(image_path)
            saved_image_count += 1

            hit_payloads.append(
                {
                    "rank": rank,
                    "index": hit.index,
                    "score": hit.score,
                    "metadata": hit.metadata,
                    "image_name": hit.image_name,
                    "saved_image": str(image_path.relative_to(output_dir)).replace("\\", "/"),
                }
            )

        prompt_payloads.append(
            {
                "prompt": prompt,
                "prompt_slug": prompt_slug,
                "output_dir": prompt_slug,
                "hits": hit_payloads,
            }
        )

    payload = {
        "dataset_source": reference_set.source,
        "dataset": reference_set.identifier,
        "split": reference_set.split,
        "samples": samples,
        "model": DEFAULT_MODEL,
        "image_column": reference_set.image_column,
        "prompts": prompt_payloads,
    }
    results_path = output_dir / "results.json"
    results_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Saved results to {results_path}")
    print(f"Saved {saved_image_count} matched images under {output_dir}")
    return results_path


def main() -> int:
    args = parse_args()
    try:
        runtime = import_runtime_dependencies()
        device = resolve_device(runtime.torch)
        model, processor = load_clip(runtime, device)
        reference_set = load_reference_set(
            runtime=runtime,
            data_dir=args.data_dir,
            dataset_name=args.dataset,
            split=args.split,
            samples=args.samples,
            model=model,
            processor=processor,
            device=device,
        )

        results: list[tuple[str, list[SearchHit]]] = []
        top_k = min(args.top_k, len(reference_set.rows))
        for prompt in args.prompts:
            hits = search_prompt(
                prompt=prompt,
                reference_set=reference_set,
                model=model,
                processor=processor,
                device=device,
                runtime=runtime,
                top_k=top_k,
            )
            print_results(prompt, hits)
            results.append((prompt, hits))

        export_results(
            results=results,
            output_dir=Path(args.output_dir).resolve(),
            reference_set=reference_set,
            samples=args.samples,
        )
        return 0
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
