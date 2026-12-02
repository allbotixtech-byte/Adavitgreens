/**
 * Eyebrow + title + optional intro, used by every homepage section.
 * `tone` = "light" (navy text on light bg) | "dark" (white text on navy bg).
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
  className = "",
}) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-[760px] ${className}`}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] mb-3 ${
            dark ? "text-accent-300" : "text-accent-700"
          }`}
        >
          <span className="h-[2px] w-7 rounded-full bg-accent-500" />
          {eyebrow}
          {centered && <span className="h-[2px] w-7 rounded-full bg-accent-500" />}
        </p>
      )}
      <h2
        className={`font-heading text-[1.75rem] sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.15] ${
          dark ? "text-white" : "text-primary-800"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/75" : "text-secondary-600"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
