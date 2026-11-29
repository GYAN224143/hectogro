import LegalPage from "../components/common/LegalPage";
import siteConfig from "../data/siteConfig";

const sections = [
  {
    title: "Using this website",
    paragraphs: [
      `This website is provided by ${siteConfig.name} for general information about our business, operational consulting, executive search, and related services. By accessing or using it, you agree to use the website lawfully and in a way that does not disrupt or damage it.`,
      "The information on the website is general and may be updated, changed, or removed without notice.",
    ],
  },
  {
    title: "Services and enquiries",
    paragraphs: [
      "Website descriptions are not an offer to provide a particular service on fixed terms. Any engagement, scope, fees, deliverables, and timelines will be agreed separately in writing between the relevant parties.",
      "Sending an enquiry or receiving a response does not create a client, employment, recruitment, or advisory relationship. Do not send confidential or sensitive information unless appropriate arrangements have been agreed.",
    ],
  },
  {
    title: "No guaranteed outcomes or professional advice",
    paragraphs: [
      "Examples, descriptions, and opinions on this website are for general information only. They are not a substitute for advice tailored to your circumstances, and no business, operational, hiring, or financial outcome is guaranteed. Decisions should be based on your own assessment and any formal written engagement.",
    ],
  },
  {
    title: "Website content and intellectual property",
    paragraphs: [
      "Unless stated otherwise, the website’s text, branding, design, and other original materials belong to HECTO GRO® or are used with permission. You may view and use the website for personal or internal business reference. You must not copy, republish, commercially exploit, or misrepresent website materials without prior permission, except where applicable law allows.",
    ],
  },
  {
    title: "Third-party websites and services",
    paragraphs: [
      "This website may link to third-party services, including LinkedIn, WhatsApp, email providers, and externally hosted images. These services are not controlled by HECTO GRO®. Their content, availability, terms, and privacy practices are their own, and following a link is at your discretion.",
    ],
  },
  {
    title: "Availability and liability",
    paragraphs: [
      "We make reasonable efforts to keep the website available and its information current, but do not guarantee uninterrupted access, error-free operation, or that all information is complete or up to date.",
      "To the extent permitted by applicable law, HECTO GRO® is not liable for indirect or consequential loss arising from use of, or inability to use, this informational website. Nothing in these terms limits liability where it cannot lawfully be limited.",
    ],
  },
  {
    title: "Changes and applicable law",
    paragraphs: [
      "We may revise these terms by publishing an updated version on this page. Your continued use of the website after a change means you use it subject to the revised terms.",
      "These terms are governed by the laws of India, subject to applicable legal requirements. Any dispute will be handled by a court of competent jurisdiction.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      `For questions about these terms, contact us at ${siteConfig.contact.emails.join(" or ")}.`,
    ],
  },
];

function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The basic terms for accessing and using the HECTO GRO® website and its service information."
      sections={sections}
      eyebrow=""
    />
  );
}

export default TermsAndConditions;
