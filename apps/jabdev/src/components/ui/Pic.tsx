import type { ImgHTMLAttributes } from "react";
import { mobileSrc, PORTRAIT, SMALL_SCREEN } from "@/lib/media";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  /**
   * Portrait art direction: a `srcSet` (with `w` descriptors) served to any portrait-shaped screen,
   * phones and upright tablets alike. Landscape screens keep the wide `src` / `.m.webp` pair.
   */
  portrait?: string;
};

/**
 * An image that serves its lighter `.m.webp` variant on small screens (art direction, so phones
 * never pull the desktop file even on high-DPR displays). Lays out exactly like a bare <img>.
 */
export function Pic({ src, alt, portrait, ...rest }: Props) {
  return (
    <picture>
      {portrait ? <source media={PORTRAIT} srcSet={portrait} sizes="100vw" /> : null}
      <source media={SMALL_SCREEN} srcSet={mobileSrc(src)} />
      <img src={src} alt={alt} {...rest} />
    </picture>
  );
}
