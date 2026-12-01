import type { ImgHTMLAttributes } from "react";
import { mobileSrc, SMALL_SCREEN } from "@/lib/media";

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

/**
 * An image that serves its lighter `.m.webp` variant on small screens (art direction, so phones
 * never pull the desktop file even on high-DPR displays). Lays out exactly like a bare <img>.
 */
export function Pic({ src, alt, ...rest }: Props) {
  return (
    <picture>
      <source media={SMALL_SCREEN} srcSet={mobileSrc(src)} />
      <img src={src} alt={alt} {...rest} />
    </picture>
  );
}
