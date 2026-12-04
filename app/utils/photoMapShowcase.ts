// Shared by app/pages/interactive_photo_gallery.vue and its FAQPage JSON-LD in
// config/seo.ts, so the structured data always matches the visible answers.
//
// The product is the 2D Atlas published read-only (photoreka_web
// AtlasShareDialog / PublicAtlas / PublicEmbedView, photoreka_main_api
// PublicAtlasController). Check the limits below there before changing them.

/** Most photos a published map can hold (PublicAtlasService MAX_LIMIT). */
export const PHOTO_MAP_MAX_PHOTOS = 50000;

/** The live demo map, published from the demo account (username "demo"). */
export const PHOTO_MAP_DEMO_URL = "https://app.photoreka.com/demo/photo-map";

/** The five ways a visitor can rearrange a published map. */
export const PHOTO_MAP_READINGS = [
  {
    key: "general",
    name: "General",
    kicker: "What looks alike",
    description:
      "The overall look of each photo: subject, composition and style together. The closest reading to how you'd sort prints on a table.",
  },
  {
    key: "story",
    name: "Narrative",
    kicker: "What's happening",
    description:
      "The story inside the frame. Street scenes, portraits and quiet moments find their kind, wherever and whenever they were shot.",
  },
  {
    key: "context",
    name: "Contextual",
    kicker: "Where it unfolds",
    description:
      "The scene and its setting: markets, coastlines, interiors, crowds. Photos from different years meet because they share a world.",
  },
  {
    key: "color_histogram",
    name: "Chromatic",
    kicker: "Color",
    description:
      "The palette of each photo. Your blues, your warm evenings and your black-and-white work each gather in their own region.",
  },
  {
    key: "visual_aspects",
    name: "Technical",
    kicker: "Light and craft",
    description:
      "How each photo was made: light, depth of field, framing and technique. A reading for photographers and the people who hire them.",
  },
];

export const PHOTO_MAP_FAQS = [
  {
    question: "Is this a map of where my photos were taken?",
    answer:
      "No. It's a map of what your photos show. Photoreka places every photo next to the ones that look, feel or read alike, so no GPS data is needed and archive photos without coordinates are included. If you're after a world map of your photo locations, Photoreka has one inside the app, but that one stays private.",
  },
  {
    question: "Do people need an account to see my map?",
    answer:
      "No. Anyone with the link can open it in a browser, on a computer or a phone, without signing up or installing anything.",
  },
  {
    question: "What can visitors do on a shared map?",
    answer:
      "They can pan and zoom, switch between the five readings (General, Narrative, Contextual, Chromatic and Technical) and watch the photos rearrange, follow the guides and patterns, and open any photo to see it larger. They can't search, filter or see your photos' metadata, scores or private collections.",
  },
  {
    question: "Can I embed it on my website?",
    answer:
      "Yes. When you publish, Photoreka gives you an embed code: a standard iframe you can paste into Squarespace, WordPress, Wix, Webflow or any page that accepts HTML. The map fills the frame, and a small label shows its title and your name.",
  },
  {
    question: "Does the map update when I add new photos?",
    answer:
      "Not on its own. A shared map is a snapshot of your map at the moment you publish it, so nothing new appears until you decide. When you're ready, press Update with current map: the link and any embeds stay the same.",
  },
  {
    question: "How many photos can a shared map hold?",
    answer: `The same photos you see on your own map when you publish, up to ${PHOTO_MAP_MAX_PHOTOS.toLocaleString("en-US")}. It opens with the reading, guides and background you had chosen.`,
  },
  {
    question: "Is it a client gallery? Can visitors download my photos?",
    answer:
      "It isn't a client gallery: there's no proofing, favorites or download button. To deliver a shoot, a client gallery service is the better tool. The map is for showing the range of your work. Keep in mind that the photos you publish become public, so anyone with the link can see them, and anything shown on a public web page can be saved by a determined visitor. Publish what you're happy to show.",
  },
  {
    question: "How is it different from a portfolio?",
    answer:
      "A portfolio is your 15 to 30 strongest photos in a fixed order. The map is everything else around them, organized by what the images are. They work together: published portfolios and your map live side by side on your public page.",
  },
  {
    question: "Can I stop sharing it?",
    answer:
      "Yes, at any time. Stop sharing takes the map offline, and the link and every embed stop showing it. You can publish it again later, though it may get a different link.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Sharing your map is included with every Photoreka account, at no extra cost. You only pay for analyzing your photos, the same as for everything else in Photoreka, and new accounts get 100 photos free.",
  },
];
