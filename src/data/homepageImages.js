function unsplashImage(photoId, alt) {
  const imageAtWidth = (width) =>
    `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;

  return {
    src: imageAtWidth(1000),
    srcSet: `${imageAtWidth(480)} 480w, ${imageAtWidth(900)} 900w, ${imageAtWidth(1500)} 1500w`,
    sizes: "(max-width: 768px) 100vw, 50vw",
    alt,
  };
}

const homepageImages = {
  hero: unsplashImage(
    "photo-1581091226825-a6a2a5aee158",
    "Engineer working at precision equipment in a bright manufacturing workspace",
  ),
  about: unsplashImage(
    "photo-1581092160562-40aa08e78837",
    "Engineer reviewing technical drawings and production plans",
  ),
  manufacturing: unsplashImage(
    "photo-1581092580497-e0d23cbdf1dc",
    "Digital manufacturing floor plan displayed for operational review",
  ),
  executiveSearch: unsplashImage(
    "photo-1521737711867-e3b97375f902",
    "Professionals collaborating around a worktable",
  ),
  whyChooseUs: unsplashImage(
    "photo-1581091226825-a6a2a5aee158",
    "Manufacturing engineer focused on equipment and process work",
  ),
  testimonials: unsplashImage(
    "photo-1551836022-d5d88e9218df",
    "Business professionals meeting to discuss a project",
  ),
  contact: unsplashImage(
    "photo-1521737711867-e3b97375f902",
    "Colleagues working together in a professional setting",
  ),
};

export default homepageImages;
