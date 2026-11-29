import { ArrowRight, Factory, Package, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import pageImages from "../data/pageImages";

const processTypes = [
  "Stamping",
  "Welding",
  "Casting",
  "Forging",
  "Machining",
  "Painting",
  "Heat Treatment",
];

const productTypes = [
  "Frame / Chassis",
  "Bearing",
  "Gears / Sprocket",
  "Radiator / Condenser",
  "A C Compressor",
  "Shock Absorber",
  "Drive Chain",
  "2 Wheeler",
  "Castor Wheel",
  "Brakes",
  "Transmission",
  "Air Conditioner",
];

const sectors = ["Automotive", "Industrial", "Electronics"];

function ImageCard({ title, image, items, Icon, delay = 0 }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-sm"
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
        <div className="absolute bottom-5 left-5 flex items-center gap-3 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[var(--brand-teal)]">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </span>
          <h2 className="text-xl font-semibold">{title}</h2>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-3 p-5 sm:p-6">
        {items.map((item) => (
          <li
            key={item}
            className="flex min-h-11 items-center rounded-xl border border-[var(--brand-teal)]/15 bg-[var(--brand-mist)] px-3 py-2 text-sm font-medium leading-5 text-[var(--brand-deep-teal)]"
          >
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Industries() {
  return (
    <>
      <PageBanner
        variant="industries"
        eyebrow="Industry experience"
        title="Built around manufacturing."
        description="OEM and Tier 1 experience across a range of manufacturing processes and product types."
        image={pageImages.industries.banner}
        imageCaption="Manufacturing processes and products"
        cta={{ to: "/services/manufacturing-consulting", label: "Manufacturing consulting" }}
      />

      <section className="bg-white py-12 sm:py-14">
        <Container>
          <Reveal className="flex flex-col gap-5 rounded-2xl bg-[var(--brand-mist)] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
                Industry reach
              </p>
              <h2 className="mt-2 text-xl font-semibold text-[var(--brand-deep-teal)] sm:text-2xl">
                Experience across key sectors
              </h2>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {sectors.map((sector) => (
                <li
                  key={sector}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-teal)] shadow-sm"
                >
                  {sector}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[var(--brand-paper)] py-14 sm:py-20">
        <Container>
          <div className="grid gap-7 lg:grid-cols-2">
            <ImageCard
              title="Process types"
              image={pageImages.industries.processes}
              items={processTypes}
              Icon={Factory}
            />
            <ImageCard
              title="Product types"
              image={pageImages.industries.products}
              items={productTypes}
              Icon={Package}
              delay={0.08}
            />
          </div>
          <Reveal className="mt-9 flex items-center justify-between gap-5 rounded-2xl border border-[var(--brand-peach)]/70 bg-white p-6 sm:px-8">
            <div className="flex items-center gap-4">
              <span className="hidden h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-peach)]/45 text-[var(--brand-teal)] sm:flex">
                <Truck aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-[var(--brand-deep-teal)]">
                  OEM and Tier 1 focus
                </p>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Experience spanning the processes and products listed above.
                </p>
              </div>
            </div>
            <Link
              to="/services"
              aria-label="Explore manufacturing consulting services"
              className="shrink-0 rounded-full bg-[var(--brand-teal)] p-3 text-white transition-colors hover:bg-[var(--brand-orange)]"
            >
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default Industries;
