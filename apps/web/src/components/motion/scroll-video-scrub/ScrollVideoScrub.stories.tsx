import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScrollVideoScrub } from "./ScrollVideoScrub";

const meta: Meta<typeof ScrollVideoScrub> = {
  title: "Motion/ScrollVideoScrub",
  component: ScrollVideoScrub,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof ScrollVideoScrub>;

export const Default: Story = {
  args: {
    scrollDistance: "+=200%",
    children: (
      <div className="relative z-10 flex h-full items-center justify-center">
        <h2 className="font-display text-4xl text-white mix-blend-difference md:text-6xl">
          Scroll to scrub
        </h2>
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
