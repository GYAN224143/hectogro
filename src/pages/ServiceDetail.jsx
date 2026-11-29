import { ArrowLeft, Check } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import pageImages from "../data/pageImages";
import services from "../data/services";

function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <>
      <PageBanner
        variant="detail"
        eyebrow="Service details"
        title={service.title}
        description={service.introduction}
        image={
          service.slug === "manufacturing-consulting"
            ? pageImages.services.manufacturing
            : pageImages.services.executiveSearch
        }
        imageCaption={
          service.slug === "manufacturing-consulting"
            ? "Practical improvements for manufacturing performance"
            : "Connecting organizations with the right people"
        }
        parent={{ label: "Services", to: "/services" }}
        cta={{ to: "/contact", label: "Discuss your requirements" }}
      />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr]">
            <Reveal>
              <h2 className="text-2xl font-bold text-slate-900">
                Areas of support
              </h2>
              <ul className="mt-6 space-y-5">
                {service.capabilities.map((capability) => (
                  <li
                    key={capability.title}
                    className="flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50 p-5"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 shrink-0 text-orange-500"
                    />
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {capability.title}
                      </h3>
                      <p className="mt-1 leading-relaxed text-slate-600">
                        {capability.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal
              delay={0.1}
              className="h-fit rounded-3xl bg-slate-900 p-7 text-white sm:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
                Get started
              </p>
              <h2 className="mt-3 text-2xl font-bold">
                Discuss your requirements with us
              </h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                Contact HECTO GRO® to discuss your organization’s needs and
                explore the right next step.
              </p>
              <Button to="/contact" className="mt-6">
                Contact us
              </Button>
            </Reveal>
          </div>
          <Link
            to="/services"
            className="mt-10 inline-flex items-center gap-2 font-semibold text-slate-600 transition-colors hover:text-orange-600"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All services
          </Link>
        </Container>
      </section>
    </>
  );
}

export default ServiceDetail;
