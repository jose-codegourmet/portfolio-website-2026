const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z";
const GITHUB =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
const DRIBBBLE =
  "M2.6 9.6c5.2.6 11.2-.9 15.6-5.6M7.2 3.3c4 4.6 7 10.6 8.4 17.3M21.9 13.2c-5.1-1.5-11 .4-14.6 6.6";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jose-adrian-buctuanon/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d={LINKEDIN} />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/jose-codegourmet",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d={GITHUB} />
      </svg>
    ),
  },
  {
    label: "Behance",
    href: "https://www.behance.net/THEGOODSHIT",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <text
          x="12"
          y="17.5"
          textAnchor="middle"
          fill="currentColor"
          style={{ font: "700 15px var(--display)", letterSpacing: "-0.06em" }}
        >
          Bē
        </text>
      </svg>
    ),
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com/THEGOODSHIT",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d={DRIBBBLE} />
      </svg>
    ),
  },
];

export function SocialLinks({ large = false }: { large?: boolean }) {
  return SOCIALS.map((s) => (
    <a
      key={s.label}
      className={large ? "soc soc-lg" : "soc"}
      href={s.href}
      target="_blank"
      rel="noopener"
      aria-label={s.label}
      title={s.label}
    >
      {s.icon}
    </a>
  ));
}
