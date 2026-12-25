"use client";

import { useEffect, useRef, useState } from "react";

type ProjectPreviewProps = {
  src: string;
  alt: string;
};

export function ProjectPreview({ src, alt }: ProjectPreviewProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete) {
      setStatus(image.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  return (
    <div className={`project-preview-frame${status === "loaded" ? " is-loaded" : ""}`}>
      {status === "loading" && <div className="preview-skeleton" role="status">Loading project preview</div>}
      {status === "error" ? (
        <div className="project-preview-empty" role="img" aria-label={`Preview unavailable for ${alt}`}>
          <span>Preview unavailable</span>
        </div>
      ) : (
        <img
          ref={imageRef}
          className="preview"
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}
