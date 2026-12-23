import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock3,
  Factory,
  Globe2,
  Handshake,
  Leaf,
  Quote,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";
import homepageImages from "../data/homepageImages";
import industrialImages from "../data/industrialImages";
import services from "../data/services";
import siteConfig from "../data/siteConfig";
import HeroImages from "../assets/newImages/hero-banner.jpg";

const serviceImages = {
  "manufacturing-consulting": homepageImages.manufacturing,
  "executive-search-placement": homepageImages.executiveSearch,
};

const reasons = [
  { title: "30 years of industrial experience", Icon: Clock3 },
  { title: "Sustainable solutions", Icon: Leaf },
  { title: "A healthy professional network", Icon: Handshake },
  { title: "International business exposure", Icon: Globe2 },
  { title: "A reliable, ethical partner", Icon: ShieldCheck },
  { title: "A better value proposition", Icon: TrendingUp },
];

const testimonials = [
  {
    quote:
      "Mr. Puneet Mehendiratta provided the consultation to our organization, with numerous improvement proposals demonstrated to our manufacturing team. Reduced cutting tool costs, power costs in the utility, and Poke-Yoke implementation are a few that have been put into practice. We value his input and wish him Good Luck in all his future endeavors.",
    name: "Kuldeep Singh Rathee",
    role: "Chairman and Managing Director, ASK Automotive Ltd",
  },
  {
    quote:
      "We thank you and appreciate your great support guidance and help in hiring professionals with the utmost Efficiency for our business. Looking forward to establishing a continued business relationship with your organization in the future.",
    name: "Amit Solanki",
    role: "Director, India Operation, JSTI Transformers",
  },
  {
    quote:
      "A training session full with fun and enjoyment has ultimately resulted into augmented cohesiveness among our team members. Thanks, HECTOGRO for organizing such a great session.",
    name: "Deepak Upreti",
    role: "Director, India Operation TCCI Manufacturing India",
  },
];

const metrics = [
  { value: "30+", label: "years of the founder’s manufacturing experience" },
  { value: "2021", label: "year HECTOGRO® was founded" },
  { value: "5", label: "states served through client engagements" },
];

