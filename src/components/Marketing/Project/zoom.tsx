"use client";

import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

/**
 * Wraps an image (or any block) and opens it full-size in a lightbox on click.
 * If `src` is missing, it just renders children.
 */
export function Zoom({ src, alt = "", children }: { src?: string; alt?: string; children: ReactNode }) {
  if (!src) return <>{children}</>;
  return (
    <Dialog>
      <DialogTrigger aria-label="View larger image" className="group block w-full cursor-zoom-in text-left">
        {children}
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="on-ink w-max max-w-[94vw] place-items-center p-2 sm:max-w-[94vw] [&>[data-slot=dialog-close]]:top-4 [&>[data-slot=dialog-close]]:right-4 [&>[data-slot=dialog-close]]:bg-foreground [&>[data-slot=dialog-close]]:text-background"
      >
        <DialogTitle className="sr-only">{alt || "Larger image"}</DialogTitle>
        {/* eslint-disable-next-line @next/next/no-img-element -- full-size original, any aspect ratio */}
        <img src={src} alt={alt} className="max-h-[88dvh] w-[90vw] object-contain" />
      </DialogContent>
    </Dialog>
  );
}
