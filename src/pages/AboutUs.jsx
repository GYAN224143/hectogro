import { ArrowRight, Compass, Handshake, ShieldCheck } from "lucide-react";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import pageImages from "../data/pageImages";
import FounderImg from "../assets/Puneet Mehendiratta.jpg";
import HeroAbout from "../assets/newImages/ABOUT_PAGE_BANNER.jpg";

const values = [
  {
    title: "Trust",
    description: "Be a dependable business associate to our clients.",
    Icon: Handshake,
  },
  {
    title: "Ethics",
    description: "Build relationships through responsible, professional work.",
    Icon: ShieldCheck,
  },
  {
    title: "Practical solutions",
    description:
      "Recommend the right solution for the challenge and timeframe.",
    Icon: Compass,
  },
];

function AboutUs() {
  return (
    <>
      <PageBanner
        variant="about"
        eyebrow="About HECTOGRO®"
        title="Practical experience. Purposeful improvement."
        description="An Indian consulting firm focused on operational efficiency and executive search, founded in 2021."
        image={HeroAbout}
        imageCaption="Manufacturing experience at the heart of our work"
        cta={{ to: "/why-choose-us", label: "Why HECTOGRO" }}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                Our story
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-[var(--brand-deep-teal)] sm:text-4xl">
                Unlocking potential, delivering results.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                HECTOGRO® was founded to help organizations address important
                challenges in production, quality, maintenance, and HR. We bring
                management and manufacturing experience to practical consulting
                and executive search assignments.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                Our work is guided by a clear mission: recommend and provide
                optimal solutions within a set time frame for the challenges
                that matter to each client.
              </p>
              <Button to="/services" className="mt-7">
                Explore our services
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Button>
            </Reveal>

            <div className="grid gap-4">
              <Reveal
                delay={0.08}
                className="rounded-3xl bg-[var(--brand-teal)] p-7 text-white sm:p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-peach)]">
                  Our vision
                </p>
                <p className="mt-3 text-xl font-semibold leading-relaxed sm:text-2xl">
                  To be a trustworthy and ethical business associate in
                  management and HR consulting.
                </p>
              </Reveal>
              <Reveal
                delay={0.16}
                className="rounded-3xl bg-[var(--brand-paper)] p-7 sm:p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                  Our inspiration
                </p>
                <blockquote className="mt-3 text-xl font-medium leading-relaxed text-[var(--brand-deep-teal)] sm:text-2xl">
                  “Efficiency is doing things right; effectiveness is doing the
                  right things.”
                </blockquote>
                <p className="mt-4 text-sm font-semibold text-slate-500">
                  — Peter Drucker
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--brand-mist)] py-16 sm:py-20">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
              What guides us
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-deep-teal)] sm:text-4xl">
              Values behind every engagement
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {values.map(({ title, description, Icon }, index) => (
              <Reveal
                as="article"
                key={title}
                delay={index * 0.07}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-peach)]/45 text-[var(--brand-teal)]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[var(--brand-deep-teal)]">
                  {title}
                </h3>
                <p className="mt-2 leading-6 text-slate-600">{description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal
              whileHover={{ y: -3 }}
              className="group relative overflow-hidden rounded-[1.75rem] bg-[var(--brand-mist)]"
            >
              <div className="aspect-[4/3]">
                <img
                  src={FounderImg}
                  srcSet={FounderImg}
                  sizes={pageImages.about.founder.sizes}
                  alt="Puneet Mehendiratta"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-4 py-3 shadow-lg sm:bottom-7 sm:left-7">
                <p className="text-2xl font-bold text-[var(--brand-teal)]">
                  30+
                </p>
                <p className="text-xs font-medium text-slate-600">
                  years in manufacturing
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                Founder’s profile
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-[var(--brand-deep-teal)] sm:text-4xl">
                Puneet Mehendiratta
              </h2>
              <p className="mt-4 font-medium leading-6 text-slate-500">
                Operations · Quality · NPD · Casting · Machining · Automotive ·
                Green Field
              </p>
              <p className="mt-5 leading-7 text-slate-600">
                An engineering graduate with more than 30 years of professional
                experience in manufacturing, including expertise in Japanese
                systems and work with automotive OEMs and Tier 1 organizations.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                His career includes senior positions at Continental Engines,
                Hero Honda Motors, Subros, Trelleborg, Schaeffler (FAG),
                Calsonic Kansei Motherson, and other organizations.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

export default AboutUs;
