"use client";

import * as React from "react";
import { ImagePlus } from "lucide-react";

/*
 * Shows a screenshot from /public if it exists, otherwise a labelled drop-zone
 * placeholder telling Auri exactly where to put the picture. Swap nothing in
 * code: drop the file at the shown path and it appears.
 */
export function ExampleImage({ src, label }: { src: string; label?: string }) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-card-2 px-4 py-6 text-center">
        <ImagePlus className="size-5 text-muted" strokeWidth={1.5} />
        <p className="text-[11px] leading-relaxed text-muted">
          Add a screenshot at
          <br />
          <code className="text-foreground/75">public{src}</code>
        </p>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={label ?? "Example"}
      onError={() => setFailed(true)}
      className="w-full rounded-lg border border-border object-cover"
      loading="lazy"
    />
  );
}
