import CountryDescription from "./country-description";

const safeLink = (value: unknown) =>
  typeof value === "string" && /^(#[\w-]+|\/(?!\/)|https?:\/\/)/i.test(value.trim()) ? value.trim() : "";

export default function ParentInsightsSection({ content, richText = false }: { content: any; richText?: boolean }) {
  const background = /^#[0-9a-f]{6}$/i.test(content.backgroundColor || "") ? content.backgroundColor : "#f8693f";
  const primaryUrl = safeLink(content.primaryUrl);
  const secondaryUrl = safeLink(content.secondaryUrl);
  return (
    <section className="py-7 sm:py-9" style={{ backgroundColor: background }}>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 lg:px-2 lg:grid-cols-2 lg:gap-6">
        {content.image && (
          <img src={content.image} alt={content.imageAlt || ""} className="mx-auto w-full max-w-2xl object-contain" />
        )}
        <div className={content.image ? "" : "lg:col-span-2"}>
          <div className="bg-white p-5 sm:p-8 lg:p-[8%]">
            <h2 className="text-2xl font-bold leading-[1.14] tracking-tight text-black sm:text-3xl lg:text-4xl">
              {content.title} <span className="text-[#f8693f]">{content.accentTitle}</span>
            </h2>
            {richText ? <CountryDescription value={content.description} className="mt-3 text-sm leading-relaxed text-black sm:text-base" /> : content.description && <p className="mt-3 text-sm leading-relaxed text-black sm:text-base">{content.description}</p>}
            {Array.isArray(content.cards) && content.cards.length > 0 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {content.cards.map((card: any, index: number) => (
                  <article key={index} className="rounded-[14px] border border-[#ffdfb6] p-3 sm:p-4">
                    <h3 className="text-sm font-bold leading-tight text-black sm:text-base">{card.title}</h3>
                    {richText ? <CountryDescription value={card.description} className="mt-2 text-xs leading-relaxed text-black sm:text-sm" /> : <p className="mt-2 text-xs leading-relaxed text-black sm:text-sm">{card.description}</p>}
                  </article>
                ))}
              </div>
            )}
          </div>
          {(primaryUrl || secondaryUrl) && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
              {primaryUrl && content.primaryText && <a href={primaryUrl} className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-[#ffdfb6] hover:bg-[#222]">{content.primaryText}</a>}
              {secondaryUrl && content.secondaryText && <a href={secondaryUrl} className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#f8693f] hover:bg-[#fffaf7]">{content.secondaryText}</a>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
