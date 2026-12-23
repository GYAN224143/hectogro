import { ArrowRight, FileText, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button";
import Container from "./Container";
import Reveal from "./Reveal";

const treatments = {
  about: "bg-[var(--brand-paper)]",
  services: "bg-white",
  industries: "immersive",
  clients: "bg-[var(--brand-mist)]",
  testimonials: "immersive",
  why: "bg-[var(--brand-paper)]",
  contact: "bg-[var(--brand-mist)]",
  detail: "bg-white",
  legal: "bg-[var(--brand-paper)]",
};

function Breadcrumbs({ title, parent, inverse = false }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-7 text-sm ${inverse ? "text-white/75" : "text-slate-500"}`}
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            to="/"
            className={`rounded-sm transition-colors hover:text-[var(--brand-orange)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-orange)] ${inverse ? "hover:text-white" : ""}`}
          >
            Home
          </Link>
        </li>
        {parent && (
          <>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                to={parent.to}
                className={`transition-colors hover:text-[var(--brand-orange)] ${inverse ? "hover:text-white" : ""}`}
              >
                {parent.label}
              </Link>
            </li>
          </>
        )}
        <li aria-hidden="true">/</li>
        <li
          aria-current="page"
          className={
            inverse ? "text-white" : "font-medium text-[var(--brand-deep-teal)]"
          }
        >
          {title}
        </li>
      </ol>
    </nav>
  );
}

function HeroImage({ image, caption, immersive = false }) {
  return (
    <div
      className={`group overflow-hidden bg-[var(--brand-teal)] ${
        immersive
          ? "absolute inset-0 -z-10"
          : "relative rounded-[1.75rem] shadow-2xl shadow-[var(--brand-deep-teal)]/15"
      }`}
    >
      <div className={immersive ? "h-full" : "aspect-[4/3] sm:aspect-[1.2/1]"}>
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={image.sizes}
          alt={immersive ? "" : image.alt}
          aria-hidden={immersive ? "true" : undefined}
          fetchPriority="high"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          immersive
            ? "bg-gradient-to-r from-[#102f36]/95 via-[#123c45]/82 to-[#123c45]/35"
            : "bg-gradient-to-t from-[#123c45]/70 via-transparent to-[#123c45]/5"
        }`}
      />
      {caption && !immersive && (
        <p className="absolute bottom-5 left-5 right-5 text-sm font-semibold text-white sm:bottom-7 sm:left-7">
          {caption}
        </p>
      )}
      {!immersive && (
        <span
          aria-hidden="true"
          className="hero-orbit absolute -right-7 -top-7 h-24 w-24 rounded-full border-[10px] border-white/25"
        />
      )}
    </div>
  );
}

function PageBanner({
  eyebrow = "HECTOGRO®",
  title,
  description,
  image,
  imageCaption,
  variant = "about",
  parent,
  cta,
}) {
  const immersive = variant === "industries" || variant === "testimonials";
  const legal = variant === "legal";
  const contact = variant === "contact";
  const background = treatments[variant] || treatments.about;

  return (
    <section
      className={`relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 ${
        immersive ? "bg-[var(--brand-deep-teal)] text-white" : background
      }`}
    >
      {image && immersive && <HeroImage image={image} immersive />}
      {!immersive && (
        <>
          <div
            aria-hidden="true"
            className={`absolute -right-32 -top-32 h-72 w-72 rounded-full ${
              contact
                ? "bg-[var(--brand-teal)]/10"
                : "bg-[var(--brand-peach)]/35"
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-36 left-[38%] h-64 w-64 rounded-full bg-[var(--brand-teal)]/5 blur-2xl"
          />
        </>
      )}
      <Container className="relative z-10">
        <div
          className={`grid items-center gap-9 lg:gap-14 ${
            image && !immersive
              ? "lg:grid-cols-[1fr_0.92fr]"
              : immersive
                ? "min-h-[25rem] lg:min-h-[29rem] lg:grid-cols-[0.9fr_1.1fr]"
                : legal
                  ? "lg:grid-cols-[1fr_0.55fr]"
                  : ""
          }`}
        >
          <Reveal
            animateOnLoad
            className={immersive ? "max-w-2xl" : "max-w-2xl"}
          >
            <Breadcrumbs title={title} parent={parent} inverse={immersive} />
            {eyebrow && (
              <p
                className={`mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] sm:text-sm ${immersive ? "text-[var(--brand-peach)]" : "text-[var(--brand-teal)]"}`}
              >
                <span className="h-px w-8 bg-[var(--brand-orange)]" />
                {eyebrow}
              </p>
            )}
            <h1
              className={`text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem] ${immersive ? "text-white" : "text-[var(--brand-deep-teal)]"}`}
            >
              {title}
            </h1>
            {description && (
              <p
                className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${immersive ? "text-white/80" : "text-slate-600"}`}
              >
                {description}
              </p>
            )}
            {cta && (
              <div className="mt-7">
                <Button to={cta.to}>
                  {cta.label}
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}
            {immersive && imageCaption && (
              <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-orange)]" />
                {imageCaption}
              </p>
            )}
          </Reveal>

          {image && !immersive && (
            <Reveal animateOnLoad delay={0.12} className="relative">
              <HeroImage image={image} caption={imageCaption} />
              {contact && (
                <div className="absolute -bottom-4 right-3 rounded-2xl border border-white/70 bg-white/95 px-5 py-4 shadow-xl sm:right-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-orange)]">
                    Let’s talk
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--brand-deep-teal)]">
                    A thoughtful first conversation
                  </p>
                </div>
              )}
            </Reveal>
          )}

          {legal && (
            <Reveal
              animateOnLoad
              delay={0.12}
              className="relative hidden min-h-52 items-center justify-center lg:flex"
              aria-hidden="true"
            >
              <div className="absolute h-52 w-52 rounded-full border border-[var(--brand-teal)]/10" />
              <div className="absolute h-40 w-40 rounded-full border border-[var(--brand-orange)]/20" />
              <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] bg-white text-[var(--brand-teal)] shadow-xl shadow-[var(--brand-deep-teal)]/10">
                <FileText className="h-12 w-12" strokeWidth={1.4} />
              </div>
              <span className="absolute right-[18%] top-8 rounded-full bg-white p-3 text-[var(--brand-orange)] shadow-lg">
                <Quote className="h-5 w-5" />
              </span>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}

export default PageBanner;
