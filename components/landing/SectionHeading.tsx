import type { ReactNode } from "react";

type Props = {
  /** Two-digit section number, e.g. "01". */
  index: string;
  label: string;
  title: ReactNode;
  lead?: string;
  id?: string;
  action?: ReactNode;
  accent?: "cyan" | "amber";
  /** Heading level. Page headers use h1; landing sections keep h2. */
  as?: "h1" | "h2";
};

/**
 * Editorial section header: mono index + label, a large display heading and an
 * optional action. Kept as a server component so the landing page ships no
 * client JavaScript for its static content.
 */
export default function SectionHeading({
  index,
  label,
  title,
  lead,
  id,
  action,
  accent = "cyan",
  as: Heading = "h2",
}: Props) {
  const accentClass = accent === "amber" ? "text-amber-300" : "text-cyan-400";

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p
          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${accentClass}`}
        >
          <span>{index}</span>
          <span className="mx-2 text-slate-500" aria-hidden>
            /
          </span>
          {label}
        </p>
        <Heading
          id={id}
          className="landing-display mt-4 text-4xl text-white sm:text-5xl lg:text-6xl"
        >
          {title}
        </Heading>
        {lead ? (
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400">
            {lead}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
