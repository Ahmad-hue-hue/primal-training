import type { ReactNode } from "react";

interface MediaFrameProps {
  children: ReactNode;
  className?: string;
  overlay?: "none" | "bottom" | "hero";
}

export default function MediaFrame({
  children,
  className = "",
  overlay = "none",
}: MediaFrameProps) {
  return (
    <div className={`image-zoom group relative overflow-hidden ${className}`}>
      {children}
      {overlay === "hero" ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/50 via-black/10 to-transparent"
        />
      ) : null}
      {overlay === "bottom" ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent"
        />
      ) : null}
    </div>
  );
}
