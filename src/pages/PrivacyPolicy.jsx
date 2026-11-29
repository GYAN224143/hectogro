import LegalPage from "../components/common/LegalPage";
import siteConfig from "../data/siteConfig";

const sections = [
  {
    title: "About this policy",
    paragraphs: [
      `This Privacy Policy explains how ${siteConfig.name} handles information when you visit this website or contact us about our consulting and executive search services.`,
      "The site is an informational website. Its inquiry form opens a pre-filled message in your own email application; it does not submit form data to a website server or store it on this site.",
    ],
  },
  {
    title: "Information you choose to send us",
    paragraphs: [
      "If you send an email or contact us by phone or WhatsApp, we may receive the details you choose to share, such as your name, contact information, organisation, hiring or operational needs, and the contents of your message.",
      "We use this information to respond to your enquiry, discuss relevant services, maintain business correspondence, and meet applicable legal obligations. Sending a message does not by itself create a client or service relationship.",
    ],
  },
  {
    title: "Information processed when you visit",
    paragraphs: [
      "The website does not ask you to create an account. Our hosting and network providers may process basic technical information, such as IP address, browser or device details, requested pages, and access times, to deliver and protect the website. Their handling and retention of this information depend on the providers and their terms.",
    ],
  },
  {
    title: "Cookies and third-party services",
    paragraphs: [
      "This website does not currently use its inquiry form to collect information in a server-side database. Links to services such as LinkedIn, WhatsApp, and your email application take you to services operated by others. Website images may also be delivered by third-party image providers. Those providers have their own privacy practices, which apply when you use their services.",
    ],
  },
  {
    title: "Sharing, retention, and security",
    paragraphs: [
      "We do not sell personal information. Information sent to us may be shared with service providers who help us operate our business, or where disclosure is required by law. We keep correspondence only as long as reasonably needed for the purposes described above, legitimate business needs, or legal requirements.",
      "We take reasonable care with information we receive, but no internet transmission or storage method can be guaranteed completely secure.",
    ],
  },
  {
    title: "Your choices and contacting us",
    paragraphs: [
      "You can choose what information to include in an enquiry. To ask about or request correction or deletion of information you have sent us, contact us using the details below. We may need to retain some records where the law requires it or where they are needed to resolve a matter.",
      `Email: ${siteConfig.contact.emails.join(" or ")}. Phone: ${siteConfig.contact.phoneDisplay}.`,
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy when the website or our practices change. The latest version and its update date will be published on this page.",
    ],
  },
];

function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How HECTO GRO® handles information when you browse the website or get in touch about our services."
      sections={sections}
    />
  );
}

export default PrivacyPolicy;
