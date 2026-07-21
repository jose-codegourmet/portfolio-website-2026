import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScrollReveal } from "./ScrollReveal";

const meta: Meta<typeof ScrollReveal> = {
  title: "Motion/ScrollReveal",
  component: ScrollReveal,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  args: {
    children: "Text gently unblurs and rotates into place as you scroll through the viewport.",
    enableBlur: true,
    baseOpacity: 0.1,
    baseRotation: 3,
    blurStrength: 4,
  },
};

export default meta;
type Story = StoryObj<typeof ScrollReveal>;

function RevealDemo(args: React.ComponentProps<typeof ScrollReveal>) {
  return (
    <div className="space-y-8 py-8">
      <p className="text-sm text-muted-foreground">
        Scroll down to see the word-by-word blur reveal.
      </p>
      <div className="h-[50vh]" />
      <p className="max-w-2xl font-sans text-2xl font-semibold leading-relaxed tracking-tight">
        <ScrollReveal {...args} />
      </p>
      <div className="h-[50vh]" />
    </div>
  );
}

export const Default: Story = {
  render: (args) => <RevealDemo {...args} />,
};

export const NoBlur: Story = {
  args: {
    enableBlur: false,
  },
  render: (args) => <RevealDemo {...args} />,
};

export const ReducedMotion: Story = {
  render: (args) => (
    <div className="space-y-4 py-8">
      <p className="text-sm text-muted-foreground">
        With reduced motion preferred, text renders statically (simulated by rendering the plain
        string path).
      </p>
      <p className="max-w-2xl font-sans text-2xl font-semibold leading-relaxed tracking-tight">
        <span>{String(args.children)}</span>
      </p>
    </div>
  ),
};
