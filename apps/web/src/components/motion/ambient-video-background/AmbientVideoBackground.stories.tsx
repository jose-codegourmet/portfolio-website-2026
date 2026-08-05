import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SKY_WORLD } from "@/constants/sky-world-content";
import { AmbientVideoBackground } from "./AmbientVideoBackground";

const meta: Meta<typeof AmbientVideoBackground> = {
  title: "Motion/AmbientVideoBackground",
  component: AmbientVideoBackground,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof AmbientVideoBackground>;

export const Default: Story = {
  args: {
    src: SKY_WORLD.hero.video,
    poster: SKY_WORLD.hero.poster,
    children: (
      <div className="relative z-10 flex h-full items-center justify-center">
        <h2 className="font-display text-4xl text-white md:text-6xl">Ambient loop</h2>
      </div>
    ),
  },
};

export const ReducedMotion: Story = {
  args: {
    ...Default.args,
  },
  parameters: {
    prefersReducedMotion: "reduce",
  },
};
