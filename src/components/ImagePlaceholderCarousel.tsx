import { useState } from "react";
import { ChevronLeft, ChevronRight, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImagePlaceholderCarouselProps {
  count: number;
  label: string;
  className?: string;
}

const ImagePlaceholderCarousel = ({ count, label, className }: ImagePlaceholderCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const placeholders = Array.from({ length: count }, (_, i) => i);

  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-lg border border-border bg-muted/30">
        <div className="relative aspect-video w-full">
          {/* Current slide */}
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="rounded-full bg-primary/10 p-4">
              <ImagePlus className="h-8 w-8 text-primary" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              {label} — Image {current + 1} of {count}
            </p>
            <p className="text-xs text-muted-foreground/60">Upload screenshot here</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {count > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full shadow-md"
            onClick={() => setCurrent((p) => (p === 0 ? count - 1 : p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full shadow-md"
            onClick={() => setCurrent((p) => (p === count - 1 ? 0 : p + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dots */}
          <div className="mt-3 flex justify-center gap-1.5">
            {placeholders.map((i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  "h-2 w-2 rounded-full transition-all",
                  i === current ? "bg-primary w-6" : "bg-border hover:bg-muted-foreground/30"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ImagePlaceholderCarousel;
