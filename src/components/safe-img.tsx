"use client";

import { useEffect, useRef, useState } from "react";

/**
 * An <img> for photos loaded from Pexels. If the photo fails (slow network, blocked CDN),
 * it shows `fallback` instead of the browser's broken-image icon. With no fallback, the box's
 * own background colour shows through.
 */
export function SafeImg({ fallback = null, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { fallback?: React.ReactNode }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // The error can fire before React hydrates; catch that case too.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0 && el.currentSrc) setFailed(true);
  }, []);

  if (failed) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img ref={ref} {...props} onError={() => setFailed(true)} />;
}
