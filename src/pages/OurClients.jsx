import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";

const clients = [
  "TCCI",
  "JSTI",
  "NBC (CK Birla)",
  "ALP Overseas",
  "Beam Infotech",
  "ARK",
  "Knorr-Bremse",
  "Sandhar",
  "Amo",
  "Motherson",
  "Trendzlink",
  "Sujan Group",
  "Mahavir",
  "Sigma Materials",
  "Sona Mandhira",
];

function OurClients() {
  return (
    <>
      <PageBanner
        eyebrow="Our valued clients"
        title="Relationships built on trust"
        description="Organizations that have worked with HECTO GRO® across consulting, training, and executive search."
      />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {clients.map((client, index) => (
              <Reveal
                as="div"
                key={client}
                delay={(index % 5) * 0.05}
                className="flex min-h-24 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 px-4 py-6 text-center text-lg font-bold text-slate-500 transition-colors hover:border-orange-200 hover:text-orange-600"
              >
                {client}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default OurClients;