export default function PageIntro({ eyebrow, title, description, centered = false }) {
  return <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
    {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
    <h1 className="text-3xl font-bold uppercase tracking-tight md:text-[42px]">{title}</h1>
    {description && <p className="mt-3 text-[15px] leading-7 text-[#aaa6a0]">{description}</p>}
  </div>;
}
