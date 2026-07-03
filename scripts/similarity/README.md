# Similarity Script

Run the script from an activated environment:

```bat
python "D:\XAI Video Project\scripts\similarity\clip_similarityexplanations.py" --data-dir "D:\XAI Video Project\scripts\similarity\10k" --split train --samples 8 --top-k 2 --prompt "car" --prompt "traffic light" --prompt "pedestrian" --prompt "zebra crossing" --output-dir "D:\XAI Video Project\scripts\similarity\output_sample"
```

Full run:

```bat
python "D:\XAI Video Project\scripts\similarity\clip_similarityexplanations.py" --data-dir "D:\XAI Video Project\scripts\similarity\10k" --split train --prompt "car" --prompt "traffic light" --prompt "pedestrian" --prompt "zebra crossing" --output-dir "D:\XAI Video Project\scripts\similarity\output_10k"
```

Install dependencies with:

```bat
python -m pip install -r "D:\XAI Video Project\scripts\similarity\requirements.txt"
```
