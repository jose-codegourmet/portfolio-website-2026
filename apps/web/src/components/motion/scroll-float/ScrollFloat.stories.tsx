import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScrollFloat } from "./ScrollFloat";

const meta: Meta<typeof ScrollFloat> = {
  title: "Motion/ScrollFloat",
  component: ScrollFloat,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  args: {
    children: "Floating Characters",
    animationDuration: 1,
    ease: "back.inOut(2)",
    stagger: 0.03,
  },
};

export default meta;
type Story = StoryObj<typeof ScrollFloat>;

function FloatDemo(args: React.ComponentProps<typeof ScrollFloat>) {
  return (
    <div className="space-y-8 py-8">
      <p className="text-sm text-muted-foreground">
        Scroll down to see characters float into place.
      </p>
      <div className="h-[50vh]" />
      <h2 className="font-sans text-[clamp(2.5rem,8vw,5rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
        <ScrollFloat {...args} />
      </h2>
      <div className="h-[50vh]" />
    </div>
  );
}

export const Default: Story = {
  render: (args) => <FloatDemo {...args} />,
};

export const SlowEase: Story = {
  args: {
    animationDuration: 1.6,
    ease: "power2.out",
    stagger: 0.05,
  },
  render: (args) => <FloatDemo {...args} />,
};

export const ReducedMotion: Story = {
  render: (args) => (
    <div className="space-y-4 py-8">
      <p className="text-sm text-muted-foreground">
        With reduced motion preferred, text renders statically (simulated by rendering the plain
        string path).
      </p>
      <h2 className="font-sans text-[clamp(2.5rem,8vw,5rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
        <span>{String(args.children)}</span>
      </h2>
    </div>
  ),
};
