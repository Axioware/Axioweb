import { ImageIcon, ZoomIn } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { CaseStudyScreenshot as Screenshot } from "@/data/homepageCaseStudy";
import { cn } from "@/lib/utils";

interface CaseStudyScreenshotProps {
  screenshot: Screenshot;
  kind: "dashboard" | "conversation";
  onOpenChange?: (open: boolean) => void;
  previewClassName?: string;
}

export default function CaseStudyScreenshot({ screenshot, kind, onOpenChange, previewClassName }: CaseStudyScreenshotProps) {
  const { title, image } = screenshot;
  const isDashboard = kind === "dashboard";

  if (!image) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-secondary-dark bg-secondary/50 px-4 text-center text-sm font-medium text-muted-foreground",
          isDashboard ? "aspect-video" : "aspect-[4/5]",
        )}
      >
        <ImageIcon className="size-6 text-primary/60" aria-hidden="true" />
        {isDashboard ? "Dashboard screenshot pending" : "Conversation screenshot pending"}
      </div>
    );
  }

  const { srcSet, ...fullImage } = image;

  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "group relative block w-full overflow-hidden rounded-2xl bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            isDashboard && "rounded-xl border border-white/25 bg-primary-dark p-0.5 shadow-medium sm:p-1",
          )}
          aria-label={`Enlarge screenshot: ${title}`}
        >
          <img {...fullImage} srcSet={srcSet} sizes={srcSet ? "(min-width: 1024px) 580px, calc(100vw - 80px)" : undefined} loading="lazy" decoding="async" className={cn("block h-auto w-full", isDashboard && "rounded-lg", previewClassName)} />
          <span className={cn(
            "absolute right-2 flex items-center justify-center rounded-full bg-white text-primary shadow-soft group-hover:bg-secondary",
            isDashboard ? "top-2 size-8" : "bottom-3 size-10",
          )}>
            <ZoomIn className={isDashboard ? "size-4" : "size-5"} aria-hidden="true" />
          </span>
          <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary/10 group-focus-visible:ring-2 group-focus-visible:ring-ring" />
        </button>
      </DialogTrigger>
      <DialogContent
        className={cn(
          "w-[calc(100%_-_2rem)] rounded-2xl bg-white p-4 sm:p-6 motion-reduce:animate-none",
          isDashboard && "max-w-6xl",
        )}
      >
        <DialogTitle className="pr-8 font-display text-primary-dark">{title}</DialogTitle>
        <DialogDescription className="sr-only">{image.alt}</DialogDescription>
        <div className="max-h-[calc(100dvh_-_10rem)] overflow-auto rounded-lg bg-secondary/50">
          <img {...fullImage} alt="" className="mx-auto block h-auto max-w-full" />
        </div>
        <a href={image.src} target="_blank" rel="noreferrer" className="justify-self-start rounded-sm text-sm font-semibold text-primary underline underline-offset-4">
          Open full-size image <span className="sr-only">(opens in a new tab)</span>
        </a>
      </DialogContent>
    </Dialog>
  );
}
