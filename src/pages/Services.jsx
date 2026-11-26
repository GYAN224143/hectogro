import { ArrowRight, Check } from "lucide-react";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import services from "../data/services";

function Services() {
  return (
    <>
      <PageBanner
        eyebrow="What we do"
        title="Solutions shaped around your business"
        description="Focused consulting and executive search services that help organizations address operational and people challenges."
      />

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, index) => (
              <Reveal
                as="article"
                key={service.slug}
                delay={index * 0.1}
                whileHover={{ y: -5 }}
                className="flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-9"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                  {index === 0 ? (
                    <span aria-hidden="true" className="text-2xl font-bold">01</span>
                  ) : (
                    <span aria-hidden="true" className="text-2xl font-bold">02</span>
                  )}
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {service.title}
                </h2>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {service.summary}
                </p>
                <ul className="mt-6 flex-grow space-y-4">
                  {service.capabilities.map((capability) => (
                    <li key={capability.title} className="flex items-start gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-5 w-5 shrink-0 text-orange-500"
                      />
                      <span className="text-slate-600">
                        <strong className="text-slate-800">{capability.title}:</strong>{" "}
                        {capability.description}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  to={`/services/${service.slug}`}
                  variant="secondary"
                  className="mt-8 w-fit"
                >
                  View service details <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Button>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <Reveal className="rounded-3xl bg-slate-900 px-6 py-10 text-center text-white sm:px-10">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Let’s discuss your organization’s needs
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-300">
              Get in touch to explore how HECTO GRO® can support your team.
            </p>
            <Button to="/contact" className="mt-7">
              Contact us
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default Services;