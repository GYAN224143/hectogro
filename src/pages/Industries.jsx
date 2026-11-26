import { Factory, Package } from "lucide-react";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";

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

function IndustryCard({ title, items, Icon, delay = 0 }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm sm:p-9"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
          <Icon aria-hidden="true" className="h-6 w-6" />
        </span>
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      </div>
      <ul className="mt-7 flex flex-wrap gap-3">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-orange-400 hover:text-orange-600"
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
        eyebrow="Industry experience"
        title="Industries we serve"
        description="OEM and Tier 1 experience across a range of manufacturing processes and product types."
      />
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <IndustryCard title="Process types" items={processTypes} Icon={Factory} />
            <IndustryCard
              title="Product types"
              items={productTypes}
              Icon={Package}
              delay={0.1}
            />
          </div>
        </Container>
      </section>
    </>
  );
}

export default Industries;