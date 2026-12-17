
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  return (
    <div
      className={`max-w-2xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow && (
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#F36B32]">
          {eyebrow}
        </p>
      )}

      <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-base leading-8 text-[#77736E]">
          {description}
        </p>
      )}
    </div>
  );
}
