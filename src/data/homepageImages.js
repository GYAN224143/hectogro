import hero from "../assets/newImages/hero-banner.jpg";
import about from "../assets/newImages/Why HECTO HOME.jpg";
import homeManufacturing from "../assets/newImages/Deep manufacturing home.jpg";
import manufacturing from "../assets/newImages/Manufacturing Consulting.jpg";
import executiveSearch from "../assets/newImages/Executive Search & Placement.jpg";
import whyChooseUs from "../assets/newImages/WHY CHOOSE  US PAGE A reliable partner.jpg";
import testimonials from "../assets/newImages/Trusted by our clients.jpg";
import contact from "../assets/newImages/Start a conversation HOME.jpg";
import contactBanner from "../assets/newImages/CONTACT PAGE BANNER.jpg";
import aboutBanner from "../assets/newImages/ABOUT_PAGE_BANNER.jpg";
import founder from "../assets/newImages/Puneet Mehendiratta ABOUT.jpg";
import servicesBanner from "../assets/newImages/SERVICES BANNER.jpg";
import industriesBanner from "../assets/newImages/Industry PAGE BANNER.jpg";
import processes from "../assets/newImages/_Process types Industry.jpg";
import products from "../assets/newImages/_Product types Industry.jpg";
import whyChooseUsBanner from "../assets/newImages/WHY CHOOSE  US PAGE BANNER.jpg";
import testimonialsBanner from "../assets/newImages/TESTOMONIAL PAGE BANNER.jpg";
import clientsBanner from "../assets/newImages/CLIENT PAGE BANNER.jpg";

function localImage(src, alt) {
  return { src, alt };
}

const homepageImages = {
  hero: localImage(
    hero,
    "Manufacturing experience at HECTOGRO",
  ),
  about: localImage(
    about,
    "HECTOGRO's manufacturing consulting experience",
  ),
  manufacturing: localImage(
    manufacturing,
    "Manufacturing consulting",
  ),
  homeManufacturing: localImage(
    homeManufacturing,
    "Deep manufacturing expertise",
  ),
  executiveSearch: localImage(
    executiveSearch,
    "Executive search and placement",
  ),
  whyChooseUs: localImage(
    whyChooseUs,
    "A reliable partner for manufacturing improvement",
  ),
  testimonials: localImage(
    testimonials,
    "Trusted by our clients",
  ),
  contact: localImage(
    contact,
    "Start a conversation with HECTOGRO",
  ),
  contactBanner: localImage(
    contactBanner,
    "Contact HECTOGRO",
  ),
  aboutBanner: localImage(
    aboutBanner,
    "About HECTOGRO",
  ),
  founder: localImage(
    founder,
    "Puneet Mehendiratta",
  ),
  servicesBanner: localImage(
    servicesBanner,
    "HECTOGRO services",
  ),
  industriesBanner: localImage(
    industriesBanner,
    "HECTOGRO industry experience",
  ),
  processes: localImage(
    processes,
    "Manufacturing process types",
  ),
  products: localImage(
    products,
    "Manufacturing product types",
  ),
  whyChooseUsBanner: localImage(
    whyChooseUsBanner,
    "Why choose HECTOGRO",
  ),
  testimonialsBanner: localImage(
    testimonialsBanner,
    "HECTOGRO client testimonials",
  ),
  clientsBanner: localImage(
    clientsBanner,
    "HECTOGRO clients",
  ),
};

export default homepageImages;
