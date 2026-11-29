import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import pageImages from "../data/pageImages";

const clients = [
  { name: "TCCI", mark: "T", color: "text-[var(--brand-orange)]" },
  { name: "JSTI", mark: "J", color: "text-[var(--brand-teal)]" },
  { name: "NBC (CK Birla)", mark: "NBC", color: "text-[var(--brand-teal)]" },
  { name: "ALP Overseas", mark: "ALP", color: "text-[var(--brand-deep-teal)]" },
  { name: "Beam Infotech", mark: "B", color: "text-[var(--brand-deep-teal)]" },
  { name: "ARK", mark: "A", color: "text-[var(--brand-orange)]" },
  { name: "Knorr-Bremse", mark: "K", color: "text-[var(--brand-teal)]" },
  { name: "Sandhar", mark: "S", color: "text-[var(--brand-orange)]" },
  { name: "Amo", mark: "A", color: "text-[var(--brand-teal)]" },
  { name: "Motherson", mark: "M", color: "text-[var(--brand-orange)]" },
  { name: "Trendzlink", mark: "T", color: "text-[var(--brand-deep-teal)]" },
  { name: "Sujan Group", mark: "S", color: "text-[var(--brand-teal)]" },
  { name: "Mahavir", mark: "M", color: "text-[var(--brand-deep-teal)]" },
  { name: "Sigma Materials", mark: "SIG", color: "text-[var(--brand-orange)]" },
  { name: "Sona Mandhira", mark: "S", color: "text-[var(--brand-deep-teal)]" },
];

function OurClients() {
  return (
    <>
      <PageBanner
        variant="clients"
        eyebrow="Our valued clients"
        title="Relationships built on trust."
        description="Organizations that have worked with HECTO GRO® across consulting, training, and executive search."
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
                HECTO GRO®.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {clients.map((client, index) => (
              <Reveal
                as="article"
                key={client.name}
                delay={(index % 5) * 0.045}
                whileHover={{ y: -3 }}
                aria-label={`${client.name} logo placeholder`}
                className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-[var(--brand-paper)] px-3 py-5 text-center shadow-sm transition-shadow hover:shadow-md sm:min-h-36"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-12 min-w-12 items-center justify-center rounded-full bg-white px-2 text-xl font-extrabold shadow-sm ${client.color}`}
                >
                  {client.mark}
                </span>
                <span className="text-sm font-semibold text-[var(--brand-deep-teal)] sm:text-base">
                  {client.name}
                </span>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 text-center">
            <p className="text-xs text-slate-500">
              Text-based logo placeholders are shown here; replace them with
              approved client logo artwork when available.
            </p>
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
