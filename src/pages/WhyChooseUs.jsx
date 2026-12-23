import {
  ArrowRight,
  BadgeCheck,
  Globe2,
  Handshake,
  Leaf,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import pageImages from "../data/pageImages";

const reasons = [
  {
    title: "30 years of industrial experience",
    description:
      "More than three decades of manufacturing experience inform the way we understand operational challenges.",
    Icon: TrendingUp,
  },
  {
    title: "Sustainable solutions",
    description:
      "Recommendations focus on solutions that address the challenge and support lasting improvement.",
    Icon: Leaf,
  },
  {
    title: "Healthy network",
    description:
      "A strong professional network supports consulting and executive search engagements.",
    Icon: Handshake,
  },
  {
    title: "International business exposure",
    description:
      "Experience working with organizations connected to international business.",
    Icon: Globe2,
  },
  {
    title: "Reliable and ethical",
    description:
      "A trustworthy business associate in management and HR consulting.",
    Icon: ShieldCheck,
  },
  {
    title: "Better value proposition",
    description:
      "Focused support to identify opportunities across production, quality, maintenance, and HR.",
    Icon: BadgeCheck,
  },
];

const proofPoints = [
  { value: "30+", label: "years of the founder’s manufacturing experience" },
  { value: "2021", label: "year HECTOGRO® was founded" },
  { value: "5", label: "states served through client engagements" },
];

function WhyChooseUs() {
  return (
    <>
      <PageBanner
        variant="why"
        eyebrow="The HECTOGRO® difference"
        title="Experience that keeps solutions grounded."
        description="A trusted consulting partner combining manufacturing experience, practical recommendations, and a focus on lasting value."
        image={pageImages.whyChooseUs.banner}
        imageCaption="A practical perspective built through experience"
        cta={{ to: "/contact", label: "Work with us" }}
      />

      <section className="bg-[var(--brand-teal)] py-8 text-white sm:py-10">
        <Container>
          <div className="grid gap-6 sm:grid-cols-3 sm:gap-4">
            {proofPoints.map((point, index) => (
              <Reveal
                key={point.value}
                delay={index * 0.06}
                className="flex items-center gap-4 border-white/20 sm:justify-center sm:border-r last:sm:border-r-0"
              >
                <p className="text-3xl font-semibold text-[var(--brand-peach)] sm:text-4xl">
                  {point.value}
                </p>
                <p className="max-w-48 text-sm leading-5 text-white/85">
                  {point.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[var(--brand-paper)] py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
              Why choose us
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-deep-teal)] sm:text-4xl">
              The strengths behind our work
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              HECTOGRO® combines practical manufacturing knowledge with a
              reliable, client-focused approach.
            </p>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ title, description, Icon }, index) => (
              <Reveal
                as="article"
                key={title}
                delay={index * 0.05}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-peach)]/45 text-[var(--brand-teal)]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[var(--brand-deep-teal)]">
                  {title}
                </h3>
                <p className="mt-2 leading-6 text-slate-600">{description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-8 rounded-[1.75rem] bg-[var(--brand-mist)] p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10">
            <Reveal className="group relative overflow-hidden rounded-2xl">
              <div className="aspect-[16/10]">
                <img
                  src={pageImages.whyChooseUs.story.src}
                  srcSet={pageImages.whyChooseUs.story.srcSet}
                  sizes={pageImages.whyChooseUs.story.sizes}
                  alt={pageImages.whyChooseUs.story.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                A reliable partner
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight text-[var(--brand-deep-teal)] sm:text-3xl">
                We start with the challenge, then work toward the right
                solution.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Our mission is to recommend and provide optimal solutions within
                a set time frame for key production, quality, maintenance, and
                HR challenges.
              </p>
              <Button to="/contact" className="mt-6">
                Talk to our team
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

export default WhyChooseUs;
