import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";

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
      "A training session full with fun and enjoyment has ultimately resulted into augmented cohesiveness among our team members. Thanks, HECTO GRO for organizing such a great session.",
    name: "Deepak Upreti",
    role: "Director, India Operation TCCI Manufacturing India",
  },
];

function Testimonials() {
  return (
    <>
      <PageBanner
        eyebrow="Client feedback"
        title="Testimonials"
        description="What our clients say about working with HECTO GRO®."
      />
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-7 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal
                as="article"
                key={testimonial.name}
                delay={index * 0.08}
                whileHover={{ y: -4 }}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 text-5xl font-serif leading-none text-orange-400"
                >
                  “
                </span>
                <blockquote className="flex-grow leading-relaxed text-slate-600">
                  {testimonial.quote}
                </blockquote>
                <div className="mt-7 border-t border-slate-100 pt-5">
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default Testimonials;