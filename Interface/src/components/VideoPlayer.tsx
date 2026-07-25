import { useEffect, useState } from 'react';

type VideoPlayerProps = {
  label: string;
  posterSrc?: string;
  src: string;
};

export function VideoPlayer({ label, posterSrc, src }: VideoPlayerProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  return (
    <div className="video-frame">
      <video controls onError={() => setHasError(true)} preload="metadata" poster={posterSrc}>
        <source src={src} type="video/mp4" />
      </video>
      {hasError}
      <span className="video-label">{label}</span>
    </div>
  );
}
