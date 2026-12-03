/** Phones and small tablets get static, lighter assets (no Rive, no fixed falling cast). */
export const MOBILE_QUERY = "(max-width: 860px), (hover: none) and (pointer: coarse)";
/** Art-direction breakpoint for the `.m.webp` image variants. */
export const SMALL_SCREEN = "(max-width: 760px)";
/** Taller-than-wide screens (phones, upright tablets) get portrait art where it exists. */
export const PORTRAIT = "(orientation: portrait)";

/** `foo.webp` -> `foo.m.webp` (mobile-sized variant generated next to the original). */
export const mobileSrc = (src: string) => src.replace(/\.(webp|mp4)$/, ".m.$1");
