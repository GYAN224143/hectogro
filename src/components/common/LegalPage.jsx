import Container from "./Container";
import PageBanner from "./PageBanner";
import Reveal from "./Reveal";

function LegalPage({ title, description, sections, eyebrow = "Website information" }) {
  return (
    <>
      <PageBanner
        variant="legal"
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <section className="bg-white py-12 sm:py-16">
        <Container>
          <Reveal
            as="article"
            className="mx-auto max-w-4xl divide-y divide-slate-100 rounded-3xl border border-slate-100 bg-white px-6 shadow-sm sm:px-10"
          >
            <p className="py-6 text-sm leading-6 text-slate-500">
              Last updated: 26 November 2026
            </p>
            {sections.map((section) => (
              <section key={section.title} className="py-7">
                <h2 className="text-xl font-semibold text-[var(--brand-deep-teal)] sm:text-2xl">
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 leading-7 text-slate-600"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-600 marker:text-[var(--brand-orange)]">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default LegalPage;
