import homepageImages from "./homepageImages";

const pageImages = {
  about: {
    banner: homepageImages.about,
    founder: homepageImages.hero,
  },
  services: {
    banner: homepageImages.manufacturing,
    manufacturing: homepageImages.manufacturing,
    executiveSearch: homepageImages.executiveSearch,
  },
  industries: {
    banner: homepageImages.hero,
    processes: homepageImages.manufacturing,
    products: homepageImages.about,
  },
  whyChooseUs: {
    banner: homepageImages.whyChooseUs,
    story: homepageImages.about,
  },
  testimonials: {
    banner: homepageImages.testimonials,
  },
  clients: {
    banner: homepageImages.testimonials,
  },
};

export default pageImages;
