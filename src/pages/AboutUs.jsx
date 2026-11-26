import Button from "../components/common/Button";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";

function AboutUs() {
  return (
    <>
      <PageBanner
        eyebrow="About HECTO GRO®"
        title="Practical experience. Purposeful improvement."
        description="A trusted and ethical business associate in management and HR consulting, founded in 2021."
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange-600">
                Who we are
              </p>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Unlocking potential, delivering results
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                HECTO GRO® is an Indian consulting firm focused on helping
                organizations improve operational efficiency and fill key roles
                through executive search services.
              </p>
              <div className="mt-8 rounded-r-2xl border-l-4 border-orange-500 bg-slate-50 p-6">
                <h3 className="text-xl font-bold text-slate-900">Our mission</h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  To recommend and provide optimal solutions within a set time
                  frame to clients for key challenges in production, quality,
                  maintenance, and HR functions.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl bg-slate-900 p-8 text-white sm:p-10">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange-400">
                Our inspiration
              </p>
              <blockquote className="text-2xl font-light italic leading-relaxed sm:text-3xl">
                “Efficiency is doing things right; effectiveness is doing the
                right things.”
              </blockquote>
              <p className="mt-6 font-semibold text-orange-400">— Peter Drucker</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange-600">
                Founder’s profile
              </p>
              <h2 className="text-3xl font-bold text-slate-900">
                Puneet Mehendiratta
              </h2>
              <p className="mt-3 text-sm font-medium leading-relaxed text-slate-500">
                Operations · Quality · NPD · Casting · Machining · Automotive ·
                Green Field
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="leading-relaxed text-slate-600">
                An engineering graduate with more than 30 years of professional
                experience in manufacturing, including expertise in Japanese
                systems and work with automotive OEMs and Tier 1 organizations.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                His career includes senior roles across Continental Engines,
                Hero Honda Motors, Subros, Trelleborg, Schaeffler (FAG), Calsonic
                Kansei Motherson, and other organizations.
              </p>
              <Button to="/services" className="mt-8">
                Explore our services
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

export default AboutUs;