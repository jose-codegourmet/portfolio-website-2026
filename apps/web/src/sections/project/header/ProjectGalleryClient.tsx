"use client";

import Image from "next/image";
import * as React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/dialog/Dialog";
import {
  EmblaCarousel,
  EmblaCarouselContent,
  EmblaCarouselDots,
  EmblaCarouselNext,
  EmblaCarouselPrev,
  EmblaCarouselSlide,
} from "@/components/embla-carousel/EmblaCarousel";

type ProjectGalleryClientProps = {
  gallery: string[];
  title: string;
};

export function ProjectGalleryClient({ gallery, title }: ProjectGalleryClientProps) {
  const [open, setOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <>
      <EmblaCarousel opts={{ align: "start" }}>
        <EmblaCarouselContent>
          {gallery.map((src, i) => (
            <EmblaCarouselSlide key={src} className="basis-1/2 sm:basis-1/3 lg:basis-1/4">
              <button
                type="button"
                className="group block w-full text-left"
                onClick={() => {
                  setActiveIndex(i);
                  setOpen(true);
                }}
                aria-label={`View ${title} detail ${i + 1} larger`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={src}
                    alt={`${title} detail ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
              </button>
            </EmblaCarouselSlide>
          ))}
        </EmblaCarouselContent>
        <EmblaCarouselPrev className="-left-4" />
        <EmblaCarouselNext className="-right-4" />
      </EmblaCarousel>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full max-w-5xl bg-black/95 p-0 sm:max-w-5xl" showCloseButton>
          <DialogTitle className="sr-only">
            {title} gallery — image {activeIndex + 1} of {gallery.length}
          </DialogTitle>
          <EmblaCarousel key={activeIndex} opts={{ startIndex: activeIndex }} className="p-4 pb-10">
            <EmblaCarouselContent>
              {gallery.map((src, i) => (
                <EmblaCarouselSlide key={src}>
                  <div className="relative h-[80vh] w-full">
                    <Image
                      src={src}
                      alt={`${title} detail ${i + 1}`}
                      fill
                      className="object-contain"
                      sizes="100vw"
                      priority={i === activeIndex}
                    />
                  </div>
                </EmblaCarouselSlide>
              ))}
            </EmblaCarouselContent>
            <EmblaCarouselPrev className="left-2 border-white/20 bg-black/40 text-white hover:bg-black/60 hover:text-white" />
            <EmblaCarouselNext className="right-2 border-white/20 bg-black/40 text-white hover:bg-black/60 hover:text-white" />
            <EmblaCarouselDots className="-bottom-2 text-white" />
          </EmblaCarousel>
        </DialogContent>
      </Dialog>
    </>
  );
}
