import { Quote } from "lucide-react";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import pageImages from "../data/pageImages";

const testimonials = [
  {
    quote:
      "Mr. Puneet Mehendiratta provided the consultation to our organization, with numerous improvement proposals demonstrated to our manufacturing team. Reduced cutting tool costs, power costs in the utility, and Poke-Yoke implementation are a few that have been put into practice. We value his input and wish him Good Luck in all his future endeavors.",
    name: "Kuldeep Singh Rathee",
    role: "Chairman and Managing Director",
    company: "ASK Automotive Ltd",
  },
  {
    quote:
      "A training session full with fun and enjoyment has ultimately resulted into augmented cohesiveness among our team members. Thanks, HECTO GRO for organizing such a great session.",
    name: "Deepak Upreti",
    role: "Director, India Operation",
    company: "TCCI Manufacturing India",
  },
  {
    quote:
      "I am thrilled to see your drill-down approach coupled with effective data management lead to correct decision-making. On top your leadership qualities are like icing on the cake.",
    name: "B P Singh",
    role: "CEO & Executive Director",
    company: "Mahavir Die Casters Pvt Ltd",
  },
  {
    quote:
      "We thank you and appreciate your great support guidance and help in hiring professionals with the utmost Efficiency for our business. Looking forward to establishing a continued business relationship with your organization in the future.",
    name: "Amit Solanki",
    role: "Director, India Operation",
    company: "JSTI Transformers",
  },
  {
    quote:
      "Please accept my compliments for your expert support in hiring for our upcoming business unit. Look forward to having a long association with you for such services.",
    name: "Ajay Gupta",
    role: "Executive Director",
    company: "Sujan Industries",
  },
  {
    quote:
      "Thanks for your analytical support and solutions suggested for improving the efficiencies in our operations and maintenance. All the Best.",
    name: "Vishu Singhal",
    role: "CEO",
    company: "Sona Mandhira Pvt Ltd",
  },
];

function Testimonials() {
  return (
    <>
      <PageBanner
        variant="testimonials"
        eyebrow="Client feedback"
        title="Results built on strong relationships."
        description="Experiences shared by organizations HECTO GRO® has supported through consulting, hiring, and team development."
        image={pageImages.testimonials.banner}
        imageCaption="Trusted relationships begin with listening"
        cta={{ to: "/clients", label: "Meet our clients" }}
      />

      <section className="bg-[var(--brand-paper)] py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="mb-9 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-orange)]">
              What clients say
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-deep-teal)] sm:text-4xl">
              Feedback from our engagements
            </h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal
                as="article"
                key={testimonial.name}
                delay={(index % 3) * 0.06}
                whileHover={{ y: -4 }}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-7"
              >
                <Quote
                  aria-hidden="true"
                  className="mb-4 h-6 w-6 text-[var(--brand-orange)]"
                />
                <blockquote className="flex-grow text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-semibold text-[var(--brand-deep-teal)]">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {testimonial.role}
                  </p>
                  <p className="text-sm font-medium text-[var(--brand-teal)]">
                    {testimonial.company}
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
