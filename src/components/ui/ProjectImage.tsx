"use client";
import { useState } from "react";

interface Props {
  src: string;
  alt: string;
  icon?: string;
}

export default function ProjectImage({ src, alt, icon = "📷" }: Props) {
  const [error, setError] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-md border border-surface-border bg-gradient-to-br from-accent-dim/20 via-accent-glow/10 to-teal-dim/20">
      {/* Placeholder content — visible when image not found */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-2 text-center">
        <span className="text-2xl opacity-80">{icon}</span>
        <span className="text-[8px] font-mono uppercase tracking-wider text-text-tertiary">
          drop image at
        </span>
        <code className="text-[9px] font-mono text-accent break-all leading-tight">
          public{src}
        </code>
      </div>

      {/* Actual image — overlays placeholder when loaded, hides on 404 */}
      {!error && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}
