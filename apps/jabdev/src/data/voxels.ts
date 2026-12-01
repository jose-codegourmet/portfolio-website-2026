import type { VoxPlacement } from "@/components/effects/VoxelField";

/* Hand-placed from the design mock: x, s are fractions of the page width; y is the distance
   below the anchor's top edge in page widths. Small = far (blurred), big = near. */
export const HOME_VOXELS: VoxPlacement[] = [
  { anchor: ".hero", x: 0.7671, y: 0.07, s: 0.0514, depth: "mid" },
  { anchor: ".hero", x: 0.2157, y: 0.1, s: 0.0414, depth: "far" },
  { anchor: ".hero", x: 0.6786, y: 0.1857, s: 0.0486, depth: "far" },
  { anchor: ".hero", x: 0.1086, y: 0.1929, s: 0.0514, depth: "mid" },
  { anchor: ".hero", x: 0.8057, y: 0.2743, s: 0.0514, depth: "mid" },
  { anchor: ".hero", x: 0.2157, y: 0.2771, s: 0.07, depth: "mid" },
  { anchor: ".state", x: 0.4451, y: -0.0228, s: 0.0628, depth: "mid" },
  { anchor: ".state", x: 0.6491, y: 0.0599, s: 0.0856, depth: "near" },
  { anchor: ".state", x: 0.1869, y: 0.1312, s: 0.0499, depth: "far" },
  { anchor: ".state", x: 0.8217, y: 0.2197, s: 0.0656, depth: "mid" },
  { anchor: ".state", x: 0.2725, y: 0.2668, s: 0.0656, depth: "mid" },
  { anchor: "#work", x: 0.7257, y: 0.0243, s: 0.0486, depth: "far" },
  { anchor: "#work", x: 0.16, y: 0.13, s: 0.0771, depth: "near" },
  { anchor: "#work", x: 0.7871, y: 0.21, s: 0.0643, depth: "mid" },
  // project list: arranged from the second mock (larger, flanking the list)
  { anchor: "#tabs", x: 0.1356, y: 0.0318, s: 0.0759, depth: "mid" },
  { anchor: "#tabs", x: 0.8131, y: 0.1019, s: 0.0915, depth: "near" },
  { anchor: "#tabs", x: 0.0331, y: 0.2784, s: 0.1188, depth: "near" },
  { anchor: "#tabs", x: 0.8838, y: 0.305, s: 0.0655, depth: "far" },
  { anchor: "#tabs", x: 0.7962, y: 0.4757, s: 0.0714, depth: "mid" },
  { anchor: "#tabs", x: 0.1304, y: 0.5068, s: 0.0707, depth: "mid" },
  { anchor: "#about", x: 0.7575, y: 0.1033, s: 0.0459, depth: "far" },
  { anchor: "#about", x: 0.2468, y: 0.1693, s: 0.099, depth: "near" },
  { anchor: "#about", x: 0.8106, y: 0.2166, s: 0.0703, depth: "mid" },
];

/* The contact footer appears on every page, so its voxels live in its own field. */
export const CONTACT_VOXELS: VoxPlacement[] = [
  { anchor: "#inquire", x: 0.2041, y: 0.008, s: 0.0709, depth: "mid" },
  { anchor: "#inquire", x: 0.741, y: 0.0883, s: 0.0434, depth: "far" },
  { anchor: "#inquire", x: 0.1505, y: 0.2012, s: 0.0781, depth: "near" },
];
