export const HERO_FILM = {
  video: "/videos/hero-film/hero-croc.mp4",
  poster: "/images/hero-film/poster.jpg",
  frameCount: 145,
  framePath: (i: number) => `/images/hero-film/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`,
  scrollDistance: "+=250%",
} as const;

export const BRAND_MEDIA = {
  crocHero: {
    src: "/images/brand/croc-hero.jpg",
    alt: "Geometric origami crocodile mascot on a warm paper studio backdrop",
  },
  crocTextureDark: {
    src: "/images/brand/croc-texture-dark.jpg",
    alt: "Macro detail of the origami crocodile's folded paper scales traced by a lime edge light",
  },
  ogImage: "/images/brand/og-image.jpg",
} as const;
