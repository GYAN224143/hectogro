import Container from "./Container";
import Reveal from "./Reveal";

function PageBanner({
  eyebrow = "HECTO GRO®",
  title,
  description,
  image,
  imageCaption,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--brand-paper)] py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[var(--brand-peach)]/35"
      />
      <Container className="relative z-10">
        <div
          className={`grid items-center gap-10 ${
            image ? "lg:grid-cols-[1.02fr_0.98fr] lg:gap-14" : ""
          }`}
        >
          <Reveal animateOnLoad className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-teal)] sm:text-sm">
              <span className="h-px w-8 bg-[var(--brand-orange)]" />
              {eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--brand-deep-teal)] sm:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {description}
              </p>
            )}
          </Reveal>
          {image && (
            <Reveal
              animateOnLoad
              delay={0.12}
              className="group relative overflow-hidden rounded-[1.75rem] bg-[var(--brand-mist)] shadow-xl shadow-[var(--brand-deep-teal)]/10"
            >
              <div className="aspect-[16/10] sm:aspect-[1.35/1]">
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes={image.sizes}
                  alt={image.alt}
                  fetchPriority="high"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#123c45]/65 via-transparent to-transparent" />
              {imageCaption && (
                <p className="absolute bottom-5 left-5 right-5 text-sm font-semibold text-white sm:bottom-7 sm:left-7">
                  {imageCaption}
                </p>
              )}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}

export default PageBanner;