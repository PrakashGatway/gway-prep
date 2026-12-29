import StudentResultsSlider from "./student-results-slider";

export default function CountryStudentResults({ content, items }: {
  content: { title?: string; accentTitle?: string; description?: string };
  items?: { image: string; alt: string }[];
}) {
  if (items && !items.length) return null;
  return (
    <section className="bg-[#f8f8f8] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          <h2 className="text-2xl font-bold leading-tight text-black sm:text-4xl">
            {content.title} {content.accentTitle && <span className="text-[#f26a40]">{content.accentTitle}</span>}
          </h2>
          {content.description && <p className="mt-3 text-base leading-relaxed text-[#171717] sm:text-lg">{content.description}</p>}
        </header>
        <StudentResultsSlider layout="cards" slides={items} />
      </div>
    </section>
  );
}
