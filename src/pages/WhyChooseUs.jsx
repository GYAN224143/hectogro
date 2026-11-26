import {
  BadgeCheck,
  Globe2,
  HeartHandshake,
  Lightbulb,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";

const reasons = [
  {
    title: "30 years of industrial experience",
    description:
      "Practical perspective informed by decades of manufacturing experience.",
    Icon: TrendingUp,
  },
  {
    title: "Sustainable solutions",
    description:
      "Recommendations focused on lasting improvements for key business challenges.",
    Icon: Lightbulb,
  },
  {
    title: "Healthy network",
    description:
      "Strong professional relationships across manufacturing and industry.",
    Icon: HeartHandshake,
  },
  {
    title: "International business exposure",
    description:
      "Experience shaped by work with organizations serving global markets.",
    Icon: Globe2,
  },
  {
    title: "Reliable partnership",
    description:
      "An ethical, trustworthy business associate focused on client needs.",
    Icon: BadgeCheck,
  },
  {
    title: "Better value proposition",
    description:
      "Support to identify opportunities and make better use of business resources.",
    Icon: Wallet,
  },
];

function WhyChooseUs() {
  return (
    <>
      <PageBanner
        eyebrow="The HECTO GRO® difference"
        title="Why choose us?"
        description="A trusted consulting partner combining manufacturing experience, practical solutions, and a focus on lasting value."
      />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ title, description, Icon }, index) => (
              <Reveal
                as="article"
                key={title}
                delay={index * 0.06}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-7 transition-shadow hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-slate-900">{title}</h2>
                <p className="mt-2 leading-relaxed text-slate-600">
                  {description}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button to="/contact">Talk to our team</Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default WhyChooseUs;