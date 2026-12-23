import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import industrialImages from "../data/industrialImages";
import pageImages from "../data/pageImages";

function OurClients() {
  return (
    <>
      <PageBanner
        variant="clients"
        eyebrow="Our valued clients"
        title="Relationships built on trust."
        description="Organizations that have worked with HECTOGRO® across consulting, training, and executive search."
        image={pageImages.clients.banner}
        imageCaption="Working together toward lasting improvement"
        cta={{ to: "/contact", label: "Start a conversation" }}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                Client relationships
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-deep-teal)] sm:text-4xl">
                Our valued clients
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                We appreciate the organizations that have placed their trust in
                HECTOGRO®.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {industrialImages.map((image, index) => (
              <Reveal
                as="article"
                key={image}
                delay={(index % 5) * 0.045}
                whileHover={{ y: -3 }}
                className="overflow-hidden rounded-xl border border-slate-100 flex items-center justify-center bg-white p-4 shadow-sm transition-shadow hover:shadow-lg"
              >
                <img
                  src={image}
                  alt={`Manufacturing industry example ${index + 1}`}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 text-center">
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--brand-teal)] transition-colors hover:text-[var(--brand-orange)]"
            >
              Start a conversation
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default OurClients;
