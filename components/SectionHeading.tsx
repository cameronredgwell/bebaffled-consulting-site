interface SectionHeadingProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center" : "text-left";
  const base = `space-y-3 ${alignment}`;
  const classes = className ? `${base} ${className}` : base;

  return (
    <div className={classes}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-600">
          {eyebrow}
        </p>
      ) : null}
      {title ? (
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-base text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
