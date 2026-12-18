"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

/** A full-column project illustration with a fallback for failed loads. */
export function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);
  // An image that failed before hydration fired its error event before React
  // was listening, so onError never runs. Check once the element is attached.
  const checkLoaded = useCallback((el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth === 0) setImageError(true);
  }, []);

  if (imageError) {
    return <div className="absolute inset-0 bg-muted" aria-hidden />;
  }

  return (
    <Image
      ref={checkLoaded}
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 672px) 624px, calc(100vw - 48px)"
      className="object-cover"
      onError={() => setImageError(true)}
    />
  );
}
