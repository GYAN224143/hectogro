import { ArrowRight, Check, Factory, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import pageImages from "../data/pageImages";
import services from "../data/services";

const serviceImages = {
  "manufacturing-consulting": pageImages.services.manufacturing,
  "executive-search-placement": pageImages.services.executiveSearch,
};

const serviceIcons = {
  "manufacturing-consulting": Factory,
  "executive-search-placement": UsersRound,
};

function Services() {
  return (
    <>
      <PageBanner
        variant="services"
        eyebrow="What we do"
        title="Expertise for the work that matters."
        description="Focused support for manufacturing performance and the people who help organizations move forward."
        image={pageImages.services.banner}
        imageCaption="Experienced people, working toward practical outcomes"
        cta={{ to: "/contact", label: "Discuss your needs" }}
      />

      <section className="bg-[var(--brand-paper)] py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
              Our services
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-deep-teal)] sm:text-4xl">
              A practical response to your challenge
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              From production and quality improvement to executive search,
              HECTOGRO® works with the needs you bring.
            </p>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service, index) => {
              const image = serviceImages[service.slug];
              const Icon = serviceIcons[service.slug];

              return (
                <Reveal
                  as="article"
                  key={service.slug}
                  delay={index * 0.08}
                  whileHover={{ y: -5 }}
                  className="overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="group relative aspect-[16/9] overflow-hidden bg-[var(--brand-mist)]">
                    <img
                      src={image.src}
                      srcSet={image.srcSet}
                      sizes={image.sizes}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#123c45]/70 via-transparent to-transparent" />
                    <span className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 text-[var(--brand-teal)] shadow-lg">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span className="absolute bottom-6 left-[4.5rem] text-sm font-semibold text-white">
                      {index === 0
                        ? "Operational improvement"
                        : "Executive search"}
                    </span>
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3 className="text-2xl font-semibold text-[var(--brand-deep-teal)]">
                      {service.title}
                    </h3>
                    <p className="mt-3 leading-6 text-slate-600">
                      {service.summary}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {service.capabilities.map((capability) => (
                        <li
                          key={capability.title}
                          className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-orange)]"
                          />
                          <span>
                            <strong className="text-slate-800">
                              {capability.title}:
                            </strong>{" "}
                            {capability.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/services/${service.slug}`}
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--brand-teal)] transition-colors hover:text-[var(--brand-orange)]"
                    >
                      View service details
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[var(--brand-teal)] px-6 py-8 text-white sm:px-9 sm:py-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-peach)]">
                Let’s talk
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                Find the right support for your organization.
              </h2>
            </div>
            <Button to="/contact" variant="secondary" className="shrink-0">
              Contact us
              <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default Services;