function Home() {
  return (
    <div className="w-full overflow-hidden">
      <section className="relative isolate overflow-hidden bg-[var(--brand-paper)]">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-32 h-80 w-80 rounded-full bg-[var(--brand-peach)]/35"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 right-[30%] h-80 w-80 rounded-full bg-[var(--brand-teal)]/5 blur-3xl"
        />
        <Container className="relative z-10 py-14 sm:py-18 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <Reveal animateOnLoad className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-teal)] sm:text-sm">
                <span className="h-px w-8 bg-[var(--brand-orange)]" />
                Unlocking Potential · Delivering Results
              </p>
              <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--brand-deep-teal)] sm:text-5xl lg:text-6xl">
                Better operations.
                <span className="block text-[var(--brand-orange)]">
                  Stronger teams.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                HECTOGRO® helps organizations improve operational efficiency and
                find talent for key roles through manufacturing consulting and
                executive search.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/services">
                  Explore our services
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Button>
                <Button to="/about" variant="secondary">
                  Get to know us
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--brand-orange)]"
                  />
                  Founded in 2021
                </span>
                <span className="inline-flex items-center gap-2">
                  <Factory
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--brand-orange)]"
                  />
                  Manufacturing expertise
                </span>
              </div>
            </Reveal>

            <Reveal
              animateOnLoad
              delay={0.12}
              whileHover={{ y: -3 }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[var(--brand-teal)] shadow-2xl shadow-[var(--brand-deep-teal)]/15 sm:aspect-[1.08/1]">
                <img
                  src={HeroImages}
                  srcSet={HeroImages}
                  sizes={homepageImages.hero.sizes}
                  alt={homepageImages.hero.alt}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123c45]/75 via-transparent to-[#123c45]/5" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white sm:bottom-8 sm:left-8 sm:right-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                      HECTOGRO®
                    </p>
                    {/* <p className="mt-1 text-xl font-semibold sm:text-2xl">
                      Experience that moves work forward.
                    </p> */}
                  </div>
                  <span className="hidden rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm backdrop-blur-md sm:inline-block">
                    Operations · Quality · People
                  </span>
                </div>
              </div>
              <div className="hero-float absolute -bottom-5 left-4 rounded-2xl border border-white/70 bg-white px-5 py-4 shadow-xl sm:-left-6 sm:bottom-8">
                <p className="text-2xl font-bold text-[var(--brand-teal)]">
                  30+
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  years of manufacturing experience
                </p>
              </div>
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-full border-[12px] border-[var(--brand-orange)]/25 sm:-right-7 sm:-top-7"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section
        aria-label="HECTOGRO at a glance"
        className="bg-[var(--brand-teal)] py-8 text-white sm:py-10"
      >
        <Container>
          <div className="grid gap-6 sm:grid-cols-3 sm:gap-4">
            {metrics.map((metric, index) => (
              <Reveal
                key={metric.value}
                delay={index * 0.06}
                className="flex items-center gap-4 border-white/20 sm:justify-center sm:border-r last:sm:border-r-0"
              >
                <p className="text-3xl font-semibold tracking-tight text-[var(--brand-peach)] sm:text-4xl">
                  {metric.value}
                </p>
                <p className="max-w-48 text-sm leading-5 text-white/85">
                  {metric.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal
              whileHover={{ y: -3 }}
              className="group relative order-2 lg:order-1"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[var(--brand-mist)]">
                <img
                  src={homepageImages.about.src}
                  srcSet={homepageImages.about.srcSet}
                  sizes={homepageImages.about.sizes}
                  alt={homepageImages.about.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-5 right-4 max-w-[15rem] rounded-2xl bg-[var(--brand-peach)] px-5 py-4 text-[var(--brand-deep-teal)] shadow-lg sm:right-8">
                <p className="text-sm font-bold">Grounded in real experience</p>
                <p className="mt-1 text-xs leading-5">
                  Operations · Quality · Manufacturing
                </p>
              </div>
            </Reveal>

            <Reveal className="order-1 lg:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                About HECTOGRO®
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-[var(--brand-deep-teal)] sm:text-4xl">
                Deep manufacturing knowledge. A practical point of view.
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                Founded in 2021, HECTOGRO® is a consulting firm focused on
                boosting operational efficiency and supporting organizations
                with executive search for key roles.
              </p>
              <div className="mt-6 border-l-4 border-[var(--brand-orange)] bg-[var(--brand-paper)] px-5 py-4">
                <p className="text-sm font-semibold text-[var(--brand-deep-teal)]">
                  Our mission
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Recommend and provide optimal solutions within a set time
                  frame for challenges in production, quality, maintenance, and
                  HR.
                </p>
              </div>
              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-[var(--brand-teal)] transition-colors hover:text-[var(--brand-orange)]"
              >
                More about our experience
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      <section
        id="services"
        className="bg-[var(--brand-paper)] py-16 sm:py-20 lg:py-24"
      >
        <Container>
          <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
              What we do
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-deep-teal)] sm:text-4xl">
              Expertise for the work that matters
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Focused support for manufacturing performance and the people who
              help your organization grow.
            </p>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service, index) => {
              const image = serviceImages[service.slug];

              return (
                <Reveal
                  as="article"
                  key={service.slug}
                  delay={index * 0.1}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#123c45]/65 via-transparent to-transparent" />
                    <span className="absolute bottom-5 left-6 rounded-full border border-white/50 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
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
                      {service.capabilities.slice(0, 3).map((capability) => (
                        <li
                          key={capability.title}
                          className="flex items-start gap-3 text-sm leading-5 text-slate-600"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-orange)]"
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
                      Explore this service
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        id="why-choose-us"
        className="bg-[var(--brand-mist)] py-16 sm:py-20 lg:py-24"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal
              whileHover={{ y: -3 }}
              className="group relative overflow-hidden rounded-[1.75rem] bg-[var(--brand-teal)]"
            >
              <div className="aspect-[4/3] lg:aspect-[0.92/1]">
                <img
                  src={homepageImages.whyChooseUs.src}
                  srcSet={homepageImages.whyChooseUs.srcSet}
                  sizes={homepageImages.whyChooseUs.sizes}
                  alt={homepageImages.whyChooseUs.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#123c45]/80 via-[#123c45]/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                  Our approach
                </p>
                <p className="mt-2 text-2xl font-semibold">
                  Practical insight. Trusted partnership.
                </p>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                  Why HECTOGRO®
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight text-[var(--brand-deep-teal)] sm:text-4xl">
                  Experience that keeps the solution grounded.
                </h2>
                <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                  Work with an experienced, reliable partner focused on
                  sustainable solutions and a better value proposition.
                </p>
              </Reveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {reasons.map(({ title, Icon }, index) => (
                  <Reveal
                    as="div"
                    key={title}
                    delay={index * 0.04}
                    className="flex items-start gap-3 rounded-xl border border-white/80 bg-white/80 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-peach)]/45 text-[var(--brand-teal)]">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <p className="pt-1 text-sm font-semibold leading-5 text-[var(--brand-deep-teal)]">
                      {title}
                    </p>
                  </Reveal>
                ))}
              </div>
              <Link
                to="/why-choose-us"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-[var(--brand-teal)] transition-colors hover:text-[var(--brand-orange)]"
              >
                See why clients choose us
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="testimonials"
        className="bg-[var(--brand-deep-teal)] py-16 sm:py-20 lg:py-24"
      >
        <Container>
          <div className="grid items-center gap-8 md:grid-cols-[0.75fr_1.25fr]">
            <Reveal
              whileHover={{ y: -3 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[var(--brand-teal)] md:aspect-[1.1/1]"
            >
              <img
                src={homepageImages.testimonials.src}
                srcSet={homepageImages.testimonials.srcSet}
                sizes={homepageImages.testimonials.sizes}
                alt={homepageImages.testimonials.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123c45]/80 via-[#123c45]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                  Client relationships
                </p>
                <p className="mt-2 text-2xl font-semibold">
                  Built through meaningful work.
                </p>
              </div>
            </Reveal>
            <Reveal className="text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-peach)]">
                Trusted by our clients
              </p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Their experience says more than we can.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/75">
                Feedback from organizations we’ve supported with consulting,
                hiring, and team development.
              </p>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal
                as="article"
                key={testimonial.name}
                delay={index * 0.08}
                whileHover={{ y: -4 }}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-lg shadow-black/10 sm:p-7"
              >
                <Quote
                  aria-hidden="true"
                  className="mb-4 h-6 w-6 text-[var(--brand-orange)]"
                />
                <blockquote className="flex-grow text-sm leading-6 text-slate-600">
                  {testimonial.quote}
                </blockquote>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-bold text-[var(--brand-deep-teal)]">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-[var(--brand-peach)]"
            >
              Read all testimonials
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section id="clients" className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
              Our valued clients
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-deep-teal)] sm:text-4xl">
              Relationships across industries
            </h2>
          </Reveal>
          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {industrialImages.map((image, index) => (
              <Reveal
                key={image}
                delay={(index % 5) * 0.04}
                className="overflow-hidden rounded-xl border border-slate-100 flex items-center justify-center bg-white p-4 shadow-sm transition-shadow hover:shadow-lg"
              >
                <img
                  src={image}
                  alt={`Manufacturing industry example ${index + 1}`}
                  loading="lazy"
                  className=" w-full h-auto object-cover"
                />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-teal)] transition-colors hover:text-[var(--brand-orange)]"
            >
              View our clients
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--brand-peach)] py-12 sm:py-16">
        <Container>
          <div className="grid items-center gap-8 rounded-[1.75rem] bg-white/50 p-5 sm:p-8 md:grid-cols-[1.1fr_0.9fr] md:gap-10 lg:p-10">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                Start a conversation
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-[var(--brand-deep-teal)] sm:text-4xl">
                What challenge can we help you solve?
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">
                Talk to our team about operational improvement or executive
                search for your organization.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button to="/contact">
                  Contact HECTOGRO®
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Button>
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="inline-flex items-center justify-center rounded-full px-5 py-3 font-semibold text-[var(--brand-deep-teal)] transition-colors hover:text-[var(--brand-orange)]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </Reveal>
            <Reveal
              delay={0.1}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--brand-teal)]"
            >
              <img
                src={homepageImages.contact.src}
                srcSet={homepageImages.contact.srcSet}
                sizes={homepageImages.contact.sizes}
                alt={homepageImages.contact.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123c45]/55 to-transparent" />
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Home;
