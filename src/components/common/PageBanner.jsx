import Container from "./Container";
import Reveal from "./Reveal";

function PageBanner({ eyebrow = "HECTO GRO®", title, description }) {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 text-white sm:py-20">
      <Container>
        <Reveal animateOnLoad className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-orange-400">
            {eyebrow}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              {description}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

export default PageBanner;