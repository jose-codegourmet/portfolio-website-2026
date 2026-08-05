export const SKY_WORLD = {
  character: {
    src: "/images/sky-world/character-master.png",
    alt: "Stylized 3D character floating in a surreal sky world",
  },
  hero: {
    video: "/videos/sky-world/hero-skydive.mp4",
    poster: "/images/sky-world/hero-poster.jpg",
    frameCount: 192,
    framePath: (i: number) =>
      `/images/sky-world/hero-frames/frame_${String(i + 1).padStart(4, "0")}.jpg`,
    scrollDistance: "+=350%",
  },
  gradients: {
    light: "linear-gradient(180deg, #7ec8ff 0%, #bde4ff 40%, #f2f0e8 100%)",
    dark: "linear-gradient(180deg, #0a1628 0%, #101c2e 50%, #10110f 100%)",
  },
};
