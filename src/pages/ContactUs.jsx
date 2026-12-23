import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "../components/common/Container";
import PageBanner from "../components/common/PageBanner";
import Reveal from "../components/common/Reveal";
import homepageImages from "../data/homepageImages";
import siteConfig from "../data/siteConfig";

function ContactUs() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const recipient = "gyanendra.me09@gmail.com";
    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Website inquiry from ${name}`,
          _replyto: email,
        }),
      });
      const result = await response.json();

      if (!response.ok || result.success !== "true") {
        throw new Error(
          result.message || "The email service rejected the inquiry.",
        );
      }

      setStatus(
        "Your inquiry was sent successfully. Thank you for contacting us.",
      );
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus(
        `We couldn't send your inquiry. Please try again or email ${recipient} directly.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <PageBanner
        variant="contact"
        eyebrow="Get in touch"
        title="Contact HECTOGRO®"
        description="Tell us a little about what you need, and we’ll help you find the right way forward."
        image={homepageImages.contact}
        imageCaption="Let’s start with what matters to your business"
      />
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal className="space-y-7">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Contact information
                </h2>
                <p className="mt-2 leading-relaxed text-slate-600">
                  Reach out by phone, email, or visit our registered address.
                </p>
              </div>
              <div className="flex gap-4">
                <Mail
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 text-orange-500"
                />
                <div>
                  <h3 className="font-semibold text-slate-900">Email</h3>
                  {siteConfig.contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="mt-1 block text-slate-600 transition-colors hover:text-orange-600"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <Phone
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 text-orange-500"
                />
                <div>
                  <h3 className="font-semibold text-slate-900">Phone</h3>
                  <a
                    href={`tel:${siteConfig.contact.phoneHref}`}
                    className="mt-1 inline-block text-slate-600 transition-colors hover:text-orange-600"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 text-orange-500"
                />
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Registered address
                  </h3>
                  <address className="mt-1 not-italic leading-relaxed text-slate-600">
                    {siteConfig.contact.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-bold text-slate-900">
                Send an inquiry
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Send us a message and we’ll get back to you as soon as possible.
              </p>
              <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    required
                    className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                >
                  {isSubmitting ? "Sending..." : "Send inquiry"}
                </button>
                {status && (
                  <p role="status" className="text-sm text-slate-600">
                    {status}
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

export default ContactUs;
