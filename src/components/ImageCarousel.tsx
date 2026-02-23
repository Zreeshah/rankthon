import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageCarouselProps {
  images: { src: string; alt: string }[];
  className?: string;
}

const ImageCarousel = ({ images, className }: ImageCarouselProps) => {
  const [current, setCurrent] = useState(0);

  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-lg border border-border bg-muted/30">
        <div className="relative aspect-video w-full">
          <img
            src={images[current].src}
            alt={images[current].alt}
            className="h-full w-full object-contain bg-background"
            loading="lazy"
          />
        </div>
      </div>

      {images.length > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full shadow-md"
            onClick={() => setCurrent((p) => (p === 0 ? images.length - 1 : p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full shadow-md"
            onClick={() => setCurrent((p) => (p === images.length - 1 ? 0 : p + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          <div className="mt-3 flex justify-center gap-1.5">
            {images.map((_, i) => (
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

export default ImageCarousel;
