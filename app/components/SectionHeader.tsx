type Props = {
  kicker?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeader({
  kicker,
  title,
  highlight,
  subtitle,
  align = "left",
  className = "",
}: Props) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      {kicker && <p className="eyebrow mb-3">{kicker}</p>}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="gradient-text">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-ink-500 dark:text-ink-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
