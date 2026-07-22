import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";

const ITEMS = ["Frontend", "Products", "AI", "Automation", "Commerce"] as const;

export function MarqueeSection() {
  const line = ITEMS.join("  /  ");
  const repeated = Array.from({ length: 8 }, () => line).join("  /  ");

  return (
    <RevealOnScroll>
      <section
        className="overflow-hidden border-b border-border bg-foreground text-background"
        aria-label="Focus areas"
      >
        <div className="flex whitespace-nowrap py-3">
          <p className="animate-jab-marquee font-display text-sm italic tracking-wide sm:text-base">
            {repeated}
            {"  /  "}
            {repeated}
          </p>
        </div>
      </section>
    </RevealOnScroll>
  );
}
