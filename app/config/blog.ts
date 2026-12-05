/**
 * Contenido del blog (data-driven, sin CMS externo).
 * Cada post es un objeto en `blogPosts`. El layout vive en
 * app/pages/blog/index.vue (listado) y app/pages/blog/[slug].vue (artículo),
 * que renderizan `content` genéricamente según el `type` de cada bloque.
 */

export interface BlogAuthor {
  name: string;
  role?: string;
}

export type BlogBlock =
  | { type: "p"; html: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string; id: string }
  | { type: "quote"; text: string; cite?: string }
  // Each list item is HTML, like a paragraph's `html`.
  | { type: "list"; ordered?: boolean; items: string[] }
  | {
      type: "image";
      alt: string;
      caption?: string;
      src?: string;
      placeholder?: boolean;
      ratio?: string;
    }
  | {
      type: "callout";
      variant?: "info" | "tip" | "warning";
      title?: string;
      html: string;
    }
  | {
      type: "cta";
      eyebrow?: string;
      title: string;
      text?: string;
      buttonLabel: string;
      action: "demo" | "signup" | "link";
      href?: string;
    };

export interface BlogPost {
  slug: string;
  title: string;
  /** Shorter title for the search result; the article keeps `title` as its heading. */
  seoTitle?: string;
  excerpt: string;
  description: string;
  keywords?: string;
  category: string;
  tags: string[];
  coverImage?: string;
  coverPlaceholder?: boolean;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  author: BlogAuthor;
  toc?: boolean;
  hidden?: boolean;
  /** A product banner shown right under the cover. */
  promo?: "critique";
  content: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "introducing-pictoreka-for-illustrators",
    title: "Introducing Pictoreka: Photoreka's Sister App for Illustrators",
    seoTitle: "Introducing Pictoreka, an AI Organizer for Illustrators",
    excerpt:
      "Photoreka reads photographs. Pictoreka reads drawings: an AI organizer for illustrators, comic artists and concept artists that keeps your own work and your references apart, and never generates images.",
    description:
      "Pictoreka is Photoreka's sister app for illustrators, comic and concept artists: find any piece by description, rank your work by market, keep references apart.",
    keywords:
      "Pictoreka, AI organizer for illustrators, illustration organizer, organize art references, reference library for artists, AI app for illustrators, comic artist portfolio, concept art reference library",
    category: "Inside Photoreka",
    tags: ["Pictoreka", "Illustration", "Reference Library", "Announcement"],
    coverImage: "/blog/pictoreka_scores.webp",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingMinutes: 7,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Photoreka is built for photographs, and only photographs: its analysis reads light, framing and the moment a picture was taken, and our terms leave drawings and illustrations out. Illustrators have the same problem photographers do, an archive that has outgrown its folders, so we built a separate app for them: <a href='https://www.pictoreka.com/'>Pictoreka</a>, an AI organizer for illustrators, comic artists and concept artists.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "Pictoreka does for an illustrator's archive what Photoreka does for a photographer's: it reads every piece, so you can find it by describing it, rank your own work and see your archive as a whole. It's a separate app with its own account, built on the same principles: it never generates images and never trains AI on your work. New accounts are opening soon; you can <a href='https://www.pictoreka.com/?waitlist=1'>join the waitlist</a>.",
      },
      {
        type: "h2",
        text: "Why a Separate App",
        id: "why-a-separate-app",
      },
      {
        type: "p",
        html: "An illustration isn't judged like a photograph. A picture book spread has to leave room for text, a comic page has to read in order, a cover has to work at thumbnail size, and a sketch is a different object from a final. None of that is about light or the decisive moment, which is what Photoreka's analysis is built to read.",
      },
      {
        type: "p",
        html: "Illustrators also live with two archives at once: the work they made and the references they collect, often in the same folders. A tool that ranks them together would tell you a museum painting beats your own sketch, which is true and useless. Bolting all of that onto a photo app would have made both apps worse, so Pictoreka has its own analysis, its own criteria and its own library.",
      },
      {
        type: "h2",
        text: "What Pictoreka Does",
        id: "what-pictoreka-does",
      },
      {
        type: "p",
        html: "You bring your pieces (JPEG, PNG, WebP, GIF, SVG or PSD, from sketches and roughs to finals) and mark each one as your work or a reference. Pictoreka reads every piece: what kind of piece it is (spread, cover, comic page, poster, lettering…), how finished, the technique, style, palette, any visible text and the characters in it. No manual tagging. Then the tools below work on that reading.",
      },
      {
        type: "h3",
        text: "Your Work and Your References, Kept Apart",
        id: "work-and-references",
      },
      {
        type: "p",
        html: "Your work and your references live in two libraries. Both are analyzed, so you can search them, compare them and see them on the map, but rankings, reports and portfolios only ever measure your own work. Reference scores start hidden; if you turn them on, references are ranked among themselves, never against you. Each reference can carry the artist's credit and the link to where you found it, so the source travels with the image (<a href='https://www.pictoreka.com/reference-library/'>reference library</a>).",
      },
      {
        type: "image",
        alt: "Pictoreka's References library: 59 reference images by other artists, from bird studies and a ship section to manga and pulp comic covers, with scores hidden and the filters panel open on characters, piece type, finish, technique, style, framing, background, text and mood",
        caption: "The References library: analyzed and filterable, with scores hidden by default",
        src: "/blog/pictoreka_references.webp",
      },
      {
        type: "h3",
        text: "Find Any Piece by Describing It",
        id: "search-by-description",
      },
      {
        type: "p",
        html: "Type what you remember, the way you'd describe it to a friend: 'an old man sharing a bench with a crow', 'spreads with lots of space for text', 'creature and character design sheets'. Search works across your work, your references or both, in three modes: Broad when you're browsing for a direction, Adaptive for most searches, and Precise when you need exactly what you typed. Chips above the results show how the query was understood, and any result can start a search for similar pieces (<a href='https://www.pictoreka.com/illustration-search/'>illustration search</a>).",
      },
      {
        type: "image",
        alt: "Pictoreka's search for 'an old man sharing a bench with a crow': results mixing the artist's own pieces and references, each labeled Your work or Reference, with the matched tags of the selected piece in a side panel",
        caption: "One search across your work and your references, each result labeled",
        src: "/blog/pictoreka_search.webp",
      },
      {
        type: "h3",
        text: "Scores Written for Illustration",
        id: "scores-for-illustration",
      },
      {
        type: "p",
        html: "Your own pieces are scored from 1 to 10 on four fundamentals (Craft, Composition, Aesthetics and Originality) and four bonus criteria that count only where they apply: Story, Concept, Humor and Readability. A spot illustration without a joke isn't penalized for missing Humor.",
      },
      {
        type: "p",
        html: "The same piece is then read through six market lenses (General, Picture book, Editorial, Covers, Comic and Concept art), each weighing the criteria the way that market does. Picture book, for example, gives Aesthetics more weight and lets Story count. You can also set your own weights and save them as presets. Every piece shows its place within its group, such as 64th of 136 finished interior illustrations, so you're comparing like with like rather than a sketch with a cover (<a href='https://www.pictoreka.com/illustration-scoring/'>illustration scoring</a>).",
      },
      {
        type: "callout",
        variant: "tip",
        title: "A score is a lens, not a verdict",
        html: "Art is subjective, and the scores don't pretend otherwise. They're most useful for sorting a large archive quickly, spotting your strongest pieces for a specific market and seeing how your work changes over time, not for deciding whether a piece is good.",
      },
      {
        type: "h3",
        text: "Your Archive on a Map",
        id: "map-of-the-archive",
      },
      {
        type: "p",
        html: "The Map lays out your whole library at once, every piece placed next to the ones it resembles. Switch the reading between General, Narrative, Contextual, Chromatic and Technical and the map rearranges: by what the pieces tell, where they're set, their color or how they were made. Guides label each dense area, so the clusters of your archive (the lettering, the sketchbook pages, the night scenes) show themselves without any tagging.",
      },
      {
        type: "image",
        alt: "Pictoreka's Map of a demo archive: 657 pieces arranged by visual similarity, with labeled zones such as open sketchbook, bookshelves, urban environment, foliage, hills, headline, flat field and ocean",
        caption: "657 pieces laid out by similarity, with each dense zone labeled",
        src: "/blog/pictoreka_map.webp",
      },
      {
        type: "p",
        html: "You can share your map as a link or embed it on your website. Visitors explore it without an account, and only your own work is published, never your references (<a href='https://www.pictoreka.com/interactive-illustration-gallery/'>interactive illustration gallery</a>).",
      },
      {
        type: "h3",
        text: "Characters and Lettering",
        id: "characters-and-lettering",
      },
      {
        type: "p",
        html: "If you draw the same fox across a picture book, a poster and a dozen sketches, Pictoreka groups those appearances into one character. You name it, merge two groups that turn out to be the same, or split one that isn't, and from then on you can open every piece where it appears. Visible text is transcribed too, with its role (headline, subheading, text in the scene) and language, so a word you lettered years ago is one search away (<a href='https://www.pictoreka.com/characters-and-texts/'>characters and texts</a>).",
      },
      {
        type: "image",
        alt: "A poster titled Drawing Animals with a fox, a crow and a seal, the fox outlined on the image; beside it, the piece's details and its characters (Mr Fox, in 6 pieces; a black crow, in 3) and the transcribed text: Drawing Animals, headline, English; Tuesday 6 PM Art School, subheading",
        caption: "A character outlined on the piece, with its other appearances and the transcribed lettering",
        src: "/blog/pictoreka_characters.webp",
      },
      {
        type: "h3",
        text: "Moodboards, Portfolios and a Chat",
        id: "moodboards-portfolios-chat",
      },
      {
        type: "p",
        html: "A moodboard can mix your own pieces and your references. Give it a theme and Pictoreka fills it from your library; Arrange lays it out in rows with similar pieces together, and the board's own chat helps you split it into groups (<a href='https://www.pictoreka.com/illustration-moodboard/'>moodboards</a>).",
      },
      {
        type: "image",
        alt: "A Pictoreka moodboard: vintage travel and event posters arranged in rows on the left, bold lettering posters and smaller pieces on the right, with the Add, Theme, Arrange and Chat buttons above",
        caption: "A moodboard arranged into rows, with its theme, arrange and chat tools",
        src: "/blog/pictoreka_moodboard.webp",
      },
      {
        type: "p",
        html: "Portfolios work only with your own work: pick the pieces by hand, build one with the chat, or let Pictoreka propose a selection from a theme, then reorder it, export it as PDF, JPEG or ZIP, or publish it as a page of your own (<a href='https://www.pictoreka.com/illustration-portfolio-builder/'>portfolio builder</a>). And the chat answers questions about your whole library, such as 'which are my strongest interior illustrations?', always telling your work and your references apart (<a href='https://www.pictoreka.com/illustration-chat/'>illustration chat</a>).",
      },
      {
        type: "h2",
        text: "What It Shares With Photoreka",
        id: "what-it-shares",
      },
      {
        type: "p",
        html: "The principles are the same. Pictoreka reads images so it can organize and curate them; it doesn't generate, alter or transform them, and it never trains AI models on yours. Only a reduced copy of each image is uploaded, your originals stay where they are, and nothing becomes public unless you publish it. The tools will feel familiar if you use Photoreka: natural-language search, a similarity map, scores you can rank by, and a portfolio builder.",
      },
      {
        type: "p",
        html: "What it doesn't share is the account or the library. Photographers stay on Photoreka; illustrators, comic artists and concept artists get an app made for their work. If you do both, keep your photographs here and your drawings there.",
      },
      {
        type: "cta",
        eyebrow: "For illustrators, comic and concept artists",
        title: "See Pictoreka on a real illustration archive",
        text: "See what it does for illustrators, comic and concept artists, and join the waitlist for early access.",
        buttonLabel: "Visit Pictoreka",
        action: "link",
        href: "https://www.pictoreka.com/",
      },
    ],
  },
  {
    slug: "embed-interactive-photo-gallery-website",
    title:
      "How to Embed an Interactive Photo Gallery on Your Website (Squarespace, WordPress, Wix, Webflow)",
    seoTitle: "How to Embed an Interactive Photo Gallery on Your Website",
    excerpt:
      "Step-by-step instructions for adding an embed code to Squarespace, WordPress, Wix and Webflow, which plans allow an iframe, and where an embedded photo map fits next to a portfolio.",
    description:
      "Add an embedded photo gallery to Squarespace, WordPress, Wix or Webflow: step-by-step iframe instructions, which plans allow embed code, and sizing tips.",
    keywords:
      "embed photo gallery on website, photo gallery embed code, embed interactive photo gallery, add iframe to squarespace, squarespace code block iframe, add iframe to wordpress, wordpress.com custom html iframe, add iframe to wix, wix embed html, webflow code embed iframe, photo gallery widget, photography website gallery",
    category: "Photography Tips",
    tags: [
      "Interactive Photo Gallery",
      "Embed Code",
      "Squarespace",
      "WordPress",
      "Wix",
      "Webflow",
    ],
    coverImage: "/atlas/2d.webp",
    publishedAt: "2026-12-03",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Most photography websites show work the same way: a grid, a slideshow, a lightbox. That's the right format for a tight edit. It is a poor one for the rest of an archive, the thousands of frames that show what you actually photograph and how long you've been at it. An <strong>interactive photo gallery</strong> that visitors explore instead of scroll can carry that, and on most website builders it goes in through a single embed code.",
      },
      {
        type: "p",
        html: "This guide shows how to add an embed code (an iframe) to Squarespace, WordPress, Wix and Webflow, which plans allow it as of December 2026, and how to size and place it. It uses Photoreka's <a href='/interactive_photo_gallery/'>shareable photo map</a> as the example, but the steps work for any iframe.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "Copy the embed code, then paste it into a <strong>Code block</strong> on Squarespace (Core plan or above), a <strong>Custom HTML block</strong> on WordPress (on WordPress.com, any paid plan with hosting features activated), an <strong>Embed HTML</strong> element on Wix, or a <strong>Code Embed</strong> element on Webflow (paid site plan or Workspace). Give it the full width of the page and about 600 pixels of height. If you only need a few dozen photos in a grid, your builder's own gallery is simpler.",
      },
      {
        type: "h2",
        text: "Your Options for a Gallery, Honestly",
        id: "your-options",
      },
      {
        type: "p",
        html: "There are three common routes, and an embedded photo map does a different job from all of them.",
      },
      {
        type: "h3",
        text: "Your Builder's Own Gallery",
        id: "native-galleries",
      },
      {
        type: "p",
        html: "Every platform here has one, and for a curated set it's the best choice: no extra service, no extra cost, styled by your theme. Squarespace's <a href='https://support.squarespace.com/hc/en-us/articles/360035636332-Gallery-sections' target='_blank' rel='noopener'>gallery sections</a> offer grid, strip, masonry and slideshow layouts and hold up to 250 images each. Wix has the <a href='https://support.wix.com/en/article/wix-pro-gallery-adding-and-setting-up-your-gallery' target='_blank' rel='noopener'>Pro Gallery</a>, with preset or custom layouts and an expand mode for viewing items larger. WordPress's core <a href='https://wordpress.org/documentation/article/gallery-block/' target='_blank' rel='noopener'>Gallery block</a> lays out 1 to 8 columns and, with Enlarge on click, opens images in a lightbox. On Webflow, galleries are usually built with a lightbox, which Webflow's own glossary calls <a href='https://university.webflow.com/glossary/lightbox' target='_blank' rel='noopener'>a common way to feature a photo gallery</a>.",
      },
      {
        type: "h3",
        text: "WordPress Gallery Plugins",
        id: "wordpress-plugins",
      },
      {
        type: "p",
        html: "On WordPress, plugins add layouts and selling tools. <a href='https://wordpress.org/plugins/nextgen-gallery/' target='_blank' rel='noopener'>NextGEN Gallery</a> (300,000+ active installations) has slideshow, thumbnail and image browser galleries plus albums for free, with proofing and ecommerce in Pro. <a href='https://wordpress.org/plugins/envira-gallery-lite/' target='_blank' rel='noopener'>Envira Gallery</a> and <a href='https://wordpress.org/plugins/foogallery/' target='_blank' rel='noopener'>FooGallery</a> (100,000+ each) are the other common picks. FooGallery's free version has seven layouts, including masonry and justified, and both plugins keep watermarking and WooCommerce selling for their paid versions.",
      },
      {
        type: "h3",
        text: "Gallery Widgets",
        id: "gallery-widgets",
      },
      {
        type: "p",
        html: "Widget services such as Elfsight's <a href='https://elfsight.com/photo-gallery-widget/' target='_blank' rel='noopener'>Photo Gallery</a> let you build a gallery on their site and paste it into any builder, with seven layouts and a popup that zooms and plays a slideshow. Check the limits before you commit: according to <a href='https://elfsight.com/pricing/' target='_blank' rel='noopener'>Elfsight's pricing page</a>, the free plan allows one widget, 200 views a month and shows Elfsight branding; paid plans raise the view cap, from 5,000 views a month on Basic.",
      },
      {
        type: "h3",
        text: "Where an Embedded Photo Map Fits",
        id: "where-a-map-fits",
      },
      {
        type: "p",
        html: "All three routes show photos you choose and arrange. A Photoreka map does something else: it shows your whole archive, up to 50,000 photos, with every photo placed next to the ones it resembles, a layout Photoreka builds from the images themselves (<a href='/blog/photo-map-by-visual-similarity/'>how similarity maps are built</a>). Visitors pan and zoom, switch between five readings (General, Narrative, Contextual, Chromatic and Technical) and watch the map rearrange, follow guides that label each dense area, and click any photo to see it larger. No GPS is needed: it's a <a href='/blog/map-of-what-not-where/'>map of what your photos show, not where they were taken</a>. We wrote about why that shape suits a large archive in <a href='/blog/catalog-3d-universe-not-a-grid/'>your catalog is a universe, not a grid</a>.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Who should just use a native gallery or a plugin",
        html: "If you're showing 20 to 60 chosen photos in a fixed order, use your builder's gallery. If you need client proofing, downloads or print sales, use a client gallery service or a plugin built for it (our guide to <a href='/blog/how-to-share-your-entire-photo-archive/'>sharing a whole photo archive</a> sorts out client galleries, shared albums and transfers): a Photoreka map has no proofing, favorites or download button. The map earns its place when the point is the range of the work, not one selection.",
      },
      {
        type: "h2",
        text: "Before You Start: Get the Embed Code",
        id: "get-the-embed-code",
      },
      {
        type: "p",
        html: "In Photoreka, open the Atlas on a computer (the Share button isn't on the phone layout), choose how the map should open (reading, guides, background), press Share and publish. The first time, you also pick the username your public page lives under. You get a link to the public page and an embed code like this one:",
      },
      {
        type: "p",
        html: "<code>&lt;iframe src=&quot;https://app.photoreka.com/yourname/photo-map/embed&quot; title=&quot;Photo map&quot; width=&quot;100%&quot; height=&quot;600&quot; style=&quot;border:0;border-radius:12px&quot; loading=&quot;lazy&quot; allowfullscreen&gt;&lt;/iframe&gt;</code>",
      },
      {
        type: "p",
        html: "It's a standard iframe, so there's no plugin or script to install. <code>width=&quot;100%&quot;</code> makes it fill the block you put it in, and <code>loading=&quot;lazy&quot;</code> tells the browser not to load the map until a visitor scrolls near it. Copy it whole.",
      },
      {
        type: "h2",
        text: "Squarespace",
        id: "squarespace",
      },
      {
        type: "p",
        html: "Squarespace's <a href='https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks' target='_blank' rel='noopener'>Code block help page</a> states that iframes and JavaScript need the <strong>Core, Plus or Advanced</strong> plan. Its <a href='https://www.squarespace.com/pricing' target='_blank' rel='noopener'>pricing page</a> puts it the same way: Basic includes a basic code block for HTML, CSS and Markdown, while the advanced code block with iframes starts at Core.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Edit the page where the map should go.",
          "Hover over a section, click Add block (or +) and choose Code.",
          "Click the pencil icon on the block, make sure the mode is set to HTML, and paste the embed code.",
          "Leave Display Source off, so the code is rendered instead of shown as text.",
          "Save, then check the page in Preview in Safe Mode or logged out. Squarespace may hide embedded code from logged-in editors as a security measure, so a blank block in the editor isn't necessarily a problem.",
        ],
      },
      {
        type: "p",
        html: "To give the map room, put the Code block in its own section and stretch the block across the section's full width.",
      },
      {
        type: "h2",
        text: "WordPress",
        id: "wordpress",
      },
      {
        type: "h3",
        text: "WordPress.com",
        id: "wordpress-com",
      },
      {
        type: "p",
        html: "On WordPress.com, iframes are one of the tags that need <strong>a paid plan with hosting features activated</strong>, per its <a href='https://wordpress.com/support/wordpress-editor/blocks/custom-html-block/' target='_blank' rel='noopener'>Custom HTML block guide</a>. The guide is explicit that a paid plan alone isn't enough: you activate hosting features by installing at least one plugin. Plugin installation is now available on every paid plan (Personal, Premium, Business and Commerce), and Personal costs $4 a month before tax, billed yearly, on the <a href='https://wordpress.com/pricing/' target='_blank' rel='noopener'>pricing page</a> as of December 2026. On the free plan, the iframe is removed.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the page or post in the editor.",
          "Click the block inserter (+), search for HTML and choose Custom HTML.",
          "Click Edit HTML, paste the embed code and click Update.",
          "Publish or update the page, then view it on the live site.",
        ],
      },
      {
        type: "h3",
        text: "Self-Hosted WordPress",
        id: "wordpress-org",
      },
      {
        type: "p",
        html: "On a self-hosted WordPress.org site there's no plan to worry about, only user permissions. Add a <a href='https://wordpress.org/documentation/article/custom-html/' target='_blank' rel='noopener'>Custom HTML block</a> (type <code>/html</code> in an empty paragraph), click Edit HTML, paste the code (a preview appears to the right of it) and click Update. One catch: if your account lacks the <code>unfiltered_html</code> capability (a Contributor, for example), WordPress strips the iframe when the post is saved. Ask an administrator to paste the code for you.",
      },
      {
        type: "h2",
        text: "Wix",
        id: "wix",
      },
      {
        type: "p",
        html: "Wix's help articles for the embed element don't list a plan requirement. They do set two rules: only HTTPS code is displayed, and some sites refuse to be embedded (Photoreka's embed URL is HTTPS and is built to be embedded). Wix's <a href='https://support.wix.com/en/article/wix-editor-adding-a-custom-element-to-your-site' target='_blank' rel='noopener'>Custom Element</a> is a different feature that does need a Premium plan and a connected domain; you don't need it here.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "In the Wix Editor, click Add Elements, then Embed Code, then Popular Embeds, and choose Embed HTML. In Wix Studio, the path is Add Elements, then Embed &amp; Social, then Embed Code.",
          "Select the element and click Enter Code.",
          "Paste the embed code and click Apply.",
          "Drag the element's handles to the size you want on the page.",
        ],
      },
      {
        type: "p",
        html: "Wix's <a href='https://support.wix.com/en/article/wix-editor-embedding-a-site-or-a-widget' target='_blank' rel='noopener'>embedding guide</a> notes that its HTML element is itself an iframe, so the map sits inside Wix's frame. To make it fill that frame, change <code>height=&quot;600&quot;</code> to <code>height=&quot;100%&quot;</code> in the code and set the height on the element instead. In the classic Wix Editor, also open the mobile editor: Wix's <a href='https://support.wix.com/en/article/wix-editor-adding-embeds-and-custom-elements-to-your-mobile-site' target='_blank' rel='noopener'>mobile embeds article</a> warns that iframes may not fit on phones, and suggests hiding the desktop element and adding a mobile-only one if needed.",
      },
      {
        type: "h2",
        text: "Webflow",
        id: "webflow",
      },
      {
        type: "p",
        html: "In Webflow, the <a href='https://university.webflow.com/course-lesson/custom-code-at-the-layout-level-code-embed-element' target='_blank' rel='noopener'>Code Embed element requires a paid site plan or Workspace</a>. Free sites without either can't use it.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "In the Designer, create or pick the section or div where the map should live, and set its width and spacing with Webflow's layout tools.",
          "From the Add panel, drag a Code Embed element into that container.",
          "Paste the embed code and save.",
          "Check the result in Preview mode or by publishing to staging.",
        ],
      },
      {
        type: "p",
        html: "If the layout looks wrong, Webflow advises adjusting the parent elements rather than the embed code: the iframe takes its container's full width.",
      },
      {
        type: "h2",
        text: "Size and Placement Tips",
        id: "size-and-placement",
      },
      {
        type: "list",
        items: [
          "Give it width. A map in a narrow text column feels cramped. Use a full-width section, or the widest content width your theme allows.",
          "Keep the height between about 500 and 700 pixels. The default 600 suits a laptop screen; on a phone, check that some of the page still shows above or below the frame.",
          "Leave room to scroll past it on phones. The map takes drags and pinches, so don't make the frame taller than the screen.",
          "Resize freely: the map refits whenever its frame changes size.",
          "Put it after the portfolio, not instead of it: a curated set first (our <a href='/photography_portfolio_builder/'>portfolio builder</a> and <a href='/blog/how-to-sequence-photos/'>how to sequence photos</a> help there), then a heading such as 'The archive', one line saying what the map is, and the map below.",
        ],
      },
      {
        type: "image",
        alt: "Close-up of a shared photo map with guides labeling each dense area",
        caption:
          "Inside an embed the map fills its frame and refits when the frame changes size; the guides give a first-time visitor somewhere to start.",
        src: "/atlas/2d_detail.webp",
      },
      {
        type: "h2",
        text: "What Visitors Can and Can't Do",
        id: "what-visitors-can-do",
      },
      {
        type: "p",
        html: "Visitors need no account and can explore on a phone. In the corner of the embed, a small label shows the map's title and your name and links to the full page, where the map also sits next to any portfolios you've published. A few limits to know first:",
      },
      {
        type: "list",
        items: [
          "It's a snapshot. Photos you add later don't appear until you press Update with current map; the link and every embed stay the same.",
          "Visitors can't search or filter, and they don't see EXIF metadata, locations, scores or private collections.",
          "The photos you publish are public and shown large. Anyone with the link can see them, and anything shown on a web page can be saved by a determined visitor, so publish what you're happy to show.",
          "Stop sharing takes the map offline, together with every embed that shows it. If you publish again later, it may get a different link, so you'd need to paste the new code.",
          "Each account has one shared map. It's included with every Photoreka account at no extra cost; you only pay for analyzing your photos, and new accounts get 100 photos free.",
        ],
      },
      {
        type: "h2",
        text: "If It Doesn't Show Up",
        id: "troubleshooting",
      },
      {
        type: "list",
        items: [
          "Blank block in the Squarespace editor: check the page logged out or in Preview in Safe Mode, and confirm the site is on Core or above.",
          "The iframe disappears after saving in WordPress: on WordPress.com, the plan or hosting features aren't active; on self-hosted WordPress, your user lacks <code>unfiltered_html</code>.",
          "Cropped on Wix: the element is smaller than the code's size. Switch the code's height to 100% and size the element.",
          "No Code Embed in Webflow: the site has no paid site plan or Workspace.",
          "'This map isn't available' instead of the map: the map was taken offline with Stop sharing, or republished under a different link.",
        ],
      },
      {
        type: "p",
        html: "To see what your visitors would get, open the live demo on the <a href='/interactive_photo_gallery/'>interactive photo gallery page</a>, no account needed. Narrow your browser window to roughly the width of the column you plan to use and watch the map refit, then click a photo to see what opens.",
      },
      {
        type: "cta",
        eyebrow: "Interactive photo gallery",
        title: "Explore a live shared map, then embed your own",
        text: "See a real published map exactly as visitors see it, switch between the five readings and copy a sample embed code. Sharing is included with every account; new accounts get 100 photos free.",
        buttonLabel: "Explore the live map",
        action: "link",
        href: "/interactive_photo_gallery/",
      },
    ],
  },
  {
    slug: "how-to-share-your-entire-photo-archive",
    title: "How to Share Your Entire Photo Archive (Not Just 20 Photos)",
    excerpt:
      "Sending files, delivering a shoot and letting people browse years of work are three different jobs, and each has its own tool. What WeTransfer, Dropbox, Google Photos and iCloud shared albums actually allow, when a client gallery is the right answer, and how to put a whole body of work online without making people scroll through a pile.",
    description:
      "How to share your whole photo archive: transfer limits, shared albums, client galleries, Flickr, and a shared map of thousands of photos anyone can browse.",
    keywords:
      "share entire photo library, share all my photos with friends, share photo archive, photography archive online, share whole photo collection, share thousands of photos, shared photo album with link, share photos without download, photo archive website",
    category: "Photography Tips",
    tags: [
      "Sharing",
      "Photo Archive",
      "Body of Work",
      "Interactive Photo Gallery",
      "2D Atlas",
    ],
    coverImage: "/home/hero_atlas_7.jpg",
    publishedAt: "2026-12-03",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Somebody asks to see your photos. Not the twenty on your website, not this week's post: <em>all of it</em>. A friend who wants the trip, an editor who wants to know what you have, a mentor who wants to see what you actually do. Most of us answer with a link to something too small or a folder far too big, and neither shows what years of photographing add up to.",
      },
      {
        type: "p",
        html: "The problem is that “sharing photos” covers three different jobs, and the tools that are excellent at one are clumsy at the others. Pick the job first and the tool follows.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "If people need the files, send them: a transfer service or a shared album, within the limits below. If you're delivering a client shoot, use a client gallery such as Pixieset, built for proofing and downloads. If you want people to <em>browse</em> a whole body of work, you need something that organizes thousands of photos for a visitor: Flickr albums, an archive website you curate by hand, or a shared map like Photoreka's <a href='/interactive_photo_gallery/'>interactive photo gallery</a>, which lays out up to 50,000 photos by what they show. Before any of it, edit what goes in.",
      },
      {
        type: "h2",
        text: "Three Jobs That All Get Called “Sharing”",
        id: "three-jobs",
      },
      {
        type: "list",
        items: [
          "<strong>Sending files.</strong> The other person wants copies: to print, to keep, to post. Success means the files arrive intact.",
          "<strong>Delivering a shoot.</strong> A client paid for a session and needs to choose, comment and download. Success means a smooth handover, often with sales attached.",
          "<strong>Letting people browse a body of work.</strong> Nobody needs the files. They want to understand what you photograph, how much of it there is and how it hangs together. Success means a visitor finds their way through thousands of images without getting lost.",
        ],
      },
      {
        type: "p",
        html: "The third job is the one most tools ignore, and the one an archive is actually for.",
      },
      {
        type: "h2",
        text: "When They Need the Files: Transfers and Shared Albums",
        id: "sending-files",
      },
      {
        type: "h3",
        text: "Transfer services",
        id: "transfer-services",
      },
      {
        type: "p",
        html: "Transfer services move a batch of files from you to someone else and then forget about them. As of December 2026, WeTransfer's free plan lets you <a href='https://wetransfer.com/help-center/subscriptions/plan-limits' target='_blank' rel='noopener'>send up to 10 transfers, or 3 GB in total, in any rolling 30-day window</a>, and free transfers <a href='https://wetransfer.com/resources/send-large-files/send-files-over-2gb' target='_blank' rel='noopener'>stay available for up to 3 days</a>. <a href='https://help.dropbox.com/share/dropbox-transfer' target='_blank' rel='noopener'>Dropbox Transfer</a> on the free Basic plan sends up to 2 GB per transfer, and the transfer expires after 7 days.",
      },
      {
        type: "p",
        html: "Do the arithmetic before you promise anyone “all of it”. At around 10 MB per full-size JPEG, 3 GB is about 300 photos. That's a trip, not an archive. Transfers are the right tool for a handful of finished files that someone will download and keep; they are the wrong tool for ten years of work, and the link is gone in days anyway.",
      },
      {
        type: "h3",
        text: "Shared albums",
        id: "shared-albums",
      },
      {
        type: "p",
        html: "Shared albums stay put and usually allow other people to add their own photos, which is why they are the default for families and group trips. In Google Photos, <a href='https://support.google.com/photos/answer/6131416' target='_blank' rel='noopener'>anyone with the link to a shared album can view the photos and add to it</a>, and recipients can save copies to their own library.",
      },
      {
        type: "p",
        html: "Apple changed its rules with iOS 27, so check which kind of album you have. According to Apple's <a href='https://support.apple.com/en-us/148868' target='_blank' rel='noopener'>Shared Albums limits</a> page, albums created in iOS 27, macOS 27 or later, or on the web keep photos at full resolution and have no per-album photo limit beyond the owner's iCloud storage (and they count against it), with up to 100 participants. Albums created in iOS 26 or earlier don't use your storage, but they are capped at 5,000 photos and videos, and photos are reduced to 2,048 pixels on the long edge. Older albums can also be published as a <a href='https://support.apple.com/en-us/108314' target='_blank' rel='noopener'>public website</a> anyone can open in a browser.",
      },
      {
        type: "p",
        html: "What a shared album doesn't do is organize. It is a grid in date or upload order. Fine for a weekend; for three thousand photos it becomes a long scroll that most people abandon after the first screen.",
      },
      {
        type: "h2",
        text: "When It's a Client Shoot: Use a Client Gallery",
        id: "client-shoot",
      },
      {
        type: "p",
        html: "Delivering a session is a different job, and it deserves a tool built for it. Client gallery services such as <a href='https://pixieset.com/client-gallery/' target='_blank' rel='noopener'>Pixieset</a> let clients mark favorites, leave notes on individual images, download the whole gallery or single photos, and buy prints from a store attached to the gallery. Galleries can be protected with passwords, download PINs and watermarks. As of December 2026, <a href='https://pixieset.com/pricing/' target='_blank' rel='noopener'>Pixieset's free plan</a> includes 3 GB of photo storage, and its Basic plan costs $8 a month billed annually, or $10 month to month.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Who should just use a client gallery",
        html: "If someone paid you for a shoot and needs to pick, approve and download, use Pixieset or a service like it. Nothing in the rest of this article replaces proofing, download control or print sales. A shared map, in particular, is not a client gallery: it has no favorites, no proofing and no download button.",
      },
      {
        type: "h2",
        text: "When You Want People to Browse a Body of Work",
        id: "browse-a-body-of-work",
      },
      {
        type: "p",
        html: "This is the case the search “share my entire photo library” usually hides. The visitor doesn't want files; they want to look. Three approaches work, with different costs.",
      },
      {
        type: "h3",
        text: "Flickr albums",
        id: "flickr",
      },
      {
        type: "p",
        html: "Flickr remains one of the most photographer-friendly places to publish a large archive in public, with albums, groups and a community that actually looks at photographs. According to the <a href='https://www.flickr.com/flickr-pro' target='_blank' rel='noopener'>Flickr Pro</a> page, free accounts are limited to 1,000 uploads, only 50 of which can be private; Pro removes the cap, with unlimited storage and uploads. The organizing is yours: albums are only as clear as the hours you put into building them, and inside each one the visitor scrolls in the order you set.",
      },
      {
        type: "p",
        html: "<strong>Who should just use Flickr:</strong> photographers who want a public home for their archive inside a photography community, with comments, groups and discovery by strangers. A shared map doesn't have comments or followers, and isn't trying to be a social network. If a community is what you're after, we compare Flickr with Glass, 500px, Pixelfed and others in <a href='/blog/instagram-alternatives-for-photographers/'>Instagram alternatives for photographers</a>.",
      },
      {
        type: "h3",
        text: "An archive website",
        id: "archive-site",
      },
      {
        type: "p",
        html: "Many serious photographers end up building an archive section on their own site: galleries by year, by project, by place. It gives you full control over design and sequencing, and it lives at your own address. The cost is labor. Sorting several thousand photos into galleries that make sense to a stranger is a long project, and every new year of work means more of it. If you already maintain one, keep it.",
      },
      {
        type: "h3",
        text: "A shared map",
        id: "shared-map",
      },
      {
        type: "p",
        html: "The third option skips manual sorting altogether. Photoreka analyzes every photo and places it on a 2D map next to the ones it resembles, so dense regions show what you keep coming back to and the paths between them show your style. You can <a href='/interactive_photo_gallery/'>publish that map</a> as a public link, or <a href='/blog/embed-interactive-photo-gallery-website/'>embed it on your website</a> with a standard iframe. (How the map itself is built is explained on the <a href='/ai_photo_organizer/'>AI photo organizer</a> page.)",
      },
      {
        type: "image",
        alt: "Close-up of a shared photo map with guides labeling each dense area of photos",
        caption:
          "No folders to build: each dense area gathers one kind of photo and carries a guide, so a visitor finds their way through thousands of images.",
        src: "/atlas/2d_detail.webp",
      },
      {
        type: "p",
        html: "What visitors can do, with no account and on a phone as well as a computer:",
      },
      {
        type: "list",
        items: [
          "Pan and zoom through up to 50,000 photos at once.",
          "Switch between five readings (General, Narrative, Contextual, Chromatic and Technical) and watch the map rearrange. Nothing is added or dropped; only the neighbors change.",
          "Follow the guides and the patterns Photoreka found in your catalog, which light up the photos they gather.",
          "Click any photo to see it larger.",
        ],
      },
      {
        type: "p",
        html: "What they can't do: search, filter, or see your EXIF metadata, locations, scores or private collections. No GPS is needed, either; the map is about what the photos show, not where they were taken, so scanned film and old DSLR work without coordinates take part like everything else. We explain why that matters for an old archive in <a href='/blog/map-of-what-not-where/'>Not a Map of Where</a>.",
      },
      {
        type: "p",
        html: "The limits, plainly. A shared map is a snapshot: photos you add later don't appear until you press <strong>Update with current map</strong>, and the link and embeds stay the same when you do. <strong>Stop sharing</strong> takes it offline at any time; if you publish again later, it may get a different link. There is one shared map per account. Published photos are public and shown large, so anyone with the link can see them, and anything shown on a web page can be saved by a determined visitor. Publish what you're happy to show.",
      },
      {
        type: "p",
        html: "The map also sits on your public page next to any portfolio you publish with the <a href='/photography_portfolio_builder/'>portfolio builder</a>. That pairing is the point: the portfolio is your 15 to 30 strongest photos in a fixed order; the map is everything around them.",
      },
      {
        type: "h2",
        text: "Before You Share an Archive: What to Include and What to Leave Out",
        id: "before-you-share",
      },
      {
        type: "p",
        html: "Whichever route you choose, “entire archive” should never mean every file on the disk. An archive worth showing has already been through a first cut. Before you publish anything, go through this list:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "<strong>Cut the failures and the near-duplicates.</strong> Missed focus, test frames and twelve versions of the same burst add bulk and nothing else. Keep the frame you'd defend. Our guide on <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos</a> covers how to do this at scale, and <a href='/blog/culling-is-not-editing/'>culling is not editing</a> explains why the first cut and the edit are separate steps.",
          "<strong>Think about the people in the frame.</strong> Strangers in private moments, other people's children, friends who never agreed to be in a public gallery. A family album and a public link are different audiences.",
          "<strong>Check your contracts.</strong> Client work under an exclusivity clause or an NDA doesn't belong in a public archive, however good it is.",
          "<strong>Strip location from files you send.</strong> A file shared with GPS in its EXIF can reveal where you live or where a sensitive spot is. A shared map doesn't show locations, but downloads and transfers carry whatever metadata the file has. Our <a href='/blog/how-to-add-gps-location-to-photos/'>geotagging guide</a> explains how to remove it on export.",
          "<strong>Remove what isn't photography.</strong> Screenshots, scans of documents, receipts and photos of whiteboards end up in every library. They have no place in a body of work.",
          "<strong>Decide the size you're comfortable with.</strong> If people will download, choose the export size on purpose. If they'll only browse, remember that what's shown large on a public page can be saved.",
        ],
      },
      {
        type: "p",
        html: "For a shared map, make these decisions upstream: it publishes the photos you see on your map in Photoreka. If a photo shouldn't be public, take it out of your catalog before you publish, or before you update.",
      },
      {
        type: "h2",
        text: "A Quick Decision Guide",
        id: "decision-guide",
      },
      {
        type: "list",
        items: [
          "A few hundred finished files someone will keep: a transfer service.",
          "A trip or an event, with others adding their own photos: a shared album.",
          "A paid session to proof and deliver: a client gallery such as Pixieset.",
          "A public archive inside a photography community: Flickr.",
          "Full control over design and order, and time to curate: your own archive website.",
          "Thousands of photos someone should explore in a minute, no account, no sorting by hand: a <a href='/interactive_photo_gallery/'>shared map</a>.",
        ],
      },
      {
        type: "h2",
        text: "Try It on a Real Archive",
        id: "try-it",
      },
      {
        type: "p",
        html: "The quickest way to judge whether a map suits your work is to explore one. The <a href='/interactive_photo_gallery/'>interactive photo gallery</a> page has a live map published from Photoreka's demo catalog, exactly as a visitor would see it, with no account needed. Switch to Chromatic and watch the palette sort itself, zoom into a dense area and read its guide, then click a photo. If it fits, sharing your own map is included with every Photoreka account at no extra cost: you only pay for analyzing your photos, and new accounts get 100 photos free.",
      },
      {
        type: "cta",
        eyebrow: "Share the whole archive",
        title: "Explore a live shared map",
        text: "Thousands of photos, five ways to read them and no account to view. See a real one, then publish your own.",
        buttonLabel: "See the interactive photo gallery",
        action: "link",
        href: "/interactive_photo_gallery/",
      },
    ],
  },
  {
    slug: "instagram-alternatives-for-photographers",
    title:
      "Instagram Alternatives for Photographers Who Want to Show a Body of Work (2026)",
    seoTitle: "Instagram Alternatives for Photographers (2026)",
    excerpt:
      "A feed shows one photo at a time and buries last month's work. Flickr, Glass, Behance, 500px, Pixelfed, Cara, a website of your own and a shared Photoreka map each solve a different part of that problem. What each is good at, what it costs as of December 2026, and who should just use which.",
    description:
      "Flickr, Glass, Behance, 500px, Pixelfed, Cara, a website or a shared photo map: where to show a body of work in 2026, with prices and honest limits.",
    keywords:
      "instagram alternative for photographers, instagram alternatives for photographers, where to share photography, best photo sharing sites for photographers, where to post photography online, flickr vs glass, glass photo app price, 500px pricing, behance for photographers, pixelfed for photographers, cara app photography, show photography body of work online",
    category: "Comparisons",
    tags: [
      "Comparisons",
      "Instagram Alternatives",
      "Photo Sharing",
      "Interactive Photo Gallery",
      "2D Atlas",
    ],
    coverImage: "/home/hero_atlas_17.jpg",
    publishedAt: "2026-12-03",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Instagram was never built to show a body of work. The feed shows one photo at a time, in an order the app chooses, and last month's post is already hard to find. If your frame isn't the shape the grid wants, you crop it or <a href='/blog/white-border-instagram-photos/'>pad it with a white border</a>. For a photographer with years of work behind them, that is a poor shop window.",
      },
      {
        type: "p",
        html: "So the question keeps coming back: <strong>where else should I share my photography?</strong> The honest answer depends on what you want from the place: an audience, a community that talks about photographs, a showcase for clients, or a way to show everything you've made. Below are eight options and what each does well, with prices checked on each service's own pages or App Store listing in early December 2026. One disclosure: we make Photoreka, whose shared map is the last option on the list. It is not a social network, and we say exactly where it fits.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "For community and feedback, <strong>Flickr</strong> (groups and albums, free up to 1,000 uploads) and <strong>Glass</strong> (no ads, chronological feed, $39.99 a year) are the strongest photography-first choices. <strong>Behance</strong> is the showcase if art directors and agencies look for you there. <strong>500px</strong> adds licensing, <strong>Pixelfed</strong> is the open, ad-free fediverse option, and <strong>Cara</strong> suits photographers who want a community that keeps AI-generated images out. A <strong>website of your own</strong> is still the one place you fully control. A <strong>shared Photoreka map</strong> does something different: it publishes your whole archive, up to 50,000 photos, as one page you can explore or embed. It has no followers, feed or comments, so pair it with one of the communities above.",
      },
      {
        type: "h2",
        text: "What a Body of Work Needs From a Platform",
        id: "what-a-body-of-work-needs",
      },
      {
        type: "p",
        html: "For a photographer who wants to show a body of work, four questions matter more than feature lists:",
      },
      {
        type: "list",
        items: [
          "Does it show the photo as you made it? Forced crops, heavy compression and a fixed aspect ratio change a frame.",
          "Can people see more than the latest post? Albums, series, projects or the whole archive.",
          "Who sees it? A built-in audience that might discover you, or only the people you send the link to.",
          "What does it cost, and what happens to your work if you stop paying?",
        ],
      },
      {
        type: "h2",
        text: "Eight Places to Show Your Photography",
        id: "eight-places",
      },
      {
        type: "h3",
        text: "Flickr",
        id: "flickr",
      },
      {
        type: "p",
        html: "Flickr is one of the longest-running photography communities, and its strengths are the ones a feed lacks: albums, groups built around subjects and gear, and a long memory. Free accounts are limited to 1,000 uploads, only 50 of which can be private, according to <a href='https://www.flickr.com/flickr-pro' target='_blank' rel='noopener'>Flickr's Pro page</a>. Pro removes those caps and adds ad-free browsing, advanced stats and display options up to 6K. Flickr's upgrade page offers monthly, annual and two-year plans. Third-party listings disagree on the amount, so check the price there before you buy.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> community through groups, and a long-term home for albums. <strong>Less good at:</strong> a modern presentation, and anything past 1,000 uploads without paying.",
      },
      {
        type: "h3",
        text: "Glass",
        id: "glass",
      },
      {
        type: "p",
        html: "Glass is a photography community designed as the opposite of a ranked feed. Your <a href='https://glass.photo/help/your-feed' target='_blank' rel='noopener'>home feed</a> shows only the people you follow, strictly chronological, and Glass doesn't rank work by popularity. Memberships fund it, which is how it stays free of advertising, behavioral profiling and sponsored posts. As of December 2026, <a href='https://glass.photo/help/membership-and-billing' target='_blank' rel='noopener'>Standard costs $6.99 a month or $39.99 a year</a>, and Patron costs $129.99 a year. A free Viewer account can browse and follow up to three members, but posting and Series require a paid plan. Glass runs on iPhone, iPad, Android, Windows and the web.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> calm, attentive viewing by other photographers. <strong>Less good at:</strong> reach beyond that audience, and showing hundreds of photos at once. It is still a stream of posts, which you can group into Series.",
      },
      {
        type: "h3",
        text: "Behance",
        id: "behance",
      },
      {
        type: "p",
        html: "Behance is Adobe's portfolio network. It is organized around projects rather than single posts, which suits a series or a commissioned job laid out as a case study. An account is free. <a href='https://help.behance.net/hc/en-us/articles/23707936129947-Behance-Pro-FAQ' target='_blank' rel='noopener'>Behance Pro</a> starts at $9.99 a month with an annual commitment, and the price varies by country. It removes Behance's platform fees on freelance projects, asset sales and subscriptions, and adds a monthly credit to boost a project. Behance says Pro doesn't change how projects rank in search or feeds.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> being found by the art directors and agencies who already browse it. <strong>Less good at:</strong> a photography-only conversation. Photographers share the space with every other creative field.",
      },
      {
        type: "h3",
        text: "500px",
        id: "500px",
      },
      {
        type: "p",
        html: "500px combines a photo community with licensing: its <a href='https://apps.apple.com/app/id471965292' target='_blank' rel='noopener'>App Store listing</a> describes high-resolution display and licensing through Getty Images. The free Basic account allows <a href='https://support.500px.com/hc/en-us/articles/217175518-What-is-the-upload-limit-for-Basic-accounts' target='_blank' rel='noopener'>60 uploads a month</a>, up to 30 at a time, and a photo you delete still counts toward the limit. In the App Store, as of December 2026, Plus costs $3.99 a month or $39.99 a year and Pro costs $7.99 a month or $79.99 a year. First-time subscribers get a 30-day free trial.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> polished presentation and a route to licensing. <strong>Less good at:</strong> showing a large archive on the free tier.",
      },
      {
        type: "h3",
        text: "Pixelfed",
        id: "pixelfed",
      },
      {
        type: "p",
        html: "Pixelfed is open-source photo sharing for the fediverse, the network of independent servers that Mastodon also belongs to. The <a href='https://github.com/pixelfed/pixelfed' target='_blank' rel='noopener'>project</a> describes it as photo sharing where your work finds its audience “without algorithmic barriers”, and the software is licensed under the AGPL. You join a server (an instance) run by someone else, or host your own, so the rules, the cost and the long-term future of your account depend on the server you choose.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> no ranking, and no single company in charge. <strong>Less good at:</strong> audience. It is smaller and more scattered than on the big platforms, and choosing a server takes some reading.",
      },
      {
        type: "h3",
        text: "Cara",
        id: "cara",
      },
      {
        type: "p",
        html: "Cara is still running in December 2026, and it's worth being precise about what it is: “a social networking and portfolio platform for artists, by artists”, in the words of its <a href='https://apps.apple.com/app/id6450934458' target='_blank' rel='noopener'>App Store listing</a>. It was built for visual artists in general rather than photographers in particular. It uses an AI image detector to screen AI-generated images out of portfolios and runs a job board with listings from AAA and award-winning studios. Joining is free; the App Store lists optional supporter purchases from $5 to $50.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> a feed and a portfolio in one, in a community that keeps AI imagery out. <strong>Less good at:</strong> photography-specific conversation. Photographers are guests in a space built for artists of every kind.",
      },
      {
        type: "h3",
        text: "A Portfolio Website of Your Own",
        id: "portfolio-website",
      },
      {
        type: "p",
        html: "Your own website is the one place no ranking or policy change can take from you. As one reference point, Squarespace's Basic plan was <a href='https://www.squarespace.com/pricing' target='_blank' rel='noopener'>€12 a month billed annually, or €17 month to month</a>, when we checked its pricing page in euros, with a 14-day free trial. If you plan to embed anything from another service, check the plan first: on Squarespace, iframes need Core or above, and our guide to <a href='/blog/embed-interactive-photo-gallery-website/'>embedding an interactive gallery</a> lists the requirement on each builder. The subscription is rarely the real cost. The edit is: a portfolio works when it shows 15 to 30 strong photos in a deliberate order. Photoreka's <a href='/photography_portfolio_builder/'>portfolio builder</a> helps with the selection and the sequence, and our guides on <a href='/blog/how-to-pick-your-best-photos/'>picking your best photos</a> and <a href='/blog/how-to-sequence-photos/'>sequencing</a> cover the rest.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> control, your own domain, a tight edit. <strong>Less good at:</strong> audience. Nobody arrives unless you send them.",
      },
      {
        type: "h3",
        text: "A Shared Photoreka Map",
        id: "photoreka-shared-map",
      },
      {
        type: "p",
        html: "This one is not a social network and doesn't try to be. Photoreka is an AI photo curation app, and one of the things it does is lay out your catalog as a 2D map where every photo sits next to the ones it resembles (we explain why in <a href='/blog/catalog-3d-universe-not-a-grid/'>Your Catalog Is a Universe, Not a Grid</a>). You can now publish that map as an <a href='/interactive_photo_gallery/'>interactive photo gallery</a>: a public page at an address like app.photoreka.com/yourname/photo-map, and an embed code, a standard iframe, for your own site.",
      },
      {
        type: "p",
        html: "Where a feed hands visitors one photo at a time, the map hands them the whole body of work at once. They need no account and can explore on a phone, switch between five readings of the same photos (General, Narrative, Contextual, Chromatic and Technical) and open any photo larger. It holds up to 50,000 photos, the ones on your own map when you publish, and it changes only when you press Update with current map: there's no posting schedule to keep up. Your EXIF metadata, locations, scores and private collections stay in your account.",
      },
      {
        type: "p",
        html: "Sharing is included with every Photoreka account at no extra cost, one map per account. You pay only for analyzing photos, as for everything else in Photoreka: there's no subscription, 500 photos cost €9.90, and new accounts get 100 photos free.",
      },
      {
        type: "p",
        html: "<strong>Good at:</strong> showing the range of an entire archive in a minute, on its own page or inside your website. <strong>Less good at:</strong> everything a community does. There are no followers, no feed, no likes and no comments, so nobody discovers your map unless you share the link.",
      },
      {
        type: "image",
        alt: "Close-up of a shared photo map with guides labeling each area of a photographer's archive",
        caption:
          "A shared map: every photo next to the ones it resembles, with guides naming each region.",
        src: "/atlas/2d_detail.webp",
      },
      {
        type: "h2",
        text: "Who Should Just Use What",
        id: "who-should-just-use-what",
      },
      {
        type: "p",
        html: "No single option covers everything, and several of these don't need anything added. Most photographers end up with two places: one with people in it, and one they control.",
      },
      {
        type: "list",
        items: [
          "Just use Flickr if you want groups, discussion and a long-lived home for albums, and 1,000 uploads or a Pro plan covers what you want to show.",
          "Just use Glass if what you miss is attention: a chronological feed of photographers you chose, for $39.99 a year.",
          "Just use Behance if the people who hire you already browse it and your work reads best as projects.",
          "Just use 500px if licensing your photos is part of the plan.",
          "Just use Pixelfed if independence from any single company matters more to you than reach.",
          "Just use Cara if you share your work with other visual artists and want a community that screens out AI-generated images.",
          "Just build a website if what you need is one address for clients, with a tight edit and your own domain.",
          "Add a Photoreka map if none of these shows the whole of your work, and you want one link, or one embedded gallery, that does.",
        ],
      },
      {
        type: "h2",
        text: "What the Shared Map Won't Do",
        id: "what-the-map-wont-do",
      },
      {
        type: "p",
        html: "Since we make it, the limits deserve their own section. A shared map is not a client gallery: there is no proofing, no favorites and no download button, so to deliver a shoot, use a client gallery service (we cover when that's the right tool in <a href='/blog/how-to-share-your-entire-photo-archive/'>how to share your entire photo archive</a>). Published photos are public and shown large. Anyone with the link can see them, and a determined visitor can save anything shown on a web page, so publish only what you're happy to show. Stop sharing takes the map offline at any time, embeds included; publish again later and it may get a different link. And it complements a community rather than replacing one: the map shows what your work is, but it won't bring people to it.",
      },
      {
        type: "h2",
        text: "A Setup That Works",
        id: "a-setup-that-works",
      },
      {
        type: "p",
        html: "A combination that covers most needs has three parts. Post selected work where photographers gather, on Glass, Flickr or Pixelfed, for feedback and discovery. Keep a portfolio of 15 to 30 photos on your site for clients. Then put the map beside it for the editor, mentor or friend who asks what else you shoot. On Photoreka, published portfolios and the map already sit together on your public page.",
      },
      {
        type: "p",
        html: "Before you decide, open the live map on the <a href='/interactive_photo_gallery/'>interactive photo gallery page</a>. It's published from Photoreka's demo catalog and needs no account. Switch to the Narrative reading, which gathers photos by what's happening in them, zoom into one area and click a photo, then ask yourself whether your own archive would say more this way than a grid of nine squares does.",
      },
      {
        type: "cta",
        eyebrow: "No account needed",
        title: "Explore a live shared map",
        text: "A real map published from Photoreka's demo catalog: switch between five readings, follow the guides and open any photo.",
        buttonLabel: "Explore the live map",
        action: "link",
        href: "/interactive_photo_gallery/",
      },
    ],
  },
  {
    slug: "photo-map-by-visual-similarity",
    title: "Photo Maps by Visual Similarity: Kiano, PhotoMapAI and Photoreka",
    seoTitle: "Visual Similarity Photo Maps: Kiano, PhotoMapAI, Photoreka",
    excerpt:
      "A few tools lay out a whole photo library on one plane, each picture next to the ones it resembles. How those maps are made, in plain words, and how Kiano, PhotoMapAI and Photoreka compare on platform, privacy, sharing, size and price.",
    description:
      "How photo maps that group pictures by visual similarity are made, and how Kiano, PhotoMapAI and Photoreka compare on platform, privacy, sharing and price.",
    keywords:
      "visual similarity photo map, group photos by similarity, organize photos by similarity, sort photos by visual similarity, semantic photo map, photo similarity map, kiano app, kiano photos mac, photomapai, photomap ai, umap photos, clip photo clustering, photo clustering software, interactive photo map, share photo map",
    category: "Comparisons",
    tags: [
      "Comparisons",
      "Kiano",
      "PhotoMapAI",
      "2D Atlas",
      "Interactive Photo Gallery",
    ],
    coverImage: "/home/hero_atlas_6.jpg",
    publishedAt: "2026-12-03",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Most photo tools sort by date or by folder. A small family of tools does something else: it lays out every photo on a single plane so that pictures that look alike sit together. Beaches drift toward beaches, night streets toward night streets. This article compares three that are built for photo libraries: <strong>Kiano</strong>, a free app for Mac and iPhone from a university research group; <strong>PhotoMapAI</strong>, an open-source program you run on your own computer; and <strong>Photoreka</strong>, ours, which runs in the browser and lets you publish the map as a link.",
      },
      {
        type: "p",
        html: "One of the three is ours, so we've stuck to what each project says on its own pages, checked in December 2026.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "<strong>Kiano</strong> is the simplest way in: free, on-device, for the photos in your Apple Photos library on a Mac, iPhone or iPad. <strong>PhotoMapAI</strong> is free and open source, runs locally on Windows, macOS or Linux, works on any folder, and can be put online if you're willing to run and secure a web server. <strong>Photoreka</strong> analyzes photos in the cloud, maps up to 50,000 of them in five different readings, and publishes the map as a link or an embed that visitors open without an account. A map just for you: Kiano or PhotoMapAI. A map other people can open: Photoreka.",
      },
      {
        type: "h2",
        text: "How a Similarity Map Is Made",
        id: "how-a-similarity-map-is-made",
      },
      {
        type: "p",
        html: "Every one of these tools does two things. First, a vision model looks at each photo and records what it sees as a long list of numbers, called an <strong>embedding</strong>. It isn't a caption. It's closer to a fingerprint of the image, with subject, composition, light and palette folded into hundreds of values. Two photos with similar fingerprints are, as far as the model can tell, similar photos.",
      },
      {
        type: "p",
        html: "Second, those fingerprints have far too many dimensions to look at, so a <strong>projection</strong> flattens them onto a plane while trying to keep neighbors together. The most common method today is UMAP; older projects often used t-SNE. Some tools go one step further and snap the result to a tidy grid. Each choice produces a different-looking map:",
      },
      {
        type: "list",
        items: [
          "<strong>A scatter</strong> (UMAP or t-SNE) keeps the empty space. Dense islands show what you photograph most, and the dark gaps between them are real: kinds of pictures you rarely take. PhotoMapAI and Photoreka work this way (Photoreka can also align the photos to a loose grid, but keeps the gaps).",
          "<strong>A sorted grid</strong> packs the photos into rows and columns, so the library reads as one continuous mosaic that blends from one kind of image into the next. Kiano works this way, using a sorting algorithm its authors published, FLAS (Fast Linear Assignment Sorting).",
        ],
      },
      {
        type: "p",
        html: "Two caveats apply to all of them. The axes mean nothing; only distance counts. And flattening always loses something, so two photos far apart may still share something the map couldn't show. Read a similarity map as a strong hint about the shape of your work, not as a measurement.",
      },
      {
        type: "p",
        html: "One more distinction: in most apps, 'photo map' means GPS pins on a world map. Similarity maps ignore location, so photos without coordinates are mapped like any other; we argue why that matters for an old archive in <a href='/blog/map-of-what-not-where/'>Not a Map of Where</a>. For the geographic kind, see our guide to <a href='/blog/how-to-add-gps-location-to-photos/'>adding GPS to photos already taken</a>.",
      },
      {
        type: "image",
        alt: "A photo catalog laid out as a 2D map, with bright clusters of similar photos separated by dark empty space",
        caption:
          "A scatter-style similarity map in Photoreka: dense islands where the work concentrates, dark space where it doesn't.",
        src: "/atlas/2d_detail.webp",
      },
      {
        type: "h2",
        text: "Where the Idea Comes From",
        id: "where-the-idea-comes-from",
      },
      {
        type: "p",
        html: "Maps of images arranged by resemblance are also a familiar form in data art and research. Moritz Stefaner's <a href='https://truth-and-beauty.net/projects/multiplicity' target='_blank' rel='noopener'>Multiplicity</a> (2018) laid out 25,000 social media photos of Paris with neural-network features and t-SNE for an exhibition at Fondation EDF. In the data world, <a href='https://docs.nomic.ai/atlas/capabilities/image-datasets' target='_blank' rel='noopener'>Nomic Atlas</a> builds the same kind of map for image datasets uploaded through its Python SDK: a tool for developers and data teams, not for a photographer with a Lightroom catalog. The three tools below are built for photo libraries.",
      },
      {
        type: "h2",
        text: "Kiano: Private, Free, for Apple Photos",
        id: "kiano",
      },
      {
        type: "p",
        html: "<a href='https://visual-computing.com/project/kiano/' target='_blank' rel='noopener'>Kiano</a> comes from the Visual Computing Group at HTW Berlin, a German university, and is credited to Klaus Jung and Kai Uwe Barthel. It shows your whole Apple Photos library as one visually sorted image map that you zoom and pan, plus similarity search, slideshows, favorites and albums, working on the same library Photos uses, local or in iCloud.",
      },
      {
        type: "p",
        html: "Privacy is its strong point: the project page says analysis runs on your device and no images or derived information are sent to a server. On the <a href='https://apps.apple.com/us/app/kiano-all-photos-at-once/id1413833786' target='_blank' rel='noopener'>App Store</a> it's free with no in-app purchases listed, and it runs on iPhone and iPad (iOS 13 or later), on the Mac (macOS 10.15 or later) and, according to the listing, on Apple Vision Pro.",
      },
      {
        type: "p",
        html: "The limits follow from the same choices. Kiano reads the Apple Photos library, not arbitrary folders (the group points to its sister app, PicArrange, for those), and there's no Windows or Android version. Neither its project page nor its App Store listing describes a way to publish the map for others. As of December 2026 the latest App Store version is 2.2.1, from August 2023.",
      },
      {
        type: "h2",
        text: "PhotoMapAI: Open Source, on Your Own Machine",
        id: "photomapai",
      },
      {
        type: "p",
        html: "<a href='https://lstein.github.io/PhotoMapAI/' target='_blank' rel='noopener'>PhotoMapAI</a> is an open-source project under the MIT license, maintained by GitHub user lstein. It installs on macOS, Windows or Linux (or through pip, uv or Docker), runs as a small web server you open in your browser, and indexes any folders you add as albums. In the project's words: 'All images are local to your computer; nothing goes out to the internet.'",
      },
      {
        type: "p",
        html: "Its <a href='https://lstein.github.io/PhotoMapAI/user-guide/semantic-map' target='_blank' rel='noopener'>semantic map</a> is a textbook version of the method above: CLIP embeddings projected with UMAP, then grouped into colored clusters with DBSCAN, a density-based clustering algorithm, with a Cluster Strength setting to make clusters larger or smaller. Click a dot to open the photo, or a cluster to list its photos; text and image search and slideshows sit around the map. The project is active: <a href='https://github.com/lstein/PhotoMapAI/releases/tag/v1.3.2' target='_blank' rel='noopener'>version 1.3.2</a> came out on October 22, 2026.",
      },
      {
        type: "p",
        html: "It asks the most of your computer. The docs estimate about two hours to index roughly 50,000 images with an NVIDIA GPU and 'overnight' on a CPU alone, with Apple Silicon Macs somewhere in between. They state no hard limit on library size; the default clustering setting is tuned for 'a few tens of thousands of photographs'.",
      },
      {
        type: "p",
        html: "Sharing is possible, with some work. By default the server only accepts connections from your own machine. The <a href='https://lstein.github.io/PhotoMapAI/user-guide/configuration' target='_blank' rel='noopener'>configuration guide</a> explains how to listen on the network, add HTTPS with a certificate or a reverse proxy (which is also where you would add password protection), and lock the app to one or more albums so visitors can't manage albums or touch files. The project keeps a <a href='https://photomap.4crabs.org' target='_blank' rel='noopener'>public demo</a> online, so it works, but you'll be running and securing a web server to do it. Or save the map as a PNG snapshot.",
      },
      {
        type: "h2",
        text: "Photoreka: Five Readings and a Map You Can Publish",
        id: "photoreka",
      },
      {
        type: "p",
        html: "Photoreka is a web app for curating a body of work of up to 50,000 photos, from local folders, Google Photos, Google Drive, Dropbox or Lightroom Classic. Analysis runs in the cloud on reduced copies; your originals stay where they are. The 2D map, the Atlas, is one view of that analysis (more in <a href='/blog/catalog-3d-universe-not-a-grid/'>Your Catalog Is a Universe, Not a Grid</a> and on the <a href='/ai_photo_organizer/'>AI photo organizer</a> page).",
      },
      {
        type: "p",
        html: "Two things set it apart. First, the same photos can be read five ways. Photoreka builds a separate layout for each reading, and when you switch, the whole map rearranges:",
      },
      {
        type: "list",
        items: [
          "<strong>General</strong>: the overall look, with subject, composition and style together.",
          "<strong>Narrative</strong>: what's happening inside the frame.",
          "<strong>Contextual</strong>: the scene and its setting.",
          "<strong>Chromatic</strong>: the palette of each photo.",
          "<strong>Technical</strong>: light, depth of field, framing and technique.",
        ],
      },
      {
        type: "p",
        html: "Guides label each dense area with its most characteristic tag or a sample photo. Second, the map is made to be shared. From the Atlas you press Share, choose the username your public page lives under (the first time only), and get a link plus an embed code, a standard iframe (our <a href='/blog/embed-interactive-photo-gallery-website/'>embed guide</a> walks through Squarespace, WordPress, Wix and Webflow). Visitors open it with no account, on a computer or a phone, and get the same five readings and guides you see, but not search, filters, EXIF metadata, locations, scores or private collections. The <a href='/interactive_photo_gallery/'>interactive photo gallery</a> page has the details and a live map from our demo catalog.",
      },
      {
        type: "p",
        html: "A published map is a snapshot: the photos, their positions in each reading and your view settings at the moment you publish. New photos don't appear until you press Update with current map; the link and embeds stay the same. Stop sharing takes it offline. Each account has one shared map, holding the same photos you see on your own map when you publish, up to 50,000, at no extra cost.",
      },
      {
        type: "h2",
        text: "Side by Side",
        id: "side-by-side",
      },
      {
        type: "p",
        html: "Platform, where analysis runs, sharing, size and price (as of December 2026):",
      },
      {
        type: "list",
        items: [
          "<strong>Kiano:</strong> iPhone, iPad, Mac and Apple Vision Pro, reading the Apple Photos library. Fully on-device. No way to publish the map is described. No library limit stated. Free.",
          "<strong>PhotoMapAI:</strong> Windows, macOS and Linux (or Docker), reading any folders you add. Fully local, with speed set by your GPU. Shareable if you run and secure your own server, or as a PNG snapshot. No hard limit; defaults tuned for a few tens of thousands of photos. Free and open source (MIT).",
          "<strong>Photoreka:</strong> any modern browser, with photos from local folders, Google Photos, Google Drive, Dropbox or Lightroom Classic. Cloud analysis from reduced copies. A public link and an iframe embed, no account needed to view. Up to 50,000 photos. You pay once per batch analyzed, from €9.90 for 500, with 100 photos free for new accounts; sharing is included.",
        ],
      },
      {
        type: "h2",
        text: "Who Should Just Use Kiano or PhotoMapAI",
        id: "who-should-just-use",
      },
      {
        type: "h3",
        text: "Who should just use Kiano",
        id: "who-should-just-use-kiano",
      },
      {
        type: "p",
        html: "If your photos live in Apple Photos, you want to see them by resemblance for yourself, and you'd rather nothing leave your device, install Kiano. It's free, has nothing to configure, and works on your phone. You won't get multiple readings or a published map, and for private browsing you may not need them.",
      },
      {
        type: "h3",
        text: "Who should just use PhotoMapAI",
        id: "who-should-just-use-photomapai",
      },
      {
        type: "p",
        html: "If you're comfortable installing software, have a decent GPU or some patience, keep your photos in folders, and care more about keeping everything local and open source than about convenience, use PhotoMapAI. It's free, actively developed, and the most transparent of the three about how its map is made.",
      },
      {
        type: "h3",
        text: "When Photoreka makes sense",
        id: "when-photoreka-makes-sense",
      },
      {
        type: "p",
        html: "Choose Photoreka if the point is to show the map to someone else: a client, an editor, a mentor, friends, or the visitors to your website. Or if you want more than one way to read the same archive, along with the curation tools around it, such as artistic scoring, search and the <a href='/photography_portfolio_builder/'>portfolio builder</a>. The trade-offs are cloud analysis and paying for the photos you analyze.",
      },
      {
        type: "h2",
        text: "Limits Worth Knowing",
        id: "limits-worth-knowing",
      },
      {
        type: "list",
        items: [
          "A similarity map shows resemblance, not quality: what you photograph most, not which frames are best.",
          "A Photoreka shared map is not a client gallery: there's no proofing, favorites or download button. To deliver a shoot, a client gallery service is the better tool.",
          "Published photos are public and shown large. Anyone with the link can see them, and a determined visitor can save anything shown on a web page, with any of these tools. Publish what you're happy to show.",
        ],
      },
      {
        type: "h2",
        text: "Something to Try Today",
        id: "something-to-try",
      },
      {
        type: "p",
        html: "The quickest way to understand a similarity map is to explore one. Open the live map on the <a href='/interactive_photo_gallery/'>interactive photo gallery</a> page, switch from General to Chromatic and watch the same photos regroup by palette, then zoom into a dense area and read its guide. It needs no account. On a Mac or iPhone, open your own library in Kiano too: a sorted grid and a scatter show the same idea very differently.",
      },
      {
        type: "cta",
        eyebrow: "Interactive photo gallery",
        title: "Explore a real shared photo map",
        text: "A map published from Photoreka's demo catalog, open in your browser with no account. Switch readings, zoom into a cluster and click any photo.",
        buttonLabel: "Explore the live map",
        action: "link",
        href: "/interactive_photo_gallery/",
      },
    ],
  },
  {
    slug: "map-of-what-not-where",
    title:
      "Not a Map of Where: Why Old Photo Archives Need Maps of Content, Not GPS",
    seoTitle: "Photo Map Without GPS: Map Old Photos by What They Show",
    excerpt:
      "Search for “map my photos” and you get pins on a globe. That works for a phone full of trips, and fails an archive full of film scans and cameras that never knew where they were. On why a photographer's archive needs a map of what the photos show, and how it sits alongside the map of where.",
    description:
      "GPS photo maps skip scans, old cameras and every photo without coordinates. Why an archive needs a map of what photos show, and how both maps work together.",
    keywords:
      "photo map without gps, map my photos, organize old photos without location, visual photo map, photo map by content, organize scanned photos, photos without gps, ai photo map, photos with no location data",
    category: "Curation Philosophy",
    tags: [
      "Interactive Photo Gallery",
      "2D Atlas",
      "Photo Organization",
      "Geotagging",
    ],
    coverImage: "/home/hero_atlas_18.jpg",
    publishedAt: "2026-12-03",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Type “map my photos” into a search engine and almost every answer is the same kind of map: a world map with pins. Apple Photos has one, Google Photos has one, and a whole category of apps exists to put your camera roll on a globe. For a phone full of holidays, that is a lovely thing. For a photographer's archive, it is a map with most of the country missing.",
      },
      {
        type: "p",
        html: "This essay is about the other map: one that places photos by what they show instead of where they were taken. It needs no GPS, it includes every scan and every frame from a camera that never knew where it was, and it answers the question photographers actually ask of their work. It is not a replacement for the first map, and we will be specific about when the pins are the better tool.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "A GPS map answers “where was I?” and can only show photos that carry coordinates, or that a service manages to estimate. Old archives are full of photos that don't: film scans, older cameras, DSLRs without a phone link, inherited collections. A map of content places every photo next to the ones it resembles, so nothing is left out, and it answers a different question: “what do I photograph?” Photoreka builds that map from your photos and lets you <a href='/interactive_photo_gallery/'>share it with a link or an embed</a>. It also keeps a private world map, with AI to fill in missing locations. Use both.",
      },
      {
        type: "h2",
        text: "What a GPS Photo Map Actually Shows",
        id: "what-a-gps-map-shows",
      },
      {
        type: "p",
        html: "Every location-based photo map works on the same principle: a photo goes where its coordinates say. Apple's guide to <a href='https://support.apple.com/guide/photos/pht4c00b8ddc/mac' target='_blank' rel='noopener'>finding photos by location on the Mac</a> puts the condition plainly: Photos can show your pictures on a map if your camera has GPS capability, as iPhone does, or you've added GPS information to them. Open Map in the sidebar and you can zoom in, switch to satellite view or see the photos grouped by place. Third-party apps such as <a href='https://apps.apple.com/us/app/id6744530587' target='_blank' rel='noopener'>MapPic</a> add a timeline to the same idea, with each photo placed by the location saved in it.",
      },
      {
        type: "p",
        html: "Google Photos goes one step further. According to its <a href='https://support.google.com/photos/answer/6153599?hl=en' target='_blank' rel='noopener'>help page on photo locations</a>, a photo may have a location because your camera saved it, and Google Photos also estimates locations from information such as landmarks and the locations of your other photos. That fills some gaps: a frame with a recognizable cathedral can find its city even if the camera never recorded one. You can turn the estimates off, and an estimated location isn't shared when you share the photo.",
      },
      {
        type: "p",
        html: "These maps are good at what they do. For memories organized around travel, pins on a globe are the most natural index there is.",
      },
      {
        type: "h2",
        text: "Who Gets Left Off the Map",
        id: "who-gets-left-off",
      },
      {
        type: "p",
        html: "The trouble starts when you point a location map at an archive rather than a camera roll. A pin needs coordinates, and a large part of any serious photographer's work never had them:",
      },
      {
        type: "list",
        items: [
          "<strong>Film.</strong> Every negative and slide you scanned is a file carrying the date of the scan and no place at all.",
          "<strong>Older and dedicated cameras.</strong> A DSLR or mirrorless body without a GPS unit or a phone link records when a photo was taken, not where.",
          "<strong>Inherited collections.</strong> A parent's prints, a studio's back catalog, a box of contact sheets someone digitized for you.",
          "<strong>Files that lost their location</strong> along the way, after an export with location removed or a trip through software that didn't keep it.",
          "<strong>Frames with nothing to estimate from.</strong> A portrait in a kitchen, a detail of peeling paint, a figure in fog. Landmark-based estimates need a landmark.",
        ],
      },
      {
        type: "p",
        html: "Put an archive like that on a location map and what you see is not your work. It is the subset of your work that happened to be shot on a phone, or near something famous. The film years, often the part a photographer most wants to revisit, are simply absent. The map doesn't warn you; it just shows fewer pins.",
      },
      {
        type: "h2",
        text: "Where Is Rarely the Question",
        id: "where-is-rarely-the-question",
      },
      {
        type: "p",
        html: "There is a deeper mismatch. Even with perfect coordinates on every frame, “where” is seldom what a photographer asks of an archive. The questions that come up while editing a book, preparing a show or trying to understand your own style sound different: <em>which photos do I have of people waiting? Where are all my blue evenings? How much of my street work is really about shadows? What did I photograph before I started photographing people?</em>",
      },
      {
        type: "p",
        html: "A location map can't answer those, because place and content barely line up. Two photos taken from the same corner can have nothing in common: a portrait of a stranger and a study of the sky above her. Two photos taken eight thousand kilometers and fifteen years apart can be, to anyone who looks, the same photograph: the same raking light, the same lone figure, the same patience. On a world map they sit on different continents. In your work they belong on the same wall.",
      },
      {
        type: "quote",
        text: "A map of where tells you where you have been. A map of what tells you what you keep looking at.",
      },
      {
        type: "h2",
        text: "A Map of Content Instead",
        id: "a-map-of-content",
      },
      {
        type: "p",
        html: "A map of content starts from the pixels. Each photo is analyzed and described as an embedding, a set of numbers that captures what it shows and how it looks, and those descriptions are projected onto a plane so that similar photos land close together (the method, and the tools that use it, are in <a href='/blog/photo-map-by-visual-similarity/'>Photo Maps by Visual Similarity</a>). The result is a landscape of your own archive: dense regions where you keep returning to the same kind of image, sparse ones you have barely explored. We wrote about why that view matters, and why a grid can't give it to you, in <a href='/blog/catalog-3d-universe-not-a-grid/'>Your Catalog Is a Universe, Not a Grid</a>. The <a href='/ai_photo_organizer/'>AI photo organizer</a> page explains how Photoreka builds it.",
      },
      {
        type: "p",
        html: "For an old archive, the practical consequence is simple: <strong>every photo gets a place.</strong> A scan from 1987 needs no coordinates to sit next to the photos it resembles, because its position comes from what is in the frame. The film years stop being a blank and start forming regions of their own, or, more interestingly, turn out to belong right next to work you did last spring.",
      },
      {
        type: "image",
        alt: "Close-up of a 2D photo map where photos with similar subjects and light are gathered into areas",
        caption:
          "Part of a 2D Atlas: each area gathers photos that look alike, wherever and whenever they were taken.",
        src: "/atlas/2d_detail.webp",
      },
      {
        type: "h3",
        text: "Five Readings, One of Them Almost About Place",
        id: "five-readings",
      },
      {
        type: "p",
        html: "Photoreka's 2D Atlas can arrange the same photos in five ways, and switching between them rearranges the whole map: <strong>General</strong> (the overall look: subject, composition and style together), <strong>Narrative</strong> (the story inside the frame), <strong>Contextual</strong> (the scene and its setting), <strong>Chromatic</strong> (the palette) and <strong>Technical</strong> (light, depth of field, framing and technique).",
      },
      {
        type: "p",
        html: "Contextual is the reading that comes closest to a sense of place, and the difference is instructive. It groups markets with markets, coastlines with coastlines and interiors with interiors, wherever they were shot. That is often what a photographer means by “place” anyway: not a coordinate, but a kind of world.",
      },
      {
        type: "h2",
        text: "Two Maps, Not a Choice",
        id: "two-maps-not-a-choice",
      },
      {
        type: "p",
        html: "None of this makes GPS maps wrong. They answer a real question, and Photoreka has one too: a private world map inside the app that plots every photo with coordinates. For photos without them, <a href='/ai_geo_inference/'>AI Geo-Inference</a> reads the place from the image itself (architecture, signage, vegetation, the shape of the landscape) and adds it to that map, usually at city or district level. A free forecast tells you how many photos are likely to be placed before you spend any credits, photos it can't place are marked unknown, and any AI-placed pin can be corrected by hand.",
      },
      {
        type: "p",
        html: "If you want the coordinates written into your own files instead, <a href='/ai_geo_recovery/'>Geo Recovery</a> does it in the browser with no account, for €0.012 per photo (VAT included) with a €2.40 minimum per batch. Our guide to <a href='/blog/how-to-add-gps-location-to-photos/'>adding GPS location to photos already taken</a> compares it with matching a GPS track and placing photos on a map by hand.",
      },
      {
        type: "p",
        html: "Be realistic about the limits. Visual geolocation works best on outdoor photos with context; portraits, interiors, studio work and abstracts usually can't be placed. And even a fully recovered world map still answers “where”. So the two maps divide the work: the world map for trips, captions and finding the photos from that town; the map of content for everything a body of work is made of.",
      },
      {
        type: "h3",
        text: "Who Should Just Use a GPS Map",
        id: "who-should-just-use-a-gps-map",
      },
      {
        type: "list",
        items: [
          "If your photos live on a phone and are mostly travel and family, the map in Apple Photos or Google Photos is already there and costs nothing extra.",
          "If you want to relive a trip place by place and day by day, a location map with a timeline is the right shape for it.",
          "If you need coordinates inside your files for a client, a stock agency or a geographic project, you need geotagging, not a map of content.",
        ],
      },
      {
        type: "h2",
        text: "Sharing a Map of What",
        id: "sharing-a-map-of-what",
      },
      {
        type: "p",
        html: "A map of content is also a better thing to show people. A location map of your archive mostly tells a visitor where you have traveled; a map of what you photograph tells them what your work is. That is why Photoreka lets you publish the 2D Atlas as an <a href='/interactive_photo_gallery/'>interactive photo gallery</a>.",
      },
      {
        type: "p",
        html: "You publish it from the 2D Atlas on a computer and get a link, at an address like app.photoreka.com/yourname/photo-map, plus an embed code for your own site (the steps for each website builder are in <a href='/blog/embed-interactive-photo-gallery-website/'>how to embed an interactive photo gallery</a>). Visitors need no account and can explore on a phone: they switch between the five readings, follow the guides, light up the patterns found in your catalog and open any photo larger. A shared map holds the photos on your map when you publish, up to 50,000, and is included with every account at no extra cost: you only pay for analyzing photos, and new accounts get 100 photos free.",
      },
      {
        type: "p",
        html: "The shared map doesn't show location. Visitors can't see your photos' EXIF metadata, GPS locations, scores or private collections, and they can't search or filter. Your world map stays private in the app. The shared map is about what you saw, not where you stood.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "What a shared map is not",
        html: "It is a snapshot: new photos don't appear until you press Update with current map, and Stop sharing takes it offline. There is one shared map per account, and it isn't a client gallery: no proofing, favorites or download button. The photos you publish are public and shown large, so publish what you're happy to show; our guide to <a href='/blog/how-to-share-your-entire-photo-archive/'>sharing a whole photo archive</a> has a checklist of what to leave out first.",
      },
      {
        type: "p",
        html: "A published map also sits on your public page next to any portfolio you made with the <a href='/photography_portfolio_builder/'>portfolio builder</a>: your 15 to 30 best photos in a fixed order there, everything around them on the map.",
      },
      {
        type: "h2",
        text: "Something to Try",
        id: "something-to-try",
      },
      {
        type: "p",
        html: "First, open the live map on the <a href='/interactive_photo_gallery/'>interactive photo gallery page</a>; it was published from Photoreka's demo catalog and needs no account. Switch to Contextual and see how settings gather regardless of where they were shot; then switch to Chromatic and watch the same photos sort themselves by color.",
      },
      {
        type: "p",
        html: "Second, if you have a folder of scans or old camera files that never appear on any map, bring 100 of them into a free account and look at where they land in the Atlas. Note which ones end up beside photos from a completely different decade. That is the part of your archive a world map was never going to show you.",
      },
      {
        type: "cta",
        eyebrow: "Interactive photo gallery",
        title: "Explore a map of what, not where",
        text: "Open a live shared map from Photoreka's demo catalog: no account, no GPS, five ways to read the same photos.",
        buttonLabel: "Explore a live map",
        action: "link",
        href: "/interactive_photo_gallery/",
      },
    ],
  },
  {
    slug: "ask-photos-vs-photoreka-chatlab",
    title: "Ask Photos vs Photoreka ChatLab: Chat With Your Photo Library",
    excerpt:
      "Google's Ask Photos lets you talk to your camera roll in plain language. Photoreka's ChatLab lets you talk to a curated body of work. They share a verb and almost nothing else. An honest comparison of what each one knows about your photos, the questions each can answer, and when to use both.",
    description:
      "Ask Photos vs Photoreka ChatLab: two ways to chat with your photo library. What Google's Gemini-powered search does well, what a photographer's AI assistant adds, and when to use both.",
    keywords:
      "ask photos, google photos ask photos, ask photos vs photoreka, ask photos alternative, chat with your photo library, chat with my photos ai, ai that answers questions about my photos, ai photo assistant, gemini google photos search, chat with photo catalog, photoreka chatlab",
    category: "Comparisons",
    tags: [
      "Comparisons",
      "Ask Photos",
      "Google Photos",
      "ChatLab",
      "AI Photo Assistant",
    ],
    coverImage: "/blog/ask_photos_vs_chatlab.png",
    publishedAt: "2026-11-11",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "“Chat with your photos” used to be a demo at a developer conference. In 2026 it is a button. Google Photos now has <strong>Ask Photos</strong>, a Gemini-powered way to search and question your library in plain language, and a growing crowd of apps let you upload one picture and talk to it. Photographers, meanwhile, have started asking a different question of their archives: not <em>where is that photo</em>, but <em>what is this body of work, and which of it is any good?</em>",
      },
      {
        type: "p",
        html: "That second question is what <a href='/photo_chat/'>ChatLab</a>, Photoreka's AI photo assistant, was built for. So it is worth being precise about how it compares with Ask Photos, because the two share a verb and very little else. This is not a review of which chat is smarter. It is a map of which questions each one can answer.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "Ask Photos is the best way to talk to a camera roll: it finds moments, people and places in your backed-up Google Photos library, chats about a single picture and edits it on request. ChatLab talks to a curated catalog of up to 50,000 photos that have already been scored on eight artistic criteria, and answers editorial questions: which frames are strongest, what you keep repeating, how your style has changed and in what order a set should go. Family archive: Ask Photos. Body of work: ChatLab. Many photographers will end up with both.",
      },
      {
        type: "h2",
        text: "What Ask Photos Is (and Isn't)",
        id: "what-ask-photos-is",
      },
      {
        type: "p",
        html: "Ask Photos is Google's conversational layer on top of Google Photos search, powered by Gemini. Instead of typing “beach”, you describe what you want or ask a question, and it answers using what Google already knows about your library: the people in your face groups, places, dates, and what its models see in the frames. According to Google's own help pages and tips, you can:",
      },
      {
        type: "list",
        items: [
          "Search by describing: “find my photos that feel like spring”, “photos that'd make great phone backgrounds”.",
          "Ask questions about photos and albums and follow up in the same thread: “what did I eat on my trip to Barcelona?”, then narrow the results down.",
          "Tap Ask on a single photo to chat about it, identify what is in it (“what flowers are these?”, “what hiking trail is this?”) or find similar photos.",
          "Edit by describing the change: “can you remove my sunglasses?”.",
          "Give it facts to use later, through a Remember List.",
        ],
      },
      {
        type: "p",
        html: "For complex questions it first shows a page of relevant results and keeps refining them in the background, and you can switch back to classic search at any time. Google is candid that the feature is experimental and can be wrong. There are also practical conditions: it only works on photos that are backed up to Google Photos, it is rolling out to a limited list of countries and languages, it lives in the Google Photos app on Android and iOS, and onboarding asks you to confirm your own face group. A November 2026 teardown by Android Authority found multi-step tasks in testing (search, enhance, create an album and a collage in one request), but Google has not announced them, so treat that as a direction rather than a feature.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Who should just use Ask Photos",
        html: "If your photos live in Google Photos because that is where your phone puts them, and the questions you ask are about life (who, where, when, what was that dish) rather than about photography, Ask Photos is the right tool and it is already in your pocket. Nothing below suggests otherwise.",
      },
      {
        type: "h2",
        text: "The Unit of Work: a Moment vs a Body of Work",
        id: "moment-vs-body-of-work",
      },
      {
        type: "p",
        html: "The real difference is not the model behind the chat. It is what each product thinks a photo library <em>is</em>. For Google Photos the library is a record of your life, and the unit is the moment: a trip, a birthday, a person, a dish. Every feature, from face groups to Memories, exists to retrieve moments, and Ask Photos is the most fluent retriever Google has built. For Photoreka the library is a body of work, and the unit is the photographer: the frames you kept, what they say together, where they are strong and where they repeat themselves. We wrote about why that matters in <a href='/blog/can-ai-review-a-photography-portfolio/'>Can AI review a photography portfolio?</a>: a review judges the set, not twenty frames in a row.",
      },
      {
        type: "p",
        html: "That changes what has to be known about each photo before the conversation starts. Ask Photos knows faces, places, dates and what is in the picture. When a photo enters Photoreka it is scored from 1 to 10 on eight artistic criteria (aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity), embedded so it can be found by meaning rather than by label, and placed in relation to every other photo in the catalog. ChatLab reasons over that layer. It can tell you that a frame sits in your top 5% for composition but your bottom half for originality, because that number exists before you ask.",
      },
      {
        type: "image",
        alt: "Two kinds of question to a photo library: above, a camera-roll question that retrieves one moment, the photo with sunflowers on the tube; below, a body-of-work question that returns six street photographs in a deliberate order, with notes on what recurs, the palette and where to open and close",
        caption: "Same verb, different questions: retrieving a moment vs reading a body of work",
        src: "/blog/ask_photos_vs_chatlab_questions.webp",
      },
      {
        type: "h2",
        text: "How Deep the Analysis Goes",
        id: "how-deep-the-analysis-goes",
      },
      {
        type: "p",
        html: "This is the part that matters most to photographers, so it deserves precision rather than a sales line. Google describes Ask Photos as Gemini understanding “what is happening in each photo”, on top of what Google Photos search already extracts: objects, places, faces and text read from the image. It can pick a “best” photo from a trip or suggest frames for a highlight, but Google publishes no criteria for that choice, shows no score, and does not explain why one frame beat another. User complaints point the same way: the answer is a short curated page of results rather than an account of your work, and a recent teardown describes the current product as “a glorified conversational search bar”. It is very good at the question it was built for, which is retrieval.",
      },
      {
        type: "p",
        html: "Photoreka starts from a different kind of analysis, done on every photo before you ask anything:",
      },
      {
        type: "list",
        items: [
          "Eight artistic scores per photo, from 1 to 10: aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity. They are stored, so any two photos in your catalog can be compared on any criterion, and a ranking always comes with a stated reason.",
          "Judgment relative to you. Each photo is judged against the rest of your catalog, not against the internet, which is why ChatLab can say “this is in your top 5% for composition and your bottom half for originality”.",
          "A semantic index of each image rather than a list of labels, so “the frame where the light went strange” is a valid search and “golden light portraits, but not the ones from the wedding” is a valid filter.",
          "Catalog-level statistics: which subjects, distances, lighting and palettes dominate your work, and how each has moved year by year.",
          "Near-duplicate detection, so a review is not distorted by twelve versions of the same moment.",
          "Sequencing with explicit coherence modes (visual, chromatic, narrative), so “order these for a wall” returns an order with a logic you can argue with.",
        ],
      },
      {
        type: "p",
        html: "The practical difference shows up in the answer. Ask a camera roll for your best photo of Lisbon and you get a nice photo of Lisbon. Ask ChatLab and you get the frame, its score on each criterion, how it compares with the rest of the trip, which near-duplicates it beat and why, and an offer to build the sequence around it. One is a search result. The other is the start of an edit.",
      },
      {
        type: "h2",
        text: "Side by Side",
        id: "side-by-side",
      },
      {
        type: "list",
        items: [
          "Library: Ask Photos works on your backed-up Google Photos library, whatever its size. ChatLab works on a catalog you build in Photoreka from Lightroom Classic, local folders, Google Photos, Google Drive or Dropbox, designed for a body of work of up to 50,000 photos.",
          "What it knows about each photo: Ask Photos uses faces, places, dates and what Gemini sees in the image. ChatLab uses eight artistic scores, semantic embeddings, metadata and, when a question needs it, the image itself.",
          "Places: both know where a photo was taken when the file carries GPS, which phone photos always do. Camera and archive photos usually don't, and there Photoreka goes further: Geo Recovery infers the location from the image itself, lets you check each marker on a map and writes the coordinates back into the EXIF, so “my work from the Atlantic coast” is a valid question even for a 2009 DSLR folder.",
          "Questions it is built for: Ask Photos answers “find”, “what is this” and “edit this”. ChatLab answers “which are my strongest”, “what do I keep repeating”, “how has my work changed since 2022”, “sequence these for a wall”.",
          "The answer: Ask Photos returns a page of results, refined as you talk, plus a text reply. ChatLab returns text plus a ranked, intentionally ordered set of your photos, where the order itself is part of the answer: a quality ranking, a narrative sequence, a before and after.",
          "Editing: Ask Photos edits pixels on request. ChatLab does not touch your files; it selects, orders, compares and explains.",
          "Where it runs: Ask Photos is in the Google Photos app on Android and iOS, in supported countries and languages. ChatLab runs in the browser wherever Photoreka does, and answers in the language you write in.",
          "Custody: Google Photos already holds your backup, so Ask Photos adds nothing new to hand over. Photoreka works from compressed previews and never asks to become your storage.",
          "Price: Ask Photos is included with Google Photos. ChatLab is part of Photoreka, which is free to start.",
        ],
      },
      {
        type: "h2",
        text: "Questions Each One Answers Well",
        id: "questions-each-one-answers",
      },
      {
        type: "h3",
        text: "Things to ask Ask Photos",
        id: "things-to-ask-ask-photos",
      },
      {
        type: "list",
        items: [
          "What did I eat on my trip to Barcelona?",
          "What themes have we had for Lena's birthday parties?",
          "Which of these would make a good phone background?",
          "What is the name of this trail?",
          "Remove the sunglasses from this one.",
        ],
      },
      {
        type: "h3",
        text: "Things to ask ChatLab",
        id: "things-to-ask-chatlab",
      },
      {
        type: "list",
        items: [
          "Pick my ten strongest frames from the last two years and tell me why.",
          "What subjects, distances and kinds of light do I keep returning to?",
          "How has my work changed since 2022, with examples from each year?",
          "Build a twelve-image sequence for a wall from my Vietnam trip.",
          "Where is this project weak, and what would an editor ask me to shoot next?",
        ],
      },
      {
        type: "p",
        html: "Notice the shape of the two lists. The first asks the library to remember something you once knew. The second asks it to notice something you don't yet know about yourself. Both are legitimate uses of a photo library. They need different machinery, and a search box that understands sentences, however good, is still the first kind.",
      },
      {
        type: "h2",
        text: "Where Ask Photos Still Wins",
        id: "where-ask-photos-still-wins",
      },
      {
        type: "p",
        html: "Fairness first. Ask Photos <strong>knows who people are</strong>; Photoreka does no face recognition. It <strong>edits</strong>. It handles <strong>video</strong>; Photoreka is photography only. It works on the whole camera roll, <strong>including the frames you would never keep</strong>, which is precisely the part ChatLab is not designed for. And it comes with a product you probably already use. If what you want is a better memory, Ask Photos is a better memory.",
      },
      {
        type: "h2",
        text: "Use Both",
        id: "use-both",
      },
      {
        type: "p",
        html: "The two are not competing for the same photos. Google Photos is a good home for the camera roll: everything, backed up, searchable by the events of your life. The body of work is a subset of that, the frames you would actually show, and it deserves a different kind of attention. Photoreka connects to Google Photos through Google's own photo picker, so you choose the albums or photos that belong to the work and leave the rest where it is. From then on ChatLab has your catalog and Ask Photos has your life. We explain why that split is deliberate in <a href='/blog/culling-is-not-editing/'>Culling is not editing</a>.",
      },
      {
        type: "list",
        items: [
          "Choose Ask Photos if: your photos are a record of your life, they live in Google Photos, and your questions are who, where, when and what.",
          "Choose ChatLab if: you are a photographer with a body of work, and your questions are which, why, how it has changed and in what order.",
          "Use both if: Google Photos is the backup, and what is missing is not a memory but a judgment.",
        ],
      },
      {
        type: "cta",
        eyebrow: "Try it on a real catalog",
        title: "Chat with a photographer's library, no account needed",
        text: "ChatLab's demo runs on a real body of work: ask for the strongest frames, a sequence or an honest review.",
        buttonLabel: "Open the ChatLab demo",
        action: "link",
        href: "https://app.photoreka.com/demo/chat-lab",
      },
      {
        type: "p",
        html: "One last thought on the phrase itself. “Chat with your photos” is going to mean more and more things: a chatbot that describes one upload, a search box that understands sentences, an assistant that has read your whole archive. They are not rungs on one ladder; they are answers to different questions. The useful move is to know which question you are asking. If it is “where is that photo”, you already have the right tool. If it is “what is this work, and which of it is good”, that is what <a href='/photo_chat/'>chatting with your photo library in Photoreka</a> is for.",
      },
    ],
  },
  {
    slug: "can-ai-review-a-photography-portfolio",
    title:
      "Can AI Review a Photography Portfolio? What It Sees and What It Misses",
    excerpt:
      "Photographers are pasting their work into chatbots and asking for a portfolio review. An honest look at what AI can judge from a few uploaded frames, where it falls short, how to brief it well, and what changes when the AI can read your whole body of work.",
    description:
      "Can AI review a photography portfolio? What chatbots judge well, where they fall short, prompts that work, and how an AI assistant reviews a whole archive.",
    keywords:
      "can ai review my photography portfolio, can ai critique photography, chatgpt portfolio review photography, chatgpt photo critique prompt, portfolio review prompts, ai photography feedback, what ai can judge in photography, ai photo assistant",
    category: "Photography Tips",
    tags: ["Portfolio Review", "AI Photo Assistant", "ChatLab", "Body of Work"],
    coverImage: "/blog/ai_portfolio_review.png",
    publishedAt: "2026-11-11",
    updatedAt: "2026-11-22",
    readingMinutes: 7,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    promo: "critique",
    content: [
      {
        type: "p",
        html: "A portfolio review used to mean a table at a festival, twenty minutes on the clock, and a stranger turning your prints over one by one. It was expensive, hard to book and occasionally brutal. So it is no surprise that photographers have started doing the obvious thing: pasting their photos into a chatbot and typing <em>review my portfolio</em>.",
      },
      {
        type: "p",
        html: "Does it work? Partly. AI can now look at photographs and say sensible things about them. But <strong>a portfolio review is not twenty photo critiques in a row</strong>, and that difference decides whether what you get back is useful or just pleasant to read.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short answer",
        html: "AI is already good at critiquing a single frame, and decent at comparing a handful. A real portfolio review judges the set: what the photos say together, what is repeated, what is missing and in what order they should go. An AI can only do that if it sees the whole set and, ideally, the archive the set was chosen from. That is what Photoreka Critique, our <a href='/photography_portfolio_review/'>AI photography portfolio review</a>, does with 20 to 30 photographs.",
      },
      {
        type: "h2",
        text: "What a Portfolio Review Actually Reviews",
        id: "what-a-review-reviews",
      },
      {
        type: "p",
        html: "A human reviewer rarely spends the session telling you that a horizon is tilted. They look at the set and ask different questions:",
      },
      {
        type: "list",
        items: [
          "Coherence: do these photos belong to the same photographer, or to five different ones?",
          "Voice: what do you keep returning to — a subject, a distance, a kind of light?",
          "The edit: which frames are carrying the set, and which are only there because you like them?",
          "Gaps: what is missing that the project needs?",
          "Sequence: which photo opens, which closes, and does the order build anything?",
        ],
      },
      {
        type: "p",
        html: "This is editing in the picture editor's sense, and <a href='/blog/culling-is-not-editing/'>it is a different job from culling</a> or from rating photos one at a time. Twenty individually strong photos can still add up to a weak portfolio.",
      },
      {
        type: "image",
        alt: "Two panels comparing a single-photo critique with a portfolio review: above, one photograph with notes on composition, light and a weakness; below, six photographs from the same series with notes on what recurs, the palette, what is missing and the order",
        caption:
          "A photo critique judges one frame. A portfolio review reads what the frames say together.",
        src: "/blog/portfolio_review_frame_vs_set.webp",
      },
      {
        type: "h2",
        text: "What a General Chatbot Does Well",
        id: "what-chatbots-do-well",
      },
      {
        type: "p",
        html: "General assistants such as ChatGPT, Gemini or Claude accept images, and they are genuinely useful for some things:",
      },
      {
        type: "list",
        items: [
          "Describing how a frame is built: lines, balance, where the eye lands.",
          "Putting words to something you felt but could not name, which is half of what a critique is for.",
          "Comparing two or three versions of the same picture and arguing for one.",
          "Drafting the text around the work: an artist statement, captions, a project description.",
          "Being available at two in the morning, with no ego involved.",
        ],
      },
      {
        type: "p",
        html: "If nobody has ever looked at your photographs critically, this alone is worth doing.",
      },
      {
        type: "h2",
        text: "Where It Falls Short",
        id: "where-it-falls-short",
      },
      {
        type: "p",
        html: "The limits are not about intelligence. They are about what the assistant can see and what it has to compare against.",
      },
      {
        type: "p",
        html: "<strong>It only sees what you upload.</strong> A chat takes a limited number of images at a time, so you end up showing ten or twenty frames. That is already your own edit, and the review cannot question choices you made before the conversation started.",
      },
      {
        type: "p",
        html: "<strong>It has no archive to compare against.</strong> It cannot tell whether that backlit silhouette is a one-off or your fortieth, whether your work was stronger two years ago, or which better frame you left in the folder.",
      },
      {
        type: "p",
        html: "<strong>It tends to be kind.</strong> In our experience, chat assistants lean towards encouragement unless you explicitly ask for the opposite. Praise is pleasant and teaches you little.",
      },
      {
        type: "p",
        html: "<strong>It is not consistent.</strong> Ask the same question twice and you may get a different favourite. There is no fixed yardstick behind the answer, so small differences between photos are mostly noise.",
      },
      {
        type: "p",
        html: "<strong>It drifts back to single frames.</strong> Unless you insist, the answer is a list of comments photo by photo: a critique, not a review.",
      },
      {
        type: "h2",
        text: "How to Get a Useful Review from Any AI",
        id: "prompts-that-work",
      },
      {
        type: "p",
        html: "Several of these limits can be softened with a better brief. Treat the assistant like a reviewer who knows nothing about you:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Say what the set is for: a gallery submission, a client-facing website, a book dummy, a grant. A portfolio is only good or bad for a purpose.",
          "State your intent in two sentences, then ask whether the photos deliver it.",
          "Ask for the three weakest frames and why, before any praise.",
          "Ask what is repeated and what is missing, not what is good.",
          "Ask for an opening image, a closing image and one pairing, with reasons.",
          "Ask it to argue against its own selection. The second answer is usually the more honest one.",
          "Run the same prompt twice and trust what both answers agree on.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "A prompt to copy",
        html: "“These 15 photographs are my edit for [purpose]. My intent is [two sentences]. Do not comment on the photos one by one. Tell me what the set says as a whole, which three frames weaken it and why, what is missing, and which image should open and which should close.”",
      },
      {
        type: "h2",
        text: "What Changes When the AI Can See the Whole Archive",
        id: "whole-archive",
      },
      {
        type: "p",
        html: "The deeper fix is not a better prompt but a different setup: an assistant that already knows your body of work before you ask. That is what an <a href='/photo_chat/'>AI photo assistant</a> built on top of a photo library does. In Photoreka it is called ChatLab. Every photo in your catalog has already been scored from 1 to 10 on eight artistic criteria (aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity) and indexed so it can be found by description. The conversation starts from there, not from an upload button.",
      },
      {
        type: "p",
        html: "That changes which questions can be answered at all:",
      },
      {
        type: "list",
        items: [
          "“What are my strengths and weaknesses as a photographer?”",
          "“How has my style changed since 2022?”",
          "“What subjects do I photograph the most?”",
          "“Pick my strongest images for an exhibition and tell me why each one is there.”",
          "“Build a narrative sequence from my Venice trip.”",
        ],
      },
      {
        type: "p",
        html: "The answer comes back as text plus an ordered set of your own photos, so every claim points at evidence you can open. And because the selection is made from the whole catalog, it can bring back frames you would never have uploaded to a chat, simply because you had forgotten them.",
      },
      {
        type: "image",
        alt: "Photoreka ChatLab building a portfolio step by step: the assistant proposes an Urban Reflections theme, explains why each of the first five photos opens the sequence and suggests next actions",
        caption:
          "ChatLab choosing a theme from a real catalog and explaining why each of the first five photos earns its place.",
        src: "/chatlab/dashboard.webp",
      },
      {
        type: "p",
        html: "It has limits too, and they are worth knowing. It works on a body of work of up to 50,000 photos, and it gives better answers on an archive that has already had its first pass than on an unfiltered dump of everything you ever shot. It remembers the conversation within a session, not across sessions. And art is subjective: the scores are a consistent yardstick, not the truth. If you want to know how it works under the hood, we wrote about it in <a href='/blog/chatlab-a-conversation-with-your-entire-archive/'>ChatLab: a conversation with your entire photo archive</a>.",
      },
      {
        type: "h2",
        text: "A Written Review of a Finished Selection",
        id: "written-review",
      },
      {
        type: "p",
        html: "Sometimes the question is narrower: <em>here are the twenty-five photographs I would show today; what do they say?</em> That is what Photoreka Critique, our <a href='/photography_portfolio_review/'>AI photography portfolio review</a>, is for. You send 20 to 30 photographs, plus up to 50 more as context, and get a written report back: an overview of the work, a critique of the strongest frames, the images that hold the set back, a style profile counted photo by photo, your strengths, the habits that could turn into a formula, projects your material already points to and a roadmap.",
      },
      {
        type: "p",
        html: "It is built around the limits above. It reads the set rather than going frame by frame, counts what repeats instead of describing it, applies the same criteria every time and is written to say what does not work, not to please. The AI writes the whole report; if you want a person to answer for it, a curator can review it and sign it off. No account, one payment per report.",
      },
      {
        type: "h2",
        text: "What AI Still Can't Replace",
        id: "what-ai-cant-replace",
      },
      {
        type: "p",
        html: "A human reviewer brings things no model has. They know which galleries are tired of which subjects, what an editor commissioned last year, what the jury of a particular grant responds to. They can ask why you made the work and watch you answer. And they can be moved by your photographs, which is the whole point of showing them.",
      },
      {
        type: "p",
        html: "The sensible way to use AI is before that meeting, not instead of it. Arrive with a tighter edit, a considered sequence and one clear sentence about what the work is. Twenty minutes with a good reviewer go a lot further when you are not spending fifteen of them discovering that half the set is the same picture.",
      },
      {
        type: "h2",
        text: "A 30-Minute AI Portfolio Review",
        id: "thirty-minute-review",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Decide what the portfolio is for and write your intent in two sentences.",
          "Pull a long list of 30 to 40 candidates from the whole archive, not only from the last year.",
          "Ask what the long list has in common and what is repeated.",
          "Cut to 15 to 20. Ask for the three weakest frames and remove at least one.",
          "Ask for an opener, a closer and the order in between, then rearrange it yourself.",
          "Sleep on it, and show the result to a person.",
        ],
      },
      {
        type: "p",
        html: "Step three is the same exercise we describe in <a href='/blog/how-to-find-your-photography-style/'>how to find your photography style</a>, and step five has its own guide: <a href='/blog/how-to-sequence-photos/'>how to sequence photos</a>. If what you need is a verdict on individual frames rather than on the set, <a href='/ai_photo_picks/'>Photoreka Picks</a> scores each photo on the same eight criteria and writes a short critique of every one.",
      },
      {
        type: "cta",
        eyebrow: "Get your own portfolio reviewed",
        title: "An AI portfolio review of your 20 to 30 best photographs",
        text: "A written report on your work as a whole: your strongest frames, what holds the set back, your style counted photo by photo and a roadmap. No account, no subscription.",
        buttonLabel: "Discover Critique",
        action: "link",
        href: "/photography_portfolio_review/",
      },
    ],
  },
  {
    slug: "culling-is-not-editing",
    title:
      "Culling Is Not Editing: Why Your Body of Work Needs a Different Kind of AI",
    excerpt:
      "AI culling tools are brilliant at one job: getting a shoot from thousands of frames to the keepers. Then a different job begins — deciding which photographs matter and in what order. Why those are two jobs, why they need different tools, and why Photoreka is built mainly for the second one.",
    description:
      "Culling vs editing in photography: what AI culling tools like Aftershoot, Narrative Select, FilterPixel, Imagen, Excire and Lightroom Assisted Culling do, what changes when the unit is a body of work, and why Photoreka is built for the final cull and the edit, on up to 50,000 photos.",
    keywords:
      "culling vs editing, photo culling vs selecting, photography editing process, what to do after culling, after culling photos, ai culling, ai photo culling, aftershoot alternative, narrative select alternative, photo selection software for photographers, body of work photography, ai photo curation, photo editing selection, how to edit a photography project",
    category: "Curation Philosophy",
    tags: ["Photo Curation", "AI Culling", "Photo Editing", "Body of Work"],
    coverImage: "/blog/culling_vs_editing.png",
    publishedAt: "2026-11-05",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    promo: "critique",
    content: [
      {
        type: "p",
        html: "Photographers use two words almost interchangeably: <strong>culling</strong> and <strong>editing</strong>. In a picture editor's vocabulary they mean different things. Culling is throwing away what failed. Editing — <em>the edit</em> — is choosing the photographs that carry a piece of work and deciding the order they're seen in. Software has become extraordinary at the first job. The second one is still mostly done by hand, late at night, by photographers scrolling through years of keepers and trusting their memory.",
      },
      {
        type: "p",
        html: "We make <a href='/ai_photo_organizer/'>Photoreka</a>, so read this as an argument from one side. It explains where we think the line between the two jobs falls, what the best culling tools do on their side of it, and why we built Photoreka mainly for the other side — including why it's designed for bodies of work of up to 50,000 photos rather than for every frame you've ever shot. Details about other products come from their own sites and from our comparisons, checked in November 2026.",
      },
      {
        type: "h2",
        text: "Two Jobs, Two Moments",
        id: "two-jobs",
      },
      {
        type: "p",
        html: "<strong>Culling</strong> happens right after the shoot. Its unit is the shoot itself: everything on the card. Its question is <em>can I use this frame?</em>, and its criteria are mostly local and technical — focus, open eyes, exposure, near-duplicates, the best frame of each burst. The output is a set of keepers, and for client work, a gallery.",
      },
      {
        type: "p",
        html: "<strong>Editing</strong> happens later, often much later. Its unit is a body of work: a project, a series, a year, sometimes a career. Its question is <em>which of these deserve to be seen, and how do they work together?</em> Its criteria are about meaning and relationships — what a photograph says, whether it's original against everything else you've made, how it reads next to the photograph before it. The output is a portfolio, a photobook, an exhibition, a contest entry.",
      },
      {
        type: "list",
        items: [
          "Culling — input: everything you shot. Question: is this frame usable? Judged against: the other frames of the same moment. Output: keepers.",
          "Editing — input: the keepers, usually from many shoots. Question: which photographs matter, and in what order? Judged against: the rest of your work. Output: a series, a portfolio, a book, a show.",
        ],
      },
      {
        type: "quote",
        text: "Culling asks whether a frame can be used. Editing asks whether a photograph deserves to be seen — and what it says next to the others.",
      },
      {
        type: "h2",
        text: "What Culling Tools Do — and Do Well",
        id: "what-culling-tools-do",
      },
      {
        type: "p",
        html: "The culling category is mature, and the leading tools are genuinely good. <strong>Aftershoot</strong> flags blurry frames, closed eyes and blown exposures, groups duplicates and surfaces the frames where every face looks its best, all locally on your computer. <strong>Narrative Select</strong> groups a shoot into scenes, shows face close-ups, checks eyes and focus, and its AI First Pass ranks each frame within its scene with a reason. <strong>FilterPixel</strong> goes furthest on ranking: its DeepCull mode judges frames by the logic of the shoot — expressions, peak action, emotional impact — and explains each pick. <strong>Imagen</strong> catches blinks, groups similar images, flags focus and exposure problems and can cull to an exact number. And <strong>Lightroom</strong>'s own Assisted Culling now scores subject and eye focus and flags exposure across a batch.",
      },
      {
        type: "p",
        html: "It would be wrong to say these tools only look at pixels. Excire's best-shot selection weighs aesthetics alongside sharpness and expressions, and Excire Search adds aesthetic ratings; Peakto computes an aesthetic score that blends aesthetics, composition and technique; FilterPixel reasons about emotional impact. What they share is the unit. Each of them is built to answer <em>which is the best frame of this moment, this sequence, this shoot?</em> — a score per frame that helps you cut. We compared them in detail in <a href='/blog/best-ai-culling-software/'>the best AI culling software in 2026</a>.",
      },
      {
        type: "callout",
        variant: "info",
        title: "If you shoot volume, use one",
        html: "Wedding, event, sports and session photographers should be using a dedicated culler, and nothing in this article argues otherwise. The point is narrower: those tools finish exactly where a different problem begins.",
      },
      {
        type: "h2",
        text: "What Changes When the Unit Is the Body of Work",
        id: "body-of-work",
      },
      {
        type: "p",
        html: "Once the technical failures are gone, every frame left is usable — and that is precisely when the hard decisions start. A whole set of questions simply doesn't exist at the level of one frame or one burst:",
      },
      {
        type: "list",
        items: [
          "Narrative: whether a photograph says something rather than just showing something — and whether two photographs are saying the same thing.",
          "Originality against yourself: a frame can be fresh in general and still be the fortieth version of a picture you keep taking.",
          "Sequence: an opener, pairs that talk to each other, a rhythm, an ending. The same twenty photographs in a different order are a different piece of work.",
          "Coherence: visual, chromatic or narrative — whatever makes twenty photographs read as one body of work instead of a pile of good pictures.",
          "Patterns and gaps: what you keep returning to, what you've never photographed, how your eye has changed over the years.",
        ],
      },
      {
        type: "p",
        html: "None of these can be judged by looking at a single image. They need the whole set in view at once, and they need that set to be intentional. Three hundred near-identical frames of the same ceremony would dominate every pattern in an archive; blinks and missed focus would pollute every ranking. That's why editing comes after culling — whoever, or whatever, does each one.",
      },
      {
        type: "h2",
        text: "Where Photoreka Sits",
        id: "where-photoreka-sits",
      },
      {
        type: "p",
        html: "We built Photoreka mainly for the second job, because when we looked for a tool built around it we couldn't find one: the AI products we tried were culling assistants, organizers, or raters that judge one photo at a time. Photoreka doesn't check focus or look for blinks. It assumes the technical first pass is done, works on what you kept, and flags the near-duplicates that slipped through it.",
      },
      {
        type: "p",
        html: "<strong>It judges each photograph on separate criteria.</strong> Every photo is <a href='/photo_scoring/'>scored</a> from 1 to 10 on eight artistic criteria — aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity — kept separate, so a quiet documentary frame and a graphic street photo can each rank where they belong. Your profile (street, documentary, landscape, commercial and others) shifts how they're weighted, and the commercial profile swaps in subject clarity and commercial intent.",
      },
      {
        type: "p",
        html: "<strong>It runs the second pass for you.</strong> <a href='/ai_photo_culling/'>Photoreka's AI culling</a> ranks your keepers by those criteria instead of sorting them into keep and reject. <a href='/ai_photo_picks/'>Photoreka Picks</a> does the same on any folder of up to 5,000 photos without an account, and writes a short critique of every frame, the way an editor would in a portfolio review.",
      },
      {
        type: "p",
        html: "<strong>It works on the set as a whole.</strong> The <a href='/photography_portfolio_builder/'>portfolio builder</a> selects and sequences 10–40 images under a coherence mode you choose, from visual to narrative. The <a href='/ai_photo_storyboard/'>storyboard canvas</a> lets you arrange a sequence by hand with an assistant that sees the board. <a href='/photo_chat/'>ChatLab</a> answers questions no single photo can — what dominates your work, where you repeat yourself, how you've changed — with criteria adapted to your profile. And the <a href='/ai_photo_organizer/#atlas'>2D/3D Atlas</a> and style reports show the patterns and gaps of everything you kept.",
      },
      {
        type: "h2",
        text: "Why Up to 50,000 Photos",
        id: "why-50000-photos",
      },
      {
        type: "p",
        html: "Photoreka is built for bodies of work of up to 50,000 photos. That number is a design decision, not an engineering apology, and there are three reasons behind it:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "It's the scale of a body of work. Fifty thousand keepers is, for most photographers, many years of selected work — far more than a portfolio, a book or even a long project will ever draw on. It isn't the scale of every frame you've ever shot, and it isn't meant to be.",
          "Whole-set tools need an intentional set. The map of your catalog, the pattern reports, the rankings and the portfolio builder read your photos together. Noise doesn't just waste time there: bursts, blinks and test shots change the answer.",
          "Depth costs something per photo. Eight criteria, rich descriptions, embeddings for three search modes: that's far more analysis per frame than a keep-or-reject decision. It's why Photoreka is paid once per photo analyzed, with no subscription — and why it makes sense to spend that analysis on the photographs you decided to keep.",
        ],
      },
      {
        type: "p",
        html: "So if your archive is bigger than that, the order is simple: run the technical first pass outside it — with Aftershoot, Narrative Select, Excire, Lightroom's Assisted Culling or by hand — and bring the keepers to Photoreka. Most of what you shot was never meant to be edited; the photographs that were deserve more attention than a technical filter can give them.",
      },
      {
        type: "h2",
        text: "A Workflow That Uses Both",
        id: "workflow",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Shoot.",
          "Filter the shoot, by hand or with a tool built for it: technical failures out, the best frame of each burst kept. For client work, deliver from here.",
          "Bring the keepers — a project, a year, or the selects of a whole career — into Photoreka, from Lightroom Classic, Google Photos, Google Drive, Dropbox or local folders.",
          "Finish the cull there, then score, search and explore them as one body of work: what's strongest, what repeats, what's missing.",
          "Edit: choose the photographs that carry the work, and put them in order.",
          "Send it out: a portfolio, a photobook, an exhibition, a contest entry.",
        ],
      },
      {
        type: "p",
        html: "If you'd rather do the edit by hand, the method still applies. We describe the choosing in <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos from hundreds of shots</a> and the ordering in <a href='/blog/how-to-sequence-photos/'>how to sequence photos for a series, a photobook or a portfolio</a>.",
      },
      {
        type: "cta",
        eyebrow: "See it on a real body of work",
        title: "Try Photoreka's demo — nothing to install",
        text: "Artistic scores, the 3D Atlas, ChatLab and the portfolio builder on a real, already-culled archive, straight from the browser.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "Culling tools judge frames. Editing reads a body of work. The first job made photographers faster; the second is the one that decides whether the work goes anywhere — and it's the one we built Photoreka to help with. Culling is the floor. <strong>Curation is the point.</strong>",
      },
    ],
  },
  {
    slug: "how-to-sequence-photos",
    title:
      "How to Sequence Photos: A Practical Method for Series, Photobooks and Portfolios",
    excerpt:
      "Two photographers can choose the same twenty photographs and make two different pieces of work. The difference is the order. A step-by-step method to sequence a photo series, a photobook or a portfolio: openers and closers, pairs, rhythm, coherence, and how to test it.",
    description:
      "A practical guide to photo sequencing: how to order photographs for a series, a photobook, a portfolio or a contest entry — choosing the opener and the closer, building pairs, pacing and rhythm, visual vs narrative coherence, and testing the sequence.",
    keywords:
      "photo sequencing, how to sequence photos, sequencing photographs, how to sequence a photo series, photobook sequencing, photo book sequencing, portfolio sequencing, how to order photos in a portfolio, photo series order, photography editing and sequencing, photo storyboard, ai portfolio builder",
    category: "Photography Tips",
    tags: ["Photo Sequencing", "Photobook", "Portfolio", "Photo Editing"],
    coverImage: "/blog/photo_sequencing.png",
    publishedAt: "2026-11-05",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    promo: "critique",
    content: [
      {
        type: "p",
        html: "Two photographers can choose exactly the same twenty photographs and end up with two different pieces of work. The difference is the order. <strong>Sequencing</strong> is the part of editing where photographs start talking to each other: an image changes meaning depending on what comes before it and what follows. A strong picture in the wrong place goes quiet; an ordinary one in the right place can carry a whole series.",
      },
      {
        type: "p",
        html: "This is a method you can use with small prints on a table, a Lightroom collection or any tool you like. It assumes you've already chosen your candidates — if not, start with <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos</a> — and at the end we show where software genuinely helps.",
      },
      {
        type: "h2",
        text: "Before You Start: Know What the Set Is For",
        id: "what-the-set-is-for",
      },
      {
        type: "p",
        html: "A sequence is only right in relation to how it will be seen. The same photographs need a different order on a wall, in a book and in a ten-second portfolio review:",
      },
      {
        type: "list",
        items: [
          "A series or project (8–20 images): one argument, made image by image. Every photograph has to earn its place in that argument.",
          "A photobook: dozens of images, read two at a time across spreads, with room to breathe. Pacing matters as much as content.",
          "A portfolio (10–20 images): range inside one coherent voice. Curators and clients decide fast, so the first three images do most of the work.",
          "A contest series (often 5–10 images): judged as a whole and quickly. Repetition is punished.",
          "An exhibition wall: read in space, in no guaranteed order. Neighbours matter more than the line from first to last.",
        ],
      },
      {
        type: "p",
        html: "Then write one sentence describing what the set is about. If you can't, the problem is the selection, not the order — no sequence will rescue a set that doesn't know what it's saying.",
      },
      {
        type: "h2",
        text: "Step 1: Make Every Photo Visible at Once",
        id: "see-everything",
      },
      {
        type: "p",
        html: "Sequencing is about relationships, and you can't see relationships one image at a time. Print the candidates small and at the same size, and spread them on a table or the floor — or use a digital canvas where every photo stays visible and can be moved freely. Avoid filmstrips and fixed grids at this stage: they already suggest an order, usually the one you shot in, before you've chosen one.",
      },
      {
        type: "h2",
        text: "Step 2: Group Before You Order",
        id: "group-before-order",
      },
      {
        type: "p",
        html: "Sort the photographs into loose piles by what connects them: subject, light, colour, mood, place, gesture, scale. Don't force it; let the piles form. Two things become visible. Big piles show what you keep doing, and usually what the work is really about. Orphans — images that belong to no pile — are either the most surprising pictures in the set or the first ones to cut.",
      },
      {
        type: "h2",
        text: "Step 3: Choose the Opener and the Closer",
        id: "opener-and-closer",
      },
      {
        type: "p",
        html: "The <strong>opener</strong> sets the tone and makes a promise. It doesn't have to be your best photograph; it has to tell the viewer how to read the rest. Many editors deliberately avoid opening with the strongest image, so the sequence has somewhere to climb. In a portfolio, though, where attention is short, a strong opener is non-negotiable.",
      },
      {
        type: "p",
        html: "The <strong>closer</strong> should feel like an ending: a resolution, an open question, or a quieter image that lets the work settle. A useful test is whether the last photograph changes how you remember the first. If it doesn't, you've stopped rather than finished.",
      },
      {
        type: "h2",
        text: "Step 4: Build Pairs",
        id: "build-pairs",
      },
      {
        type: "p",
        html: "In a book, photographs are seen two at a time; in a portfolio or a slideshow, one after the other. Either way, the basic unit of a sequence is the <strong>pair</strong>: what happens in the viewer's head between one image and the next. Pairs tend to work in four ways:",
      },
      {
        type: "list",
        items: [
          "Rhyme: a shape, a gesture or a colour that repeats across two different scenes.",
          "Contrast: crowded and empty, near and far, light and dark, loud and quiet.",
          "Continuation: the second image seems to pick up where the first one left off.",
          "Tension: two photographs that don't obviously belong together, so the viewer has to work out why they're side by side.",
        ],
      },
      {
        type: "p",
        html: "Avoid pairs that say the same thing in the same way. Two photographs with the same idea don't reinforce each other; they cancel each other out. When that happens, keep the stronger one and let the other go — it may belong in a different sequence.",
      },
      {
        type: "h2",
        text: "Step 5: Work the Rhythm",
        id: "rhythm",
      },
      {
        type: "p",
        html: "Read the sequence as music. Vary scale (wide, medium, close), density (busy and empty frames), tone (bright and dark) and energy. Five similar images in a row read as a stall; a sequence that never repeats anything reads as a scrapbook. Think in phrases: a few images that develop one idea, a pause, then the next idea. In a photobook, a single image on a spread or a blank page works as punctuation.",
      },
      {
        type: "h2",
        text: "Step 6: Choose Your Kind of Coherence",
        id: "coherence",
      },
      {
        type: "p",
        html: "Something has to hold the sequence together, and it's worth naming what, because each choice changes the order:",
      },
      {
        type: "list",
        items: [
          "Visual coherence: similar framing, composition or treatment, so the set looks like one body of work.",
          "Chromatic coherence: a palette that carries through, or shifts on purpose as the sequence moves.",
          "Narrative coherence: a story or an argument that develops. Chronology is the simplest version, and rarely the best one.",
          "Conceptual coherence: images linked by an idea rather than by look, place or time.",
        ],
      },
      {
        type: "p",
        html: "Visual coherence makes a set <em>look</em> unified; narrative coherence makes it <em>say</em> something. Strong sequences usually lean firmly on one and let the other vary, which is what keeps them from being either monotonous or random.",
      },
      {
        type: "h2",
        text: "Step 7: Test It Cold",
        id: "test-it",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Leave the sequence alone for a day or two, then go through it at the speed a stranger would.",
          "Read it backwards. Weak transitions become obvious when the order is unfamiliar.",
          "Remove each image in turn. If the sequence loses nothing, the image goes.",
          "Show it to someone without explaining it and ask what it's about. If their answer is far from your one-sentence description, the order isn't doing its job yet.",
        ],
      },
      {
        type: "p",
        html: "If no one is at hand for that last test, an <a href='/photography_portfolio_review/'>AI photography portfolio review</a> gives you a written outside reading of the selection: what the set says as a whole, where it starts to repeat itself and which images hold it back.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Four common traps",
        html: "<strong>Chronology by default:</strong> the order you shot in is rarely the order that reads best. <strong>Front-loading:</strong> all the strongest images in the first half, so the second half sags. <strong>Rhymes that become a trick:</strong> one visual echo is a discovery; five in a row are a gimmick. <strong>Protecting a favourite:</strong> keeping a photograph you love that the sequence doesn't need.",
      },
      {
        type: "h2",
        text: "Where Software Helps",
        id: "where-software-helps",
      },
      {
        type: "p",
        html: "Sequencing is judgment, and no software should make the final call. But two steps are slow by hand: finding the right candidates across years of work, and trying many orders quickly. That's where Photoreka helps, on the photographs you've already kept — it's built for <a href='/blog/culling-is-not-editing/'>the edit after the first pass</a>, not for the first pass itself.",
      },
      {
        type: "p",
        html: "<a href='/photography_portfolio_builder/'>Photoreka's portfolio builder</a> selects and sequences 10–40 images from your catalog under the coherence mode you choose — from visual to narrative — after scoring every candidate on eight artistic criteria, so you start from a reasoned draft instead of an empty table. <a href='/ai_photo_storyboard/'>The storyboard canvas</a> is the digital version of the table itself: an infinite canvas where you arrange photos by hand, let Photoreka cluster them by narrative, colour or score, drop an image to surface visually similar ones, and ask an assistant that sees the board what's missing.",
      },
      {
        type: "image",
        alt: "Photoreka's storyboard canvas with photos arranged freely on the board and a chat panel suggesting photos that share their mood and subject",
        caption:
          "Laying out candidates on Photoreka's storyboard canvas, with an assistant that sees the board and suggests what could join it.",
        src: "/canvas/hero_3.webp",
      },
      {
        type: "cta",
        eyebrow: "Try it on a real catalog",
        title: "Build a sequenced portfolio from a real archive",
        text: "The demo includes the portfolio builder and the storyboard canvas on a real body of work. Nothing to install.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "A selection tells the viewer what you saw. A sequence tells them what you think about it. Spend as long on the order as you spent on the choosing — and if the set is headed for a competition, our guide to <a href='/blog/how-to-choose-photos-for-a-photo-contest/'>choosing photos for a photo contest</a> covers how juries read a series, and the <a href='/photo-contests/'>photo contest calendar</a> shows which competitions accept one.",
      },
    ],
  },
  {
    slug: "best-ai-photo-rater",
    title:
      "AI Photo Raters Compared: The Best Ways to Rate and Rank Your Photos in 2026",
    seoTitle: "Rate My Photo With AI: The Best AI Photo Raters (2026)",
    excerpt:
      "Type 'rate my photo' into a search engine and you get dating-profile graders, camera-roll apps, wedding-culling software and research papers. They answer three very different questions. An honest guide to which AI photo rater or photo ranker fits yours.",
    description:
      "Want AI to rate your photos? Photofeeler, chatbots, culling tools and Photoreka Picks compared: which one rates a profile pic, a shoot or a portfolio.",
    keywords:
      "ai photo rater, photo ranker, ai photo ranker, rate my photo, rate my photo ai, rate my picture, photo rating, photo rating app, image ranker, image rater, ai to choose best photos, pick the best photo, best photo picker ai, ai photo critique, photofeeler alternative, aftershoot alternative, narrative select alternative, rank photos with ai",
    category: "Comparisons",
    tags: ["Comparisons", "Photo Ranking", "AI Photo Critique", "Photoreka Picks"],
    coverImage: "/blog/ai_photo_raters.png",
    publishedAt: "2026-11-03",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    promo: "critique",
    content: [
      {
        type: "p",
        html: "Type <strong>rate my photo</strong> into a search engine and you get a strange mix of results: dating-profile graders, phone apps that put a number on your camera roll, wedding-culling software, research papers about aesthetic models. That's not because the web is confused. It's because the phrase hides three very different questions, and every tool worth considering was built to answer one of them — and usually only one.",
      },
      {
        type: "p",
        html: "We make one of these tools — <a href='/ai_photo_picks/'>Photoreka Picks</a>, an AI photo ranker for photographers — so read this as an informed comparison, not a neutral one. We've tried to be straight about where each alternative is the better choice, and we've only included what we could check on each product's own pages at the time of writing (November 2026).",
      },
      {
        type: "h2",
        text: "Three Questions Hiding Behind 'Rate My Photo'",
        id: "three-questions",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "How do I come across in this picture? This is the dating-profile, LinkedIn and social-media question. What's being judged is the person — trustworthy, confident, attractive — far more than the photograph.",
          "Is this a technically good photo? Sharp, well exposed, decently composed, eyes open. This is the camera-roll and client-delivery question, and it's the one AI answers most reliably.",
          "Which of these hundreds of frames are my best ones? This is the photographer's question: picking a portfolio, a contest entry, the twenty pictures worth showing from a trip. It's about storytelling, originality and intent, and it's the hardest to automate.",
        ],
      },
      {
        type: "p",
        html: "Use a tool built for the first question on the third, and you get a confident number that means nothing. Use a culling tool on a street photography archive, and it will happily reject your best frame because it's soft. So before comparing tools, it's worth knowing which question you're actually asking.",
      },
      {
        type: "h2",
        text: "Photofeeler: How You Come Across, Rated by People",
        id: "photofeeler",
      },
      {
        type: "p",
        html: "If your question is the first one, the most honest answer isn't an AI at all. <strong>Photofeeler</strong> shows your photo to real people, who score it on traits relevant to the context you choose: dating, business (think LinkedIn) or social profiles. You can earn a free test by voting on other people's photos, or buy credits for faster results.",
      },
      {
        type: "p",
        html: "Its strength is exactly that it doesn't pretend: how a face reads to strangers is a human judgment, and asking humans is the most direct way to measure it. Some of the AI graders that rank for the same searches describe themselves, in their own terms of use, as entertainment. <strong>Who it's for:</strong> anyone choosing a profile picture. <strong>What it isn't:</strong> a way to judge photography. A beautifully composed street photograph and a well-lit headshot are answering different questions — and so is Picks, which judges photographs, not the people in them.",
      },
      {
        type: "h2",
        text: "rate-my-photo.com: A Free Score for a Single Photo",
        id: "rate-my-photo-com",
      },
      {
        type: "p",
        html: "<strong>rate-my-photo.com</strong> is the simplest tool on this list: take or upload one photo and an AI model returns a score from 1 to 10 for its overall aesthetic quality. The site says the model was trained on more than 20,000 images annotated with human aesthetic scores, and it looks at the whole frame rather than just the face — a bad background can pull the score down. It's free, with no signup and no account, and photos are processed in memory rather than stored unless you choose to share a result.",
      },
      {
        type: "p",
        html: "<strong>Who it's for:</strong> curiosity, or a quick sanity check on one picture. <strong>Limits:</strong> it works one photo at a time and gives you a single overall number, so it won't sort a shoot, and it can't tell you <em>why</em> one frame beats another.",
      },
      {
        type: "h2",
        text: "On Your iPhone: Better Camera and SpectraSort",
        id: "iphone-apps",
      },
      {
        type: "p",
        html: "Two iPhone apps turn the same idea into a camera-roll tool. <strong>Compare Photos: Better Camera</strong> (listed as 'Ranker: Pick Best Photos') gives each selected photo an AI aesthetic score from 0 to 10 and sorts them so the strongest rise to the top; its built-in camera even shows a live score while you frame. It's free to download, with optional subscriptions — $0.99 a week or $9.99 a year at the time of writing — for full access and more processing.",
      },
      {
        type: "p",
        html: "<strong>SpectraSort</strong> runs entirely on the phone, with no account and nothing uploaded. It surfaces your sharpest, best-exposed, best-composed shots, removes duplicates, lets you search for a subject in plain words, and learns your taste as you use it. Sorting is free and unlimited; a paid Premium tier lifts the weekly limit on actions like sharing or deleting and adds finer quality controls.",
      },
      {
        type: "p",
        html: "<strong>Who they're for:</strong> cleaning up a phone library and finding the keeper among ten near-identical shots. <strong>Limits:</strong> they're built around the photos on your iPhone (both also list compatibility with Apple-silicon Macs), and their scores lean on technical and general aesthetic quality rather than the criteria an editor or a contest jury would use.",
      },
      {
        type: "h2",
        text: "General Chatbots: ChatGPT, Gemini and Claude",
        id: "chatbots",
      },
      {
        type: "p",
        html: "Plenty of people now simply upload a photo to a general AI assistant and ask for a rating. For a single image, this works better than you might expect: modern chatbots write articulate critiques, notice composition and light, and can respond to a brief ('is this strong enough for a documentary portfolio?').",
      },
      {
        type: "p",
        html: "The problems appear when you need a <em>ranking</em>. Ask twice and the number moves. Ask about photo 3 and photo 300 in different conversations and there's no guarantee they were judged on the same scale. And a chat window is built for a conversation, not for working through a folder of several hundred files. <strong>Who they're for:</strong> a second opinion on a handful of images. <strong>Limits:</strong> consistency and scale.",
      },
      {
        type: "h2",
        text: "AI Culling Tools: Aftershoot, Narrative Select and Co.",
        id: "ai-culling-tools",
      },
      {
        type: "p",
        html: "If you shoot weddings, events or portrait sessions, the 'AI to choose best photos' you want is probably a culling tool. <strong>Aftershoot</strong> covers culling, editing, retouching and delivery in one desktop app for Windows and macOS that works offline, so files never leave your machine; it offers 30 days of full access without a credit card. <strong>Narrative Select</strong> is another established option, with paid plans starting at $15 a month (or $10 a month billed yearly) at the time of writing, a free trial and no permanently free plan. FilterPixel and Imagen also offer AI culling.",
      },
      {
        type: "p",
        html: "These tools are excellent at their job, which is turning thousands of client frames into a deliverable set: grouping near-duplicates, flagging blur and closed eyes, keeping the best of each moment. <strong>Who they're for:</strong> working professionals with high-volume shoots and a client waiting. <strong>Limits:</strong> they're priced and designed for that workflow, and a deliverable set is not the same thing as an artistic ranking. The motion-blurred street frame with all the energy in it is precisely what a technical cull is built to throw away.",
      },
      {
        type: "h2",
        text: "Photoreka Picks: Ranking Your Own Work Like a Jury Would",
        id: "photoreka-picks",
      },
      {
        type: "p",
        html: "<a href='/ai_photo_picks/'>Picks</a> exists for the third question. You drop up to 5,000 photos — a whole trip, a year of street work, the shortlist for a contest — and an AI jury scores every frame from 1 to 10 on <strong>eight artistic criteria</strong>: aesthetics, composition, storytelling, originality, message, humor, visual games and spontaneity. Each photo also gets a one- or two-sentence <strong>critique</strong> naming what makes it work or what holds it back, the way an editor would say it in a portfolio review. A real example, for a street photograph in our demo set:",
      },
      {
        type: "quote",
        text: "The split frame between the smoking man and the sensuous waterfall painting is a clever visual rhyme; a slight step left to avoid cutting the right figure's arm would refine it further.",
        cite: "Picks jury",
      },
      {
        type: "p",
        html: "Then you rank. The <strong>Overall</strong> jury weighs aesthetics, composition, storytelling and originality; <strong>street, documentary, landscape, portrait, travel and fine art</strong> juries weigh them their own way and only rank the photos of their genre; <strong>award juries</strong> keep only the photos above a high bar, and every competition in our <a href='/photo-contests/'>photo contest calendar</a> has a jury of its own. Identical copies are grouped and judged once, so duplicates don't crowd your top picks, and you can export the whole ranking as CSV.",
      },
      {
        type: "p",
        html: "The practical details: no account and no subscription; €0.013 per photo, VAT included, paid once per order with a €2.90 minimum — so 500 photos cost €6.50 and 5,000 cost €65. Only an 800-pixel thumbnail of each photo is sent for judging; your full-resolution files stay on your device. A private link to your ranking reaches your inbox, and thumbnails and results are deleted after 30 days and never used to train AI models. You can <a href='https://app.photoreka.com/picks?trial=1' target='_blank' rel='noopener'>try it free with 10 of your own photos</a>, critiques included, with no card and no account.",
      },
      {
        type: "p",
        html: "<strong>Limits, honestly:</strong> Picks doesn't judge faces or profile pictures, and it isn't a client-delivery culling tool. It accepts JPEG, PNG and WebP, so RAW files need exporting first. The jury doesn't know a contest's theme or rules, so the final call against a brief is yours. And it's built for one-off batches: if you want scores kept on your body of work permanently, that's Photoreka's <a href='/photo_scoring/'>Photo Scoring</a>, part of a full account.",
      },
      {
        type: "h2",
        text: "How AI Rating Actually Works — and Where It Breaks",
        id: "how-ai-rating-works",
      },
      {
        type: "p",
        html: "Almost every AI photo rater learned the same way: a model is shown large numbers of images alongside scores people gave them, and it learns to predict the score a new image would get. That's useful, and it has a built-in ceiling. The model learns what the <em>average</em> annotator liked, which tends to be pleasant, sharp, bright and conventional. Ask it to rate a deliberately unsettling documentary frame and it will often prefer a sunset.",
      },
      {
        type: "p",
        html: "The deeper issue is that <strong>a score is an opinion, not a measurement</strong>. A street photographer and a landscape editor would never pick the same frame from the same folder, and neither would be wrong. Collapsing everything into one global number hides that disagreement instead of showing it to you.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "What to look for in any photo rater",
        html: "Prefer tools that <strong>separate the criteria</strong> instead of returning one number, that <strong>explain</strong> each score in words, and that let you <strong>change the point of view</strong>. That's why Picks scores each photo once on eight criteria and then lets different juries weigh them: switch from the Overall jury to the Street jury and the ranking reorders itself, which is exactly how real juries behave.",
      },
      {
        type: "p",
        html: "Whatever you use, treat the ranking as a shortlist, not a verdict. The AI's job is to get you from 2,000 frames to 50 worth looking at closely. Choosing the final 12 — and the order they're seen in — is still editing, and editing is yours. We wrote more about that last step in <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos from hundreds of shots</a>, about <a href='/blog/how-to-sequence-photos/'>how to sequence the final set</a>, and about why <a href='/blog/culling-is-not-editing/'>culling is not editing</a>.",
      },
      {
        type: "h2",
        text: "Which One Should You Use?",
        id: "which-one-should-you-use",
      },
      {
        type: "list",
        items: [
          "Choose Photofeeler if: you're picking a dating, LinkedIn or social profile picture and want to know how real people read it.",
          "Choose rate-my-photo.com if: you want a free, instant score on a single photo and nothing more.",
          "Choose Better Camera or SpectraSort if: the photos live on your iPhone and you want the camera roll sorted by quality, with duplicates out of the way.",
          "Choose a general chatbot if: you want a written second opinion on two or three images and don't need them ranked on a consistent scale.",
          "Choose Aftershoot, Narrative Select or another culling tool if: you shoot weddings, events or sessions for clients and need a deliverable set fast.",
          "Choose Photoreka Picks if: you're a photographer choosing your own best work — a portfolio, a contest entry, the best of a trip or a year — and want artistic criteria, a critique for every frame and more than one jury's point of view.",
          "Choose Photoreka Critique if: you've already chosen your 20 to 30 photographs and want them read as a body of work — a written AI portfolio review, not a score per frame.",
        ],
      },
      {
        type: "cta",
        eyebrow: "Try it on your own photos",
        title: "Let the Picks jury rank your best photos",
        text: "Eight artistic criteria, a critique for every frame and juries for street, documentary, landscape and more. Free with 10 photos, no account.",
        buttonLabel: "Try it free with 10 photos",
        action: "link",
        href: "https://app.photoreka.com/picks?trial=1",
      },
      {
        type: "p",
        html: "One last thought. The reason 'rate my photo' returns such a mess of results is that people rarely want a rating for its own sake. They want to make a decision: which picture goes on the profile, which frames go to the client, which twelve go into the portfolio or the competition. Pick the tool built for your decision, and the number starts to mean something. If that decision is a contest, our guide to <a href='/blog/how-to-choose-photos-for-a-photo-contest/'>choosing which photos to enter in a photography contest</a> is a good next read, and our <a href='/photo-contests/'>photo contest calendar</a> lists the competitions open now. If it is a portfolio, and the twenty or thirty photos are already chosen, what you need is no longer a rating but an <a href='/photography_portfolio_review/'>AI photography portfolio review</a> of the set.",
      },
    ],
  },
  {
    slug: "best-ai-culling-software",
    title:
      "Best AI Culling Software in 2026: Aftershoot, Narrative Select, FilterPixel, Imagen and Photoreka Compared",
    seoTitle: "Best AI Culling Software in 2026: 5 Apps Compared, Pros & Cons",
    excerpt:
      "AI culling has turned an evening of rejecting frames into a coffee break. An honest look at Aftershoot, Narrative Select, FilterPixel and Imagen — what each does best, where each stops — and where Photoreka fits, which is not where you might expect.",
    description:
      "Which AI culling software fits your work? Aftershoot, Narrative Select, FilterPixel, Imagen and Photoreka compared: blink and focus detection, local or cloud, price.",
    keywords:
      "ai culling, ai culling software, best ai photo culling software, ai photo culling, best photo culling software 2026, aftershoot alternative, narrative select alternative, filterpixel alternative, imagen culling alternative, aftershoot vs narrative select, photo culling app, wedding photo culling software, ai photo selection, choose best photos ai, photo ranker",
    category: "Comparisons",
    tags: ["Comparisons", "AI Culling", "Aftershoot", "Narrative Select", "Photo Selection"],
    coverImage: "/blog/ai_culling_software.png",
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-11",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "<strong>AI culling</strong> has quietly become the most useful kind of AI in a photographer's workflow. Not the generative kind — the kind that looks at the 4,000 frames you shot on Saturday and tells you which 3,000 you never need to look at twice. Aftershoot, Narrative Select, FilterPixel and Imagen have turned that job from an evening into a coffee break, and for wedding and event photographers they're no longer optional.",
      },
      {
        type: "p",
        html: "This is an honest comparison of the four tools that lead the category, plus where Photoreka fits in the same workflow. Photoreka sits, on purpose, <strong>after</strong> the first pass. It doesn't look for closed eyes or missed focus, because the four tools below already do that well — if your job is delivering a gallery by Thursday, pick one of them. Photoreka starts where they stop, with the frames you kept, and answers the other question: which of your good photos are actually your best, and how they work together. We explain that split in <a href='/blog/culling-is-not-editing/'>culling is not editing</a>. Features and prices below were checked on each vendor's own site at the time of writing (November 2026); they change often, so confirm before you buy.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short version",
        html: "Shooting weddings and events and want a fast, offline cull? <strong>Aftershoot</strong> or <strong>Narrative Select</strong>. Want genre-aware ranking with a reason for every frame? <strong>FilterPixel</strong>. Already editing with Imagen? Its <strong>culling add-on</strong> is the easy choice. Choosing your strongest images for a portfolio, a <a href='/photo-contests/'>photo contest</a> or a book rather than delivering a gallery? That's where <a href='/ai_photo_picks/'>Photoreka Picks</a> and <a href='/ai_photo_culling/'>Photoreka's AI photo culling</a> come in.",
      },
      {
        type: "h2",
        text: "What AI Culling Actually Does",
        id: "what-ai-culling-does",
      },
      {
        type: "p",
        html: "Every tool in this list does some version of the same three jobs. First, <strong>technical rejection</strong>: blurry frames, missed focus, closed eyes, blown exposures. Second, <strong>grouping</strong>: bursts and near-identical frames collapsed together, so you compare variations side by side instead of scrolling past them. Third, <strong>ranking</strong>: inside each group, a suggestion of which frame is the keeper. The selection then goes to Lightroom Classic or Capture One with ratings or flags attached.",
      },
      {
        type: "p",
        html: "The first two jobs are largely solved, and all four dedicated cullers handle them well. The third is where they differ — and where the question shifts from <em>is this frame usable?</em> to <em>is this frame good?</em> Keep that distinction in mind (we wrote more about it in <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos</a>); it decides which tool you actually need.",
      },
      {
        type: "h2",
        text: "Aftershoot",
        id: "aftershoot",
      },
      {
        type: "p",
        html: "<strong>Aftershoot</strong> is the best-known name in the category, and it has grown from a culling app into a full post-production suite: AI culling, AI editing that learns your style, batch retouching and client galleries. Its culling runs <strong>locally on Windows and macOS</strong> — in Aftershoot's own words, images never leave your machine — so there are no uploads and no per-image fees.",
      },
      {
        type: "list",
        items: [
          "Flags blurry frames, closed eyes and blown exposures, and sorts them into groups you can review or ignore.",
          "Duplicate grouping that tries to separate true duplicates from intentional variations.",
          "Key face detection to surface the frames where everyone looks their best.",
          "Exports to Lightroom Classic and Capture One with ratings, labels and flags preserved.",
          "Flat pricing, not per image: AI culling starts at $10 a month, with a 30-day free trial and no card required (at the time of writing, November 2026).",
        ],
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> it's built around the high-volume shoot — weddings, events, sessions. It decides what's usable and helps you choose among similar frames, but it doesn't try to judge a photograph's artistic weight across a whole body of work. Local processing also means your computer does the work; Aftershoot lists 8 GB of RAM as the minimum. <strong>Best for:</strong> wedding and event photographers who want offline culling and editing in one subscription. For the full plan breakdown, see <a href='/blog/aftershoot-pricing-alternatives/'>Aftershoot pricing and alternatives</a>.",
      },
      {
        type: "h2",
        text: "Narrative Select",
        id: "narrative-select",
      },
      {
        type: "p",
        html: "<strong>Narrative Select</strong> starts from a slightly different philosophy: the AI assists, you decide. It groups a shoot into <strong>Scenes</strong> (similar frames from the same moment), shows face <strong>Close-ups</strong> so you can check every subject at a glance, and runs eye and focus assessments that tell you whether each face is sharp and whether eyes are open — with enough context to know a kiss isn't a missed blink. Its AI First Pass ranks each frame within its scene, from best in scene to undesirable, and shows the reason. Nothing is deleted for you.",
      },
      {
        type: "list",
        items: [
          "Runs on macOS and Windows, though some features, such as key element detection and the people filter, are Mac-only for now.",
          "Culling and AI assessments happen locally; nothing is uploaded unless you use a feature that needs it.",
          "Ships selections to Lightroom Classic on both platforms, and to Lightroom, Photoshop and Capture One on Mac.",
          "Plans from $15 a month, or $10 a month billed yearly, up to $79 a month for Ultra, with a free trial of Ultra and no credit card (at the time of writing, November 2026).",
        ],
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> the most useful culling features sit in the Standard tier and above, and Mac and Windows aren't at full parity yet. Like Aftershoot, its idea of 'best' is best within a moment: the strongest frame of this sequence, not the strongest photograph of your year. <strong>Best for:</strong> photographers who want fast, transparent assistance and prefer to keep the final call — especially on a Mac.",
      },
      {
        type: "h2",
        text: "FilterPixel",
        id: "filterpixel",
      },
      {
        type: "p",
        html: "<strong>FilterPixel</strong> pushes hardest on the ranking problem. Alongside a basic cull that groups similar images and filters on blur, focus, expressions and composition, it offers <strong>DeepCull</strong>, a genre-aware mode that evaluates frames by the logic of the shoot — expressions, moments, peak action, emotional impact — and shows you why it picked each one. Genre modes cover weddings, conferences, concerts and sports.",
      },
      {
        type: "list",
        items: [
          "Windows and Mac, with a dedicated macOS app.",
          "Your originals stay on your computer; only the embedded RAW preview is uploaded, and DeepCull analyses it in the cloud.",
          "Sends selections to Lightroom, Capture One or Photo Mechanic, and adds AI editing that can learn your style.",
          "Subscription pricing with a yearly allowance of DeepCull shoots: Standard is $14.99 a month billed annually, with unlimited basic culling and 20 DeepCull shoots a year, and extra shoots cost $7.99 each (at the time of writing, November 2026). There are free projects to try it first.",
        ],
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> the genre-aware mode is metered by shoot, so a heavy season means a higher tier or extra purchases, and the cloud step needs a connection. Its sense of quality is tuned to client genres: it knows what a strong first-dance frame looks like, not what makes a street photograph or a personal project land. <strong>Best for:</strong> event and wedding shooters who want a reasoned ranking, not just a reject pile.",
      },
      {
        type: "h2",
        text: "Imagen",
        id: "imagen",
      },
      {
        type: "p",
        html: "<strong>Imagen</strong> is first an AI editing service, and its culling is designed to sit next to that. It recognizes unintentional blinks (while treating some closed eyes, like a kiss, as keepers), groups similar images with a similarity threshold you control, flags out-of-focus and poorly exposed shots, and can <strong>cull to an exact number</strong> or percentage — handy when a contract promises a fixed gallery size.",
      },
      {
        type: "list",
        items: [
          "Windows 10 or later and macOS, on 64-bit machines.",
          "Cloud-based: it doesn't use your CPU or GPU, but it needs an internet connection.",
          "Integrates with Lightroom and uses Lightroom-style keyboard shortcuts.",
          "Culling is a flat-fee add-on to an Imagen editing plan with unlimited culling: $12 a month billed yearly or $18 billed monthly, plus two free culling projects (at the time of writing, November 2026).",
        ],
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> it makes most sense if you already edit with Imagen; as a stand-alone culler the add-on model is less natural. Working in the cloud trades local hardware requirements for upload time. <strong>Best for:</strong> Imagen editing customers who want culling in the same Lightroom pipeline.",
      },
      {
        type: "h2",
        text: "Photoreka and Photoreka Picks",
        id: "photoreka",
      },
      {
        type: "p",
        html: "Here's where Photoreka sits. It doesn't detect blinks or check every face for focus, and its quick tool doesn't read RAW files — by design, because that's the first pass and the four tools above own it. If your Monday problem is turning 4,000 wedding frames into a 600-image gallery, use one of them. Photoreka works on the second pass, and on a different question: <strong>out of photographs that are all usable, which ones are actually your best?</strong> That's the question behind a portfolio, a contest entry, a photobook, a print sale or a year-end review — and it's the one keep/reject culling was never designed to answer.",
      },
      {
        type: "h3",
        text: "Picks: a Ranking Pass on Any Folder",
        id: "photoreka-picks",
      },
      {
        type: "p",
        html: "<a href='/ai_photo_picks/'>Photoreka Picks</a> is the quickest way to run that second pass. Drop up to 5,000 photos in the browser and an AI jury scores every frame on eight artistic criteria — aesthetics, composition, storytelling, originality, message, humor, visual games and spontaneity — writes a one- or two-sentence critique for each, and ranks the set. Switch between juries (overall, street, documentary, landscape, portrait, travel, fine art, plus award juries that only keep photos above a high bar) and the ranking reorders itself. A few hundred photos take a few minutes; 5,000 take under half an hour.",
      },
      {
        type: "list",
        items: [
          "No account and no subscription: €0.013 per photo, VAT included, with a €2.90 minimum per order.",
          "A free trial with 10 of your own photos, critiques included, no card.",
          "Only an 800-pixel thumbnail of each photo is sent; your full-resolution originals stay on your device.",
          "Identical copies are grouped and judged once; the ranking can be exported as CSV.",
          "Thumbnails and results are deleted after 30 days and never used to train AI models.",
          "JPEG, PNG and WebP only, so export RAW files to JPEG first.",
        ],
      },
      {
        type: "h3",
        text: "Photoreka: Scoring a Whole Body of Work",
        id: "photoreka-catalog",
      },
      {
        type: "p",
        html: "The full Photoreka app does the same kind of judgment permanently, across a body of work of up to 50,000 photos. Every photo is scored from 1 to 10 on eight separate artistic criteria — aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity (see <a href='/photo_scoring/'>photo scoring</a>) — so you can sort a catalog by what matters for the project at hand, and combine scores with <a href='/ai_photo_search/'>natural-language search</a>: 'my strongest black-and-white portraits from last summer'. Near-duplicate detection flags over-shot sequences. It runs in the browser on Windows, Mac and Linux, connects to Lightroom Classic through an official plugin as well as Google Photos, Google Drive, Dropbox and local files, analyzes roughly 1,000 photos an hour from compressed previews, and is paid once per batch of photos analyzed, with no subscription.",
      },
      {
        type: "p",
        html: "<strong>What it deliberately leaves out:</strong> blink and eye detection, per-face focus checks, video and editing. That's first-pass territory, and the dedicated cullers do it better. Picks groups only exact copies, not bursts, and analysis happens in the cloud, so you need a connection. The app is sized for the same reason: up to 50,000 photos, because the rankings, the map of your catalog, the pattern reports and the portfolio builder all work across the whole set, and they only mean something when that set is already intentional. Photoreka does the passes that come after the technical one — the reasoning is in <a href='/blog/culling-is-not-editing/'>culling is not editing</a>.",
      },
      {
        type: "quote",
        text: "A culler answers 'can I deliver this frame?'. The question that decides whether a body of work goes anywhere is 'which of these deserve to be seen?'",
      },
      {
        type: "h2",
        text: "Where the Dedicated Cullers Still Win",
        id: "where-dedicated-cullers-win",
      },
      {
        type: "p",
        html: "Fairness requires this section, and it's a long one. For delivery work, Aftershoot, Narrative Select, FilterPixel and Imagen beat Photoreka on almost every axis that matters: they read RAW files directly, catch closed eyes and missed focus face by face, collapse bursts into scenes or groups, write ratings and flags straight into Lightroom Classic or Capture One, and most of them edit too. Aftershoot and Narrative Select do their AI work locally, which matters if uploading a client's wedding is a hard no. And their flat or tiered subscriptions make sense when you shoot every weekend, in a way that paying per photo wouldn't.",
      },
      {
        type: "h2",
        text: "How to Choose",
        id: "how-to-choose",
      },
      {
        type: "list",
        items: [
          "Choose Aftershoot if: you shoot weddings or events, want unlimited offline culling, and would like editing, retouching and client galleries from the same company.",
          "Choose Narrative Select if: you want the AI to assist rather than decide, value face close-ups and scene grouping, and work mostly on a Mac.",
          "Choose FilterPixel if: you want genre-aware ranking with a stated reason for every frame, and don't mind a cloud step on the previews.",
          "Choose Imagen if: you already edit with Imagen and want culling in the same Lightroom pipeline.",
          "Choose Photoreka Picks if: you have a folder of photos that are all usable and need to know which are strongest — for a portfolio, a contest or a book — without an account or a subscription.",
          "Choose Photoreka if: the problem isn't one shoot but a body of work you've already culled — years of keepers — and you want artistic scores you can search, filter and revisit over time.",
          "Use both if: a dedicated culler handles the technical pass on client work, and Photoreka handles the curatorial pass on your own.",
        ],
      },
      {
        type: "cta",
        eyebrow: "Try it on your own photos",
        title: "Rank 10 photos free with Photoreka Picks",
        text: "Eight artistic criteria, a written critique for every frame and a ranking by jury. No account, no card.",
        buttonLabel: "Try it free with 10 photos",
        action: "link",
        href: "https://app.photoreka.com/picks?trial=1",
      },
      {
        type: "p",
        html: "One last note on what culling is for. The tools in this article are extraordinary at removing the frames you'd never show, and every photographer who shoots volume should use one. That's the floor. The harder decision comes after — which ten photographs from a year of shooting actually say something — and no amount of blink detection makes it for you. <strong>Rejecting is a filter. Choosing is the work.</strong>",
      },
    ],
  },
  {
    slug: "aftershoot-pricing-alternatives",
    title:
      "Aftershoot Pricing in 2026: What Each Plan Costs, and the Alternatives Worth a Look",
    seoTitle: "Aftershoot Pricing 2026: Plans From $10/mo, and Is It Worth It?",
    excerpt:
      "Aftershoot replaced its old tiers with modular plans in 2026, and half the reviews online still quote the wrong numbers. What each plan costs today, what that works out to per shoot, when it's clearly worth it — and which alternatives make sense when it isn't.",
    description:
      "Aftershoot costs $10 a month for Select (billed yearly) up to $45 for Complete. Every 2026 plan, the free trial, the real cost per shoot and cheaper alternatives.",
    keywords:
      "aftershoot pricing, aftershoot price, aftershoot cost, aftershoot plans, aftershoot review, is aftershoot worth it, aftershoot free trial, aftershoot alternative, aftershoot alternatives, aftershoot vs narrative select, aftershoot vs imagen, aftershoot vs filterpixel, aftershoot select price, ai culling software price, photo culling software without subscription",
    category: "Comparisons",
    tags: ["Comparisons", "Aftershoot", "AI Culling", "Pricing"],
    coverImage: "/blog/aftershoot_pricing_alternatives.png",
    publishedAt: "2026-11-17",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "If you searched for <strong>Aftershoot's price</strong>, you probably found three different answers. There's a reason: on May 28, 2026 Aftershoot retired its old Selects, Essentials, Pro and Max tiers and replaced them with modular plans. You now pay for the tools you use — culling, editing, retouching — one by one or bundled, and a lot of reviews still quote the old numbers.",
      },
      {
        type: "p",
        html: "This article lays out what Aftershoot costs today, what that works out to per shoot, when it's clearly worth the money, and which alternatives make sense when it isn't — including the ones that don't charge monthly at all. Prices were checked on each vendor's own site in November 2026. They change often, and November is promotion season, so confirm before you buy. One disclosure: we make Photoreka, which appears further down. It is not a replacement for Aftershoot's first-pass cull, and we say exactly where it fits.",
      },
      {
        type: "callout",
        variant: "info",
        title: "The short version",
        html: "Aftershoot's AI culling plan, <strong>Select</strong>, costs <strong>$10 a month billed yearly ($120)</strong> or $15 month to month, with unlimited photos. Culling, editing and retouching together cost <strong>$45 a month billed yearly ($540)</strong> as Complete. The trial is 30 days with no card. If you shoot most weekends, that's hard to beat. If you shoot a handful of times a year, or what you need is to choose your strongest photos rather than clear out the failed ones, read on.",
      },
      {
        type: "h2",
        text: "Aftershoot Pricing in 2026",
        id: "aftershoot-pricing",
      },
      {
        type: "p",
        html: "Aftershoot is now three modules. <strong>Select</strong> is the AI culling most people know it for. <strong>Edit</strong> applies AI profiles that learn your editing style. <strong>Retouch</strong> handles skin, blemishes and stray hairs. You can buy any one, any pair, or all three.",
      },
      {
        type: "list",
        items: [
          "Select (AI culling): $10 a month billed yearly ($120 a year), or $15 billed monthly.",
          "Retouch: $20 a month billed yearly ($240 a year), or $25 billed monthly.",
          "Edit: $30 a month billed yearly ($360 a year), or $35 billed monthly.",
          "Select + Retouch: $30 a month billed yearly ($360 a year), or $40 billed monthly.",
          "Select + Edit: $40 a month billed yearly ($480 a year), or $50 billed monthly.",
          "Edit + Retouch: $50 a month billed yearly ($600 a year), or $60 billed monthly.",
          "Complete (all three): $45 a month billed yearly ($540 a year), or $55 billed monthly. Aftershoot puts this at 25% less than buying the modules separately.",
        ],
      },
      {
        type: "p",
        html: "Every plan is <strong>unlimited</strong>: no credits, no per-photo charges and no cap on shoots. Client galleries are a separate product, with a free Starter tier (10 GB of photos) and paid tiers at $15 and $30 a month billed yearly for 500 GB and unlimited storage.",
      },
      {
        type: "h3",
        text: "What the Price Table Doesn't Tell You",
        id: "aftershoot-fine-print",
      },
      {
        type: "list",
        items: [
          "The free trial lasts 30 days, gives full access and asks for no credit card.",
          "You can pause a subscription once a year for up to three months, which helps if your season has a quiet stretch.",
          "Cancelling Select loses nothing. Cancelling Edit or Retouch deletes your custom AI profiles when the plan ends, unless you pay $4 a month to keep them.",
          "It runs locally on Windows and macOS and works offline. That means your computer does the work: Aftershoot lists 8 GB of RAM as the minimum and warns that previews and retouching may be unreliable on Intel integrated graphics or with less than 2 GB of video memory.",
          "Selections go to Lightroom Classic, Lightroom, Capture One, Photoshop, Photo Mechanic and Bridge.",
        ],
      },
      {
        type: "h2",
        text: "What Aftershoot Really Costs Per Shoot",
        id: "aftershoot-cost-per-shoot",
      },
      {
        type: "p",
        html: "A flat fee has no price per shoot until you divide it by your calendar. Taking Select on the yearly plan, at $120:",
      },
      {
        type: "list",
        items: [
          "40 weddings a year: $3 a shoot.",
          "12 shoots a year: $10 a shoot.",
          "4 shoots a year: $30 a shoot on the yearly plan — or $15 a shoot if you pay monthly and only in the months you work.",
        ],
      },
      {
        type: "p",
        html: "The same sum for Complete, at $540 a year, gives $13.50 a wedding at 40 weddings and $45 a shoot at 12. For a working wedding photographer, that is one of the cheapest lines in the business — set it against the evenings it gives back. The price only starts to hurt in two cases: <strong>low volume</strong>, where a yearly plan sits idle most of the time, and <strong>unused modules</strong>, where you pay for editing or retouching you still do by hand. So buy the module, not the bundle, until you know you'll use the rest.",
      },
      {
        type: "h2",
        text: "Is Aftershoot Worth It?",
        id: "is-aftershoot-worth-it",
      },
      {
        type: "p",
        html: "For high-volume delivery work — weddings, events, sessions — yes, and comfortably. It reads RAW files, flags closed eyes and missed focus, groups duplicates, lets you cull down to a target number, and does all of it offline with no meter running. We compare its features against the rest of the category in <a href='/blog/best-ai-culling-software/'>the best AI culling software</a>. It is a weaker fit in four situations:",
      },
      {
        type: "list",
        items: [
          "You shoot a few times a year, so a subscription spends most months unused.",
          "You already pay for Lightroom Classic, whose own Assisted Culling now covers the basics.",
          "Your computer is older. Local AI is free of upload time but not of hardware requirements.",
          "Your problem isn't removing bad frames but choosing among good ones — for a portfolio, a contest or a book. Aftershoot picks the best frame of a moment, not the strongest photographs of a year.",
        ],
      },
      {
        type: "h2",
        text: "Aftershoot Alternatives, by How They Charge",
        id: "aftershoot-alternatives",
      },
      {
        type: "p",
        html: "The alternatives differ less in what they detect than in how they bill. That's the useful way to compare them if price is what brought you here.",
      },
      {
        type: "h3",
        text: "Lightroom Classic Assisted Culling: Already Paid For",
        id: "lightroom-classic-assisted-culling",
      },
      {
        type: "p",
        html: "Adobe added <strong>Assisted Culling</strong> to Lightroom Classic, and it left early access in mid-2026. It's included in the Lightroom subscription at no extra charge, runs inside the catalog you already use, and filters a shoot by subject focus, eye focus and open eyes. <strong>Limits:</strong> it's a set of filters rather than a full culling workflow, and it is built around faces — photographers on Adobe's own forums report it does little for subjects that aren't people. <strong>Best for:</strong> portrait and event photographers already in Lightroom Classic who want a first pass without another bill.",
      },
      {
        type: "h3",
        text: "Narrative Select: The Closest Like-for-Like",
        id: "narrative-select",
      },
      {
        type: "p",
        html: "<strong>Narrative Select</strong> matches Aftershoot's entry price almost to the dollar: Lite is $15 a month, or $10 a month billed yearly. Standard is $29 ($20 billed yearly), Premium $59 ($40) and Ultra $79 ($60). Every plan includes unlimited projects and images; the tiers differ in features, seats and AI presets, and new accounts get a free trial of Ultra with no credit card. Its philosophy is that the AI assists and you decide, with scene grouping and face close-ups to speed up your own judgment. <strong>Limits:</strong> check which assessments your tier includes before comparing it with Aftershoot's Select, and note that some features arrive on Mac first. <strong>Best for:</strong> photographers who want to keep the final call, especially on a Mac.",
      },
      {
        type: "h3",
        text: "FilterPixel: A Subscription With a Yearly Allowance",
        id: "filterpixel",
      },
      {
        type: "p",
        html: "<strong>FilterPixel</strong> sits between a flat fee and metered use. Every plan has unlimited basic culling, plus a yearly allowance of <strong>DeepCull</strong> shoots, its genre-aware ranking mode: 20 on Standard, 70 on Pro and 140 on Studio, each covering up to 5,500 photos. Extra shoots are $7.99 each and don't expire. When we checked in November 2026 its pricing page showed Standard at $90 for the year, while FilterPixel's own guides list $14.99 a month billed yearly, so treat the lower figure as a possible promotion. You can try three DeepCull shoots free without a card. <strong>Limits:</strong> DeepCull analyses previews in the cloud, and a busy season can outrun the allowance. <strong>Best for:</strong> photographers with a predictable number of shoots who want a reason attached to every pick.",
      },
      {
        type: "h3",
        text: "Imagen: Culling as an Add-On",
        id: "imagen",
      },
      {
        type: "p",
        html: "<strong>Imagen</strong> sells culling as a flat add-on with unlimited use: $12 a month billed yearly ($144), or $18 billed monthly. The catch is the word add-on — you need an Imagen editing plan underneath it. Pay-as-you-go editing starts at $0.05 a photo with a $7 monthly base fee, which the culling add-on covers, and culling is included in the Limitless plan at $129 a month billed yearly. Every account gets two culling projects free. <strong>Limits:</strong> it's cloud-based, so it needs a connection, and it makes most sense inside Imagen's editing pipeline. <strong>Best for:</strong> photographers who already edit with Imagen.",
      },
      {
        type: "h3",
        text: "Photoreka Picks: Pay Per Photo, for a Different Job",
        id: "photoreka-picks",
      },
      {
        type: "p",
        html: "Here is where we fit, and where we don't. <a href='/ai_photo_picks/'>Photoreka Picks</a> does not detect blinks, check focus face by face or read RAW files. It is not a first-pass culler and won't replace Aftershoot on a wedding. It does the pass that comes after: you drop in photos that are all usable, and an AI jury scores each one on eight artistic criteria, writes a short critique and ranks the set. That's the question behind a portfolio, a <a href='/photo-contests/'>contest entry</a> or a book — the one we separate from culling in <a href='/blog/culling-is-not-editing/'>culling is not editing</a>.",
      },
      {
        type: "list",
        items: [
          "No account and no subscription: €0.013 per photo, VAT included, with a €2.90 minimum per order.",
          "A free trial with 10 of your own photos, critiques included, no card.",
          "Only an 800-pixel thumbnail of each photo is sent; your full-resolution originals stay on your device.",
          "Thumbnails and results are deleted after 30 days and never used to train AI models.",
          "JPEG, PNG and WebP only, up to 5,000 photos per order.",
        ],
      },
      {
        type: "p",
        html: "The arithmetic shows both the fit and the limit. Ranking 300 keepers costs €3.90; 1,000 cost €13; and a month in which you rank nothing costs nothing. Run it the other way and 4,000 unculled wedding frames would cost €52, for a job Picks isn't built to do. <strong>Per-photo pricing suits the shortlist, not the card dump.</strong> If the shortlist is a whole body of work rather than one folder, the full Photoreka app does the same scoring across a catalog and is also paid once per batch of photos, with no subscription — see <a href='/ai_photo_culling/'>AI photo culling for your keepers</a>.",
      },
      {
        type: "h2",
        text: "Flat Fee, Allowance or Per Photo: Which Model Fits You",
        id: "pricing-models",
      },
      {
        type: "list",
        items: [
          "Unlimited flat fee (Aftershoot, Narrative Select, Imagen's add-on): the cost per shoot falls with every job, so it rewards volume and punishes idle months.",
          "Subscription with an allowance (FilterPixel): cheaper if your year fits inside the allowance, with a known price for each shoot beyond it.",
          "Included in software you already pay for (Lightroom Classic): no new cost, fewer features.",
          "Per photo with no subscription (Photoreka Picks): right for occasional use and small, already-selected sets; wrong for bulk rejection.",
        ],
      },
      {
        type: "quote",
        text: "A subscription is a bet on your own calendar. Before comparing features, count how many times last year you would actually have opened the app.",
      },
      {
        type: "h2",
        text: "How to Choose",
        id: "how-to-choose",
      },
      {
        type: "list",
        items: [
          "Choose Aftershoot Select if: you shoot weddings or events regularly and want unlimited, offline culling for about the price of a streaming service.",
          "Choose Aftershoot Complete if: you'd use AI editing and retouching on most jobs too. Otherwise start with the module you need.",
          "Pay Aftershoot monthly, or use its yearly pause, if: your work is seasonal.",
          "Choose Lightroom Classic's Assisted Culling if: you already subscribe to Lightroom, shoot mostly people, and want a basic first pass at no extra cost.",
          "Choose Narrative Select if: you want the AI to assist rather than decide, at a similar entry price.",
          "Choose FilterPixel if: you shoot a predictable number of jobs a year and value a stated reason for each pick.",
          "Choose Imagen if: you already edit with Imagen.",
          "Choose Photoreka Picks if: the culling is done and the open question is which of your good photos are the best — and you'd rather pay a few euros once than add a subscription.",
          "Use both if: a culler handles the technical pass on client work and Picks handles the selection for your portfolio or a contest.",
        ],
      },
      {
        type: "cta",
        eyebrow: "No subscription to cancel",
        title: "Rank 10 photos free with Photoreka Picks",
        text: "Eight artistic criteria, a written critique for every frame and a ranking by jury. No account, no card.",
        buttonLabel: "Try it free with 10 photos",
        action: "link",
        href: "https://app.photoreka.com/picks?trial=1",
      },
      {
        type: "p",
        html: "One last note. Aftershoot's new pricing is fairer than the old tiers: you can finally pay for culling alone, and at $10 a month it's a small price for anyone who shoots every week. The question worth asking isn't whether it's cheap, but whether its job is the one you need done. <strong>Pay monthly for the work you do every week. Pay per use for the decisions you make a few times a year.</strong>",
      },
    ],
  },
  {
    slug: "best-ai-photo-organizer",
    title: "The Best AI Photo Organizers for Photographers in 2026",
    excerpt:
      "Excire Foto, Peakto, Mylio, Lightroom, Google Photos, digiKam, Immich, PhotoPrism and Photoreka all call themselves AI photo organizers — and they solve different problems. An honest guide to what each one actually does, where it stops, and who it's for.",
    description:
      "Honest 2026 comparison of AI photo organizers for photographers: Excire Foto, Peakto, Mylio, Lightroom, Google Photos, digiKam, Immich, PhotoPrism and Photoreka.",
    keywords:
      "ai photo organizer, best ai photo organizer, photo organizer ai, ai photo sorting, ai photo sorter, ai photo sorter alternative, ai photo organizer windows, ai photo management software, best photo organizer for photographers, excire foto alternative, peakto alternative, mylio alternative, lightroom ai search, google photos ask photos, immich vs photoprism, digikam ai, ai photo organizer without subscription",
    category: "Comparisons",
    tags: ["Comparisons", "AI Photo Organizer", "Photo Curation", "Photo Management"],
    coverImage: "/blog/ai_photo_organizers.png",
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-11",
    readingMinutes: 11,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Search for an <strong>AI photo organizer</strong> and you get a list that mixes very different things: cloud backups with a clever search box, desktop catalogs with face recognition, self-hosted servers, and a few tools that try to tell you which pictures are actually good. They all wear the same label, and they solve different problems. Picking the wrong one usually means migrating a library into something that answers a question you weren't asking.",
      },
      {
        type: "p",
        html: "This guide compares the tools we think a working photographer should consider in 2026, for what they actually do today. One disclosure up front: we make Photoreka, an <a href='/ai_photo_organizer/'>AI photo organizer</a> that is on the list. We've tried to describe every tool — ours included — by its real strengths and its real limits, and we checked competitor details against their official sites at the time of writing (November 2026). Prices and features move fast, so confirm before you buy.",
      },
      {
        type: "h2",
        text: "Three Jobs Hiding Behind One Label",
        id: "three-jobs",
      },
      {
        type: "p",
        html: "Almost every tool here does some mix of three jobs, and the mix is what really separates them:",
      },
      {
        type: "list",
        items: [
          "Keeping: where the files live, how they sync between devices, how they're backed up. Google Photos, Mylio and the self-hosted servers are strongest here.",
          "Finding: getting back to a photo you never tagged — search by content or description, faces, places, duplicates. Most tools now do some of this.",
          "Judging: telling you which frames are strongest and how they work together. Few tools attempt it, and they define 'best' very differently.",
        ],
      },
      {
        type: "p",
        html: "Decide which of the three is actually hurting before you compare feature lists. A great keeper won't fix a judging problem, and a great judge won't back up your archive.",
      },
      {
        type: "h2",
        text: "The Short Version",
        id: "short-version",
      },
      {
        type: "list",
        items: [
          "Excire Foto: a local desktop app for Windows and Mac with AI keywords, faces, duplicates and best-shot selection, sold as a one-time license.",
          "Peakto: a Mac app that unifies Lightroom, Capture One, Apple Photos and plain folders into one local, searchable view.",
          "Mylio Photos: keeps your files on your own devices and syncs them peer-to-peer across Windows, Mac, iOS and Android.",
          "Adobe Lightroom: natural-language search arrived in Lightroom Desktop and Web in 2026, at full strength only for photos in Adobe's cloud.",
          "Google Photos: the most convenient everyday search and the Ask Photos assistant, if you're happy to upload everything to Google.",
          "digiKam: a free, open-source, offline catalog for Windows, Mac and Linux with faces, auto-tags and a technical quality scanner.",
          "Immich and PhotoPrism: self-hosted, open-source libraries with semantic search and faces, for people willing to run a server.",
          "Photoreka: a browser-based layer on top of the storage you already have, built for the photos you kept — search by description, artistic scoring and sequencing for a body of work of up to 50,000 photos.",
        ],
      },
      {
        type: "h2",
        text: "1. Excire Foto",
        id: "excire-foto",
      },
      {
        type: "p",
        html: "<strong>Excire Foto</strong> (currently Excire Foto 2027) is a standalone photo and video manager for Windows and macOS, and its defining choice is that <strong>everything runs locally</strong>: the AI analyzes your photos on your own computer, and Excire states it doesn't use a cloud at all. On top of that sits one of the broadest AI toolkits in this list — automatic keywording, free-text content search, face search (including by age group and expression), duplicate removal, and a 'find your best shots' selection that weighs aesthetics, sharpness and facial expressions, with a survey view and automatic grouping by people, scene or sequence to speed up culling.",
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> it's a desktop catalog, so the library lives on one computer and you work where that computer is. Its idea of a 'best shot' blends aesthetics with technical signals like sharpness and open eyes — very useful for culling a shoot, less so for deciding which frames carry a body of work. <strong>Pricing:</strong> a one-time license with no subscription; major version upgrades are paid, with a discount for existing customers. If you live in Lightroom Classic, the same company sells <strong>Excire Search</strong>, a plugin that brings its search and culling into Lightroom.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> photographers who want serious AI organization on Windows or Mac, completely offline, paid once.",
      },
      {
        type: "h2",
        text: "2. Peakto",
        id: "peakto",
      },
      {
        type: "p",
        html: "<strong>Peakto</strong>, by the French developer CYME, solves fragmentation. It's a native Mac app that indexes Lightroom, Capture One, Luminar Neo, Apple Photos, Aperture and plain folders into a single view without moving your originals, then adds natural-language search, face tagging, color analysis and keyword suggestions — with the AI running locally on your Mac. It also takes video seriously, with tools aimed at editors, and a web app now lets you reach your library from any browser.",
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> the engine is a Mac app. The browser access is a window onto a library indexed on a Mac, not a Windows or Linux version of Peakto. <strong>Pricing:</strong> at the time of writing (November 2026), subscription plans billed monthly, yearly or every two years, plus a Standard lifetime license; higher tiers add collaboration features. We compared the two tools in detail in <a href='/blog/peakto-alternative-windows/'>Peakto vs Photoreka</a>.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> Mac photographers whose work is scattered across several catalogs and editing apps, and creators who need the same tool for stills and footage.",
      },
      {
        type: "h2",
        text: "3. Mylio Photos",
        id: "mylio-photos",
      },
      {
        type: "p",
        html: "<strong>Mylio Photos</strong> is built on a different idea: your library should live on your own devices and follow you between them. It runs on Windows, macOS, iOS and Android, syncs peer-to-peer between your devices with no cloud upload required, and lets you decide where files are stored — locally, on external drives, or in its optional encrypted cloud. The AI side covers offline face recognition, search that needs no tagging, duplicate removal, and help rating and tagging photos faster.",
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> Mylio's AI is aimed at finding and tidying a lifetime of photos, videos and documents, not at judging photographs as work; it doesn't score images artistically. <strong>Pricing:</strong> you can start for free, and the full feature set sits on paid personal plans (individual or family), so check the current price on its site.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> photographers who want one library across computer and phone without handing it to a big cloud provider.",
      },
      {
        type: "h2",
        text: "4. Adobe Lightroom",
        id: "adobe-lightroom",
      },
      {
        type: "p",
        html: "If you already pay for Adobe's Photography plan, check this one first. In 2026 <strong>Lightroom</strong> — the cloud-based Desktop and Web apps, not Lightroom Classic — gained <strong>natural-language search</strong>: describe a scene and it returns matching photos you never tagged. Lightroom Classic and Lightroom Desktop also have <strong>Assisted Culling</strong>, which scores subject and eye focus and flags exposure problems across a whole batch.",
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> the full visual search needs your photos in Adobe's cloud; on local photos, search is limited to the metadata stored in the files. Lightroom Classic, still where many professionals keep their catalog, doesn't get the new search at all. And culling here means rejecting technical failures, not ranking what's left. <strong>Pricing:</strong> part of an Adobe Creative Cloud subscription. Lightroom Classic users can fill the search gap with a plugin: Excire Search, or our own <a href='/lightroom_search_plugin/'>Lightroom Classic plugin</a>.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> photographers already editing in Lightroom Desktop with their library synced to Adobe's cloud.",
      },
      {
        type: "h2",
        text: "5. Google Photos",
        id: "google-photos",
      },
      {
        type: "p",
        html: "<strong>Google Photos</strong> has the most polished everyday search of any tool here: type what you remember and it usually finds it, across people, places, things and text inside images. Its <strong>Ask Photos</strong> assistant, powered by Gemini, lets you ask questions about your library in plain conversation. It expanded to more than 100 countries in late 2025, but availability still depends on your country and language.",
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> Google Photos is storage first — anything you want to search has to be uploaded to Google, which is a non-starter for some photographers and impractical for large RAW archives. It's designed around memories (people, trips, highlights) rather than bodies of work, and it won't tell you which frames are your strongest. <strong>Pricing:</strong> 15 GB of free storage shared with your Google account, then a paid Google One plan for more.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> personal and family photos, and photographers who already back up to Google and want effortless search. Photoreka can import from Google Photos if you'd like to curate on top of it.",
      },
      {
        type: "h2",
        text: "6. digiKam",
        id: "digikam",
      },
      {
        type: "p",
        html: "<strong>digiKam</strong> is the long-standing open-source answer: free, offline and native on Windows, macOS and Linux, with a real database, RAW and video support, face recognition, AI auto-tagging, and an Image Quality Scanner that flags blur, noise and bad exposure. The latest stable release at the time of writing is 9.1 (June 2026), and a natural-language search powered by a local LLM is on its way in 9.2 — it turns your sentence into metadata filters rather than looking at the images themselves.",
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> its intelligence lives in metadata — tags, labels and fields — and its quality checks are technical rather than artistic. It's powerful and dense, with a real learning curve. Our <a href='/blog/digikam-vs-photoreka/'>digiKam vs Photoreka</a> comparison goes deeper. <strong>Pricing:</strong> free.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> photographers who want a free, offline, vendor-free catalog and are willing to invest time in learning it.",
      },
      {
        type: "h2",
        text: "7. Immich and PhotoPrism (Self-Hosted)",
        id: "immich-photoprism",
      },
      {
        type: "p",
        html: "If you'd rather run your own Google Photos, these are the two serious options. <strong>Immich</strong> is open source (AGPL), with mobile apps for Android and iOS, CLIP-based smart search for freeform descriptions, face recognition, and search by text inside images, location, camera and more. <strong>PhotoPrism</strong> is also open source and browser-based, with AI labels, face recognition and — more recently — captions generated through Ollama or the OpenAI API; its Community edition is free, with paid memberships for extra features.",
      },
      {
        type: "p",
        html: "<strong>Limits:</strong> you're the operator — a server, storage, updates, backups you actually test, and enough memory for the machine-learning side. Both are built around memories and household libraries rather than portfolios, and neither scores photos as artwork. More in <a href='/blog/photoprism-vs-photoreka/'>PhotoPrism vs Photoreka</a>. <strong>Pricing:</strong> the software is free; you pay in hardware and time.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> technically comfortable photographers who want full ownership and a private library on every device.",
      },
      {
        type: "h2",
        text: "8. Photoreka",
        id: "photoreka",
      },
      {
        type: "p",
        html: "<strong>Photoreka</strong> is our tool, so read this section with that in mind. It isn't a place to store photos. It's a browser-based layer that analyzes the library you already have — from local folders, Google Photos, Google Drive, Dropbox, or Lightroom Classic through an official plugin — and it works from compressed previews, so your originals stay exactly where they are. It runs the same way on Windows, macOS and Linux, with nothing to install.",
      },
      {
        type: "p",
        html: "What it adds is <strong>finding and judging</strong>. Its <a href='/ai_photo_search/'>AI image finder</a> works against the image itself, in three modes (Broad, Adaptive and Precise) with no query length limit. Every photo is <a href='/photo_scoring/'>scored</a> from 1 to 10 on eight artistic criteria — aesthetic quality, composition, storytelling, originality and more — kept separate, so you can rank the same catalog differently for a gallery submission than for a client pitch. You also get automatic tags, near-duplicate detection, a 2D/3D map that groups the whole library by visual similarity, and a world map that uses AI to estimate where photos without GPS were taken.",
      },
      {
        type: "p",
        html: "<strong>What it isn't:</strong> a backup, a video library or a people manager — there's no face recognition, and the analysis happens in the cloud, so it isn't for anyone who needs everything offline. It's sized on purpose for a body of work of up to 50,000 photos: the frames you kept, not every snapshot you took. That's what lets it judge, map and sequence the set as a whole instead of just indexing it; we explain the choice in <a href='/blog/culling-is-not-editing/'>culling is not editing</a>. <strong>Pricing:</strong> no subscription; you pay once per batch of photos analyzed. At the time of writing (November 2026), 500 photos cost €9.90, 2,500 cost €36 and 10,000 cost €89, and new accounts get 100 photos and 500 credits free. If you only want an AI jury to rank one folder, <a href='/ai_photo_picks/'>Photoreka Picks</a> does that without an account.",
      },
      {
        type: "p",
        html: "<strong>Best for:</strong> photographers whose files are already stored somewhere and whose real problem is finding photos by what's in them and deciding which ones are worth showing.",
      },
      {
        type: "h2",
        text: "How to Choose",
        id: "how-to-choose",
      },
      {
        type: "p",
        html: "Start from the job, not from the feature list:",
      },
      {
        type: "list",
        items: [
          "Choose Excire Foto if: you want strong AI organization on Windows or Mac, everything offline, paid once.",
          "Choose Peakto if: you're on a Mac and your photos and videos are scattered across Lightroom, Capture One and Apple Photos.",
          "Choose Mylio Photos if: you want one library across your computer and phone, stored on your own devices.",
          "Choose Lightroom if: you already work in Lightroom Desktop with your photos synced to Adobe's cloud.",
          "Choose Google Photos if: convenience matters most and uploading everything to Google is fine with you.",
          "Choose digiKam if: you want free, open source and offline, and you'll put in the time to learn it.",
          "Choose Immich or PhotoPrism if: you want to own the whole stack and you're comfortable running a server.",
          "Choose Photoreka if: storage is already solved and what you need is to search by description and score your work artistically, on any operating system, without a subscription.",
        ],
      },
      {
        type: "p",
        html: "Plenty of photographers end up with two: one tool that <em>keeps</em> the archive and one that helps them <em>judge</em> it. That isn't indecision — those really are different jobs, done at different moments: the keeper holds everything you shot, the judge works on what you decided to keep. The tools that try to do both usually do one of them better.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Organizing drawings, not photos?",
        html: "Every tool on this list is built around photographs. If your archive is illustration, comics or concept art, look at <a href='https://www.pictoreka.com/'>Pictoreka</a>, our sister app: it keeps your own work and the references you collect apart, finds any piece by description and ranks your work for picture books, editorial, covers, comics or concept art.",
      },
      {
        type: "cta",
        eyebrow: "See it on a real archive",
        title: "Try Photoreka's demo — nothing to install",
        text: "Semantic search, artistic scores, and the 3D Atlas on a real catalog, straight from the browser.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "One last note. 'AI photo organizer' has become a label for everything from a backup service to a culling assistant, and the best tool on this list for someone else can be the wrong one for you. Ask which of the three jobs is actually hurting — keeping, finding or judging — and the shortlist usually writes itself. Organization is the floor. <strong>Curation is the point.</strong>",
      },
    ],
  },
  {
    slug: "excire-search-vs-photoreka",
    title: "Lightroom Classic AI Search: Excire Search vs Photoreka Compared",
    excerpt:
      "Lightroom Classic still can't find a photo you never keyworded, and Adobe's natural-language search only lives in the cloud-based Lightroom app. Two plugins fill the gap: Excire Search and Photoreka. An honest look at what each one does inside Classic — and where each one stops.",
    description:
      "An honest comparison of Excire Search and Photoreka for AI search in Lightroom Classic: prompt search vs three search modes, keywords written to the catalog vs a curation layer, local processing vs cloud analysis from previews, culling vs artistic scoring.",
    keywords:
      "lightroom ai search, lightroom classic ai search, lightroom ai plugin, lightroom classic natural language search, nlp lightroom, how to search in lightroom classic, excire search alternative, excire search vs photoreka, photoreka vs excire, excire foto alternative, lightroom semantic search plugin, ai photo search lightroom classic",
    category: "Comparisons",
    tags: ["Comparisons", "Excire", "Lightroom Classic", "AI Photo Search"],
    coverImage: "/blog/excire_vs_photoreka.png",
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-05",
    readingMinutes: 9,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "If you've ever typed into Lightroom Classic's search bar and found nothing, you already know the rule: <strong>Classic can only find what someone wrote down</strong>. Keywords, captions, ratings, camera, date. The frame you remember as 'the girl with the red umbrella crossing in the rain' is invisible unless you keyworded it exactly that way years ago — and almost nobody did.",
      },
      {
        type: "p",
        html: "There are now two serious ways to fix that without leaving Classic: <strong>Excire Search</strong>, the long-standing AI plugin from Excire, and Photoreka's <a href='/lightroom_search_plugin/'>Lightroom Classic plugin</a>. They solve overlapping problems from very different starting points. This is an honest comparison of both — written by one of them, so we've tried to be especially careful with the other's strengths. First, though, the question most people actually search for.",
      },
      {
        type: "h2",
        text: "Can Lightroom Classic Search Photos by Description?",
        id: "can-lightroom-classic-search-by-description",
      },
      {
        type: "p",
        html: "Not natively, at the time of writing (November 2026). Lightroom Classic's search is the Library Filter bar — Text, Attribute and Metadata filters — plus keywords, Smart Collections and the People view, which uses face recognition to group the people you've named. It's precise and fast over whatever metadata exists. What it can't do is look at the pixels and match them to a sentence. Adobe keeps adding AI elsewhere in Classic: Assisted Culling scores open eyes and sharpness, and version 15.4 (June 2026) added automatic duplicate detection. Search by description isn't among those additions.",
      },
      {
        type: "p",
        html: "Adobe does have natural-language search — in <strong>Lightroom</strong>, the cloud-based app, not in Classic. Adobe's own tutorial shows queries like 'a man with an umbrella looking at a painting in a museum' or 'golden hour light on the water', and the release notes for the April 2026 desktop version (9.3) list natural-language search as a new feature. If your library already lives in Adobe's cloud ecosystem, try that first. If it lives in a Classic catalog, the answer today is a plugin.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "The short answer",
        html: "<strong>Lightroom Classic:</strong> keywords, filters and faces — no search by description. <strong>Lightroom (cloud):</strong> natural-language search on the photos in your cloud library. <strong>Lightroom Classic with a plugin:</strong> Excire Search or Photoreka, compared below.",
      },
      {
        type: "h2",
        text: "What Excire Search Does Well",
        id: "what-excire-search-does-well",
      },
      {
        type: "p",
        html: "An honest comparison starts here. <strong>Excire Search 2026</strong> is a mature, well-designed plugin that turns Lightroom Classic into something much closer to a modern, AI-indexed library. According to Excire, it offers prompt search ('backlit portrait', 'child in snow'), one-click similarity search, people search, duplicate and near-duplicate detection, automatic tagging that is <strong>written directly into your Lightroom catalog fields</strong>, aesthetic ratings to surface your best shots, AI-assisted culling that groups a shoot by scenes and people, automatic focus checking on faces, and — new in the 2026 version — video support. Everything runs locally on your computer, with no cloud involved at all.",
      },
      {
        type: "p",
        html: "It's also a straightforward purchase: a one-time license valid on both Mac and Windows, no subscription, with a 14-day trial. It requires Lightroom Classic 14 or newer and runs on macOS 11 or later and on Windows 10 and 11. For photographers who don't use Lightroom Classic, the same company sells <strong>Excire Foto</strong>, a standalone app.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Who should just use Excire Search",
        html: "If you want AI search and culling that lives entirely inside Lightroom Classic, works offline, never sends a pixel anywhere, and leaves real keywords behind in your catalog — and your daily problem is <em>finding and culling shoots</em>, especially weddings, events or anything with people — Excire Search is a very good answer. Nothing in this article argues otherwise.",
      },
      {
        type: "h2",
        text: "Where the Walls Are",
        id: "where-the-walls-are",
      },
      {
        type: "p",
        html: "Excire's design goal is a smarter Lightroom catalog. That's its strength, and it also sets its limits: what it understands about a photo ends up as tags, ratings, groups and filters inside Classic. A few consequences follow from that.",
      },
      {
        type: "list",
        items: [
          "Keywords are a vocabulary, and vocabularies have edges. Automatic tagging is excellent for 'beach', 'dog' or 'portrait'. It will never write 'the quiet tension just before the gesture lands', because that isn't a keyword — even though it's exactly what you'll remember.",
          "Long descriptions are undocumented territory. Excire's examples are short phrases, and it doesn't publish which model powers its prompt search or how it handles long, multi-condition descriptions. If you tend to remember photos in full sentences, test exactly that during the trial.",
          "Culling is built around the shoot. Grouping by scenes and people, checking face sharpness, picking the best frame of a sequence — that's what a wedding or event workflow needs. It says much less about which photographs, across ten years of work, actually belong together.",
          "It stays inside Lightroom Classic. Photos in Google Photos, Dropbox or a folder outside the catalog are out of reach unless you also buy Excire Foto, which is a separate app.",
          "It stops at finding. There's no sequencing, no portfolio building, no conversation about a body of work and no view of the whole archive at once.",
        ],
      },
      {
        type: "h2",
        text: "Photoreka's Different Starting Point",
        id: "photorekas-different-starting-point",
      },
      {
        type: "p",
        html: "Photoreka's plugin isn't trying to be a better Lightroom catalog. It's a bridge from your catalog to a curation platform that sits on top of it.<br /><br /><strong>1. Search by meaning, with a mode for each kind of question.</strong> Every photo becomes an embedding — a numerical description of composition, light, palette, subject and mood. You search it in three modes: <strong>Broad</strong> for moods and styles, <strong>Adaptive</strong> for cultural references like 'Blade Runner-inspired', and <strong>Precise</strong>, which verifies each candidate against your conditions instead of just ranking by similarity. There's no query length limit.<br /><br /><strong>2. Your catalog stays exactly as it is.</strong> The plugin reads your catalog and never modifies your originals, your collections or your metadata. It sends small previews and metadata to Photoreka for analysis in the cloud; your full-resolution files never leave your computer.<br /><br /><strong>3. Finding is step one.</strong> From Lightroom you can send photos to Photoreka in one click and keep going: artistic scoring, a 3D map of your whole catalog, portfolio sequencing, and an assistant you can talk to about your work.",
      },
      {
        type: "quote",
        text: "Excire Search makes Lightroom Classic better at answering 'where is that photo?'. Photoreka is built for the question that comes after: 'which of these matter — and in what order?'",
      },
      {
        type: "h2",
        text: "Feature by Feature",
        id: "feature-by-feature",
      },
      {
        type: "h3",
        text: "Search",
        id: "search",
      },
      {
        type: "p",
        html: "Both plugins search by visual content without needing keywords first. Excire combines prompt search with similarity search and people search, all inside the Lightroom interface. Photoreka's <a href='/ai_photo_search/'>AI photo search</a> adds the three explicit modes described above, accepts descriptions of any length, and lets you use any photo as a query to find visually similar ones. The difference shows most with specific, multi-part memories — 'two people on a bench, one looking away, late light' — where Precise mode checks each condition instead of returning whatever is closest.",
      },
      {
        type: "p",
        html: "Where Excire is clearly ahead is <strong>people</strong>. Photoreka doesn't do face recognition, so 'every photo of my sister' is a job for Excire, or for Lightroom Classic's own People view.",
      },
      {
        type: "h3",
        text: "Keywords and Your Catalog",
        id: "keywords-and-your-catalog",
      },
      {
        type: "p",
        html: "This is the most practical difference between the two. Excire writes its tags into your Lightroom catalog fields, so they work with Classic's own filters and travel with your catalog. Photoreka deliberately doesn't touch your catalog metadata: its analysis lives in Photoreka, and the plugin brings search results back into Lightroom. If you want AI keywords permanently stored inside your catalog, Excire is the tool for that.",
      },
      {
        type: "h3",
        text: "Culling vs. Artistic Scoring",
        id: "culling-vs-scoring",
      },
      {
        type: "p",
        html: "Excire's culling, aesthetic ratings and face-sharpness checks are designed to get you from a full card to a clean selection quickly — and Lightroom Classic's own Assisted Culling now covers part of that ground too. Photoreka's <a href='/photo_scoring/'>scoring</a> answers a different question. It scores every photo from 1 to 10 on eight separate artistic criteria — aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity, with subject clarity and commercial intent taking two of those places in the commercial profile — and lets you sort by any one of them. It doesn't check sharpness at all: a motion-blurred street frame with real energy can rank high on storytelling while it would fail a culler's focus check, which is how editors actually choose. Both tools detect duplicates.",
      },
      {
        type: "h3",
        text: "Seeing the Whole Catalog",
        id: "seeing-the-whole-catalog",
      },
      {
        type: "p",
        html: "Here the two products stop overlapping. From Lightroom Classic you can launch Photoreka's <a href='/ai_photo_organizer/#atlas'>3D Atlas</a>, which places your whole catalog in a navigable space clustered by visual similarity — the fastest way we know to see what you actually photograph, as opposed to what you think you photograph. On the web platform the same analysis feeds a <a href='/photography_portfolio_builder/'>portfolio builder</a> that selects and sequences a set under visual and narrative constraints, and an <a href='/photo_chat/'>AI photo assistant</a> for reviewing a body of work. Excire has no equivalent to these, and isn't trying to.",
      },
      {
        type: "h3",
        text: "Privacy, Workflow and Price",
        id: "privacy-workflow-and-price",
      },
      {
        type: "p",
        html: "Excire runs fully offline; nothing leaves your machine. Photoreka needs an internet connection for the initial analysis and for search, analyzes small previews in the cloud — typically around 1,000 photos an hour while you keep working in Lightroom — and keeps your originals local. Excire is a one-time license with a 14-day trial. Photoreka's plugin is free with a Photoreka account, and you pay once per batch of analyzed photos, with no subscription. Excire requires Lightroom Classic 14 or newer; Photoreka's plugin works from Lightroom Classic 13.0.",
      },
      {
        type: "p",
        html: "The two also work at different moments. Excire's culling is built for the shoot, before anything has been kept. Photoreka is built for what comes after: a body of work of up to 50,000 photos, the scale at which a map of your catalog, a ranking or a sequence still says something about you rather than about your memory card. So if your catalog holds a decade of unculled weddings, the order is simple: run a first pass — with Excire, Lightroom's Assisted Culling or by hand — then bring the keepers to Photoreka. We explain why we built it that way in <a href='/blog/culling-is-not-editing/'>culling is not editing</a>.",
      },
      {
        type: "h3",
        text: "Where Excire Search Still Wins",
        id: "where-excire-search-still-wins",
      },
      {
        type: "p",
        html: "Fairness requires this section. Excire processes <strong>everything locally</strong>, which settles the question if cloud analysis is a hard no for you. It writes <strong>keywords into your catalog</strong>. It does <strong>people search</strong>, which Photoreka doesn't. It handles <strong>video</strong>; Photoreka is photography-only. Its culling tools — scene grouping and face sharpness — are aimed squarely at high-volume shoots. And it lives entirely inside Lightroom, so there's no second interface to learn.",
      },
      {
        type: "h2",
        text: "Which One Fits Your Catalog?",
        id: "which-one-fits-your-catalog",
      },
      {
        type: "list",
        items: [
          "Choose Excire Search if: you want everything inside Lightroom Classic and offline, you need people search, video or keywords written into the catalog, and your main job is finding and culling shoots.",
          "Choose Photoreka if: you remember photos in sentences rather than keywords, you want artistic scoring instead of a technical first pass, or your real goal isn't finding one photo — it's understanding, ranking and sequencing a body of work.",
          "Use both if: Excire already keeps your catalog tagged and culled, and what's missing is the editorial layer on top — which of your photographs are strongest, and what they say together.",
        ],
      },
      {
        type: "cta",
        eyebrow: "See it on a real catalog",
        title: "Try Photoreka's demo — nothing to install",
        text: "Three search modes, artistic scores and the 3D Atlas on a real archive, straight from the browser.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "One last note on philosophy. Excire's bet — that AI should make your existing Lightroom catalog smarter without taking anything away from you — is a good one, and it's why Photoreka's plugin never rewrites your metadata or moves your files either. Where we differ is on what the catalog is <em>for</em>. A catalog where every photo can be found is a solved retrieval problem. Deciding which ones deserve to be seen is the part that's still yours. Search is the floor. <strong>Curation is the point.</strong>",
      },
    ],
  },
  {
    slug: "photoprism-vs-photoreka",
    title:
      "PhotoPrism vs Photoreka: Self-Hosting Your Archive vs. Making Sense of It",
    excerpt:
      "PhotoPrism is the best self-hosted photo library you can run: open source, browser-based, AI labels, face recognition, your hardware, your rules. It solves ownership beautifully. An honest look at why that still leaves the harder problem untouched.",
    description:
      "An honest comparison of Photoreka and PhotoPrism: labels and captions vs semantic embeddings, quality scores vs artistic scoring, self-hosted storage vs a curation layer that never takes custody of your files.",
    keywords:
      "photoprism alternative, photoprism vs photoreka, photoreka vs photoprism, photoprism ai search, photoprism labels captions, self-hosted photo library, photoprism curation, ai photo curation, ai photo organizer, immich photoprism alternative, photo management without self-hosting",
    category: "Comparisons",
    tags: ["Comparisons", "PhotoPrism", "AI Photo Organizer", "Photo Curation"],
    coverImage: "/blog/photoreka_vs_photoprism.png",
    // coverPlaceholder: true,
    publishedAt: "2026-08-21",
    updatedAt: "2026-11-05",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "<strong>PhotoPrism</strong> deserves the praise it gets. It's open source, it runs on your own hardware, it has a genuinely good browser interface that works on every device you own, and it does real computer vision: TensorFlow classification for labels, an ONNX face detector feeding FaceNet embeddings clustered into people, places and maps from GPS data, and — more recently — caption generation through Ollama or OpenAI, so the AI layer can run entirely on your own machine if you want it to. For anyone who wants Google Photos without Google, it's one of the two or three serious answers.",
      },
      {
        type: "p",
        html: "So the comparison here isn't about which is better software. It's about a distinction that gets blurred constantly: <strong>PhotoPrism solves ownership. It doesn't solve judgment.</strong> Those are different problems, and knowing which one is actually hurting you decides whether the next thing you install is a server or something else entirely.",
      },
      {
        type: "h2",
        text: "What PhotoPrism Does Well",
        id: "what-photoprism-does-well",
      },
      {
        type: "p",
        html: "An honest comparison starts here. PhotoPrism is the strongest expression of a good idea: <strong>your photo library should be a service you run, not a service you rent</strong>. The Community edition is free and AGPL-licensed. It indexes originals in place, generates thumbnails and sidecars, exposes everything through a fast web UI and WebDAV, handles video, supports multiple users so a whole household can share one library, and scales to whatever your disks can hold. Nothing is sent anywhere unless you deliberately point the vision layer at an external API. If your concern is that a company will change its pricing, its terms, or its mind about your family photos, PhotoPrism removes that company from the equation entirely.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Who should just run PhotoPrism",
        html: "If your problem is <em>where my photos live and who controls them</em> — you want a private, self-hosted library with faces, places, albums, video, and access from every device, and you're comfortable maintaining a Docker container — install PhotoPrism. It's very good at that, and nothing in this article suggests otherwise. The rest of this piece is about a problem it wasn't built for.",
      },
      {
        type: "h2",
        text: "Where the Walls Are",
        id: "where-the-walls-are",
      },
      {
        type: "p",
        html: "PhotoPrism's architecture makes one central bet: <strong>turn pictures into words, then search the words.</strong> Labels, captions, keywords, EXIF fields, places, people — all of it becomes text in a database, and the search box queries that text. It's a sound design, and it has a ceiling.",
      },
      {
        type: "list",
        items: [
          "A caption is a lossy summary written before you knew the question. 'Two people walking on a beach' is accurate and useless when what you're actually looking for is the frame where the light went strange and the gesture landed. The photograph contains that. The sentence doesn't.",
          "Labels are a vocabulary, and vocabularies have edges. Classification models return classes they were trained on. Nothing in that list corresponds to 'tension', 'restraint', or 'the composition I keep accidentally repeating'.",
          "The quality score is a junk filter, not a judgment. PhotoPrism scores photos 1–5 and hides anything under 3 pending review — the goal being to keep screenshots, memes, and broken files out of your library. It even goes up when you add a location or hit like. It's explicitly not about whether the picture is any good.",
          "The unit is the memory, not the body of work. Moments, albums, people, trips. Excellent for a family archive; it has no concept of a portfolio, a sequence, or an artistic through-line.",
          "The price isn't money, it's operations. Docker, storage planning, indexing runs, upgrades, backups you actually test. That's a real, recurring cost paid in your time — and if the container is down, so is your library.",
          "It takes custody. PhotoPrism wants to be where the photos live: its volumes, its folder conventions, its sidecars, its database. That's the deal you sign for everything it gives you.",
        ],
      },
      {
        type: "h2",
        text: "Photoreka's Different Starting Point",
        id: "photorekas-different-starting-point",
      },
      {
        type: "p",
        html: "Photoreka isn't a place to put photos, and never asks to be. It's an intelligence layer that comes to the archive you already have.<br /><br /><strong>1. It searches the image, not a description of the image.</strong> Every photo becomes an embedding — a numerical description of composition, light, palette, subject, and mood. There's no caption in between to lose the thing you were actually looking for.<br /><br /><strong>2. Nothing to host, nothing to maintain.</strong> It runs in the browser on Windows, Mac, and Linux, and connects to Lightroom Classic (via an official plugin), Google Photos, Dropbox, and local files. Analysis happens in the cloud from compressed previews; your full-resolution originals stay exactly where they are. No container, no backup strategy, no 2am indexing job.<br /><br /><strong>3. Curation is the destination, not a feature.</strong> Finding is step one. Photoreka is built for what comes after: scoring, choosing, ranking, and sequencing the work that matters.",
      },
      {
        type: "quote",
        text: "PhotoPrism answers 'is my archive safe, private, and mine?'. That's a question about custody. It has never once told a photographer which forty pictures are the good ones.",
      },
      {
        type: "h2",
        text: "Feature by Feature",
        id: "feature-by-feature",
      },
      {
        type: "h3",
        text: "Search",
        id: "search",
      },
      {
        type: "p",
        html: "PhotoPrism's search is a well-built filter language over indexed text and metadata: labels, captions, titles, keywords, people, colors, cameras, countries, dates, with AND/NOT operators. It's precise and fast within its vocabulary. Photoreka's <a href='/ai_photo_search/'>AI image search</a> works against the image itself, in three explicit modes: <strong>Broad</strong> (pure embedding similarity, for moods and styles), <strong>Adaptive</strong> (expands cultural references like 'Blade Runner-inspired' into their implicit visual vocabulary), and <strong>Precise</strong> (a logical inference layer that <em>verifies</em> each result against your conditions — 'exactly three people, one looking away' means exactly that). There's no query length limit, so a long, specific description isn't silently truncated.",
      },
      {
        type: "p",
        html: "The practical difference: in PhotoPrism, your query has to survive being matched against a caption someone's model wrote months ago. In Photoreka, the query meets the photograph.",
      },
      {
        type: "h3",
        text: "Quality Scores vs. Artistic Scoring",
        id: "quality-vs-scoring",
      },
      {
        type: "p",
        html: "PhotoPrism's 1–5 score exists to decide what deserves to be <em>in</em> your library. Photoreka's <a href='/photo_scoring/'>scoring</a> exists to decide what deserves to be <em>seen</em>, and keeps eight criteria separate rather than collapsing them into one number: aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity, with subject clarity and commercial intent swapped in for commercial work. That separation is the point — the same catalog ranks differently for a gallery submission than for a stock pitch, and a single global score can't express that.",
      },
      {
        type: "h3",
        text: "Beyond Organization",
        id: "beyond-organization",
      },
      {
        type: "p",
        html: "Here the two products stop overlapping entirely. Photoreka includes a <a href='/photography_portfolio_builder/'>portfolio builder</a> that selects and sequences 10–40 images under coherence constraints (visual, chromatic, narrative), an <a href='/photo_chat/'>AI photo assistant</a> that can critique your portfolio and track how your work evolves, <a href='/ai_photo_organizer/#reports'>style and pattern reports</a>, and a <a href='/ai_photo_organizer/#atlas'>2D/3D atlas</a> that renders your entire archive as a navigable space rather than an infinite scroll. PhotoPrism has no equivalent, and shouldn't be criticized for it — a library server's job ends where the editing decisions begin.",
      },
      {
        type: "h3",
        text: "Where PhotoPrism Still Wins",
        id: "where-photoprism-still-wins",
      },
      {
        type: "p",
        html: "Fairness requires this section. PhotoPrism is <strong>free and open source</strong>, with no per-analysis cost and no vendor at all. It can run <strong>fully offline</strong>, vision layer included, which is decisive if cloud analysis is a hard no. It handles <strong>video</strong>; Photoreka is photography-only. It does <strong>face recognition and people management</strong>, which Photoreka doesn't. It serves <strong>multiple users</strong> from one library, syncs over WebDAV, works as a PWA on your phone, and — crucially — it can actually <em>be</em> your storage. Photoreka can't replace any of that, because it isn't trying to.",
      },
      {
        type: "h2",
        text: "Two Different Anxieties",
        id: "two-different-anxieties",
      },
      {
        type: "p",
        html: "Most photographers evaluating these tools are carrying one of two very different worries. The first is <em>I don't trust anyone else with my archive</em> — that's a custody problem, and PhotoPrism is a great answer to it. The second is <em>I have forty thousand photographs and no idea which ones matter</em> — that's a judgment problem, and no amount of self-hosting touches it. A perfectly private, perfectly backed-up, perfectly labeled library where you still can't tell which twenty frames are your best work is a solved storage problem sitting on top of an unsolved curation problem. That second worry is the one Photoreka was built for, and forty thousand photographs is close to the scale it's designed around: a body of work of up to 50,000 photos, the frames you kept rather than every file you own. We explain that choice in <a href='/blog/culling-is-not-editing/'>culling is not editing</a>.",
      },
      {
        type: "list",
        items: [
          "Choose PhotoPrism if: you want a private self-hosted library you fully control, you need video, faces, maps, and multi-user access, and you're happy to run and maintain a server.",
          "Choose Photoreka if: hosting isn't the thing you want to spend time on, you'd rather search the image than a caption of it, and your real goal isn't storing the archive — it's curating it: scoring, selecting, sequencing, and understanding a body of work.",
          "Use both if: PhotoPrism is already the vault and what's missing isn't safety or access, but the ability to look at everything you've shot and say which of it is worth showing.",
        ],
      },
      {
        type: "cta",
        eyebrow: "See it on a real archive",
        title: "Try Photoreka's demo — no server required",
        text: "Semantic search, artistic scores, and the 3D Atlas on a real catalog, straight from the browser.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "One last note on philosophy. PhotoPrism's bet — that your photographs shouldn't be hostage to somebody else's business model — is one we take seriously, which is why Photoreka never moves your originals or asks to become their home. Where we differ is on what happens next. Owning your archive is necessary. It just isn't sufficient. Storage is the floor. <strong>Curation is the point.</strong>",
      },
    ],
  },
  {
    slug: "digikam-vs-photoreka",
    title:
      "digiKam vs Photoreka: Free Local Cataloging, or AI Curation on Top of It?",
    excerpt:
      "digiKam is free, open source, cross-platform, and after twenty years it's probably the most capable photo database a photographer can install without paying anything. So why would you add Photoreka? An honest comparison of what tags can do — and where they stop.",
    description:
      "An honest comparison of Photoreka and digiKam: auto-tagging vs semantic embeddings, image quality scanning vs artistic scoring, local database vs browser-based analysis, and where the two tools actually complement each other.",
    keywords:
      "digikam alternative, digikam vs photoreka, photoreka vs digikam, digikam ai tagging, digikam natural language search, digikam autotags, free photo management software, ai photo curation, ai photo organizer, digikam image quality sorter, open source photo manager alternative",
    category: "Comparisons",
    tags: ["Comparisons", "digiKam", "AI Photo Organizer", "Photo Curation"],
    coverImage: "/blog/photoreka_vs_digikam.png",
    // coverPlaceholder: true,
    publishedAt: "2026-08-21",
    updatedAt: "2026-11-05",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Let's be clear about what we're comparing against: <strong>digiKam</strong> is remarkable. Twenty years of development, fully open source, free forever, running natively on Windows, macOS, and Linux, with a real database behind it, RAW support, video, geotagging, face recognition, a batch queue manager, and metadata written straight back into XMP sidecars so nothing is ever locked inside a proprietary catalog. If your requirement is <em>own your archive completely, pay nothing, depend on no company</em>, digiKam has no serious rival.",
      },
      {
        type: "p",
        html: "So this article isn't going to argue that digiKam is bad software, because it isn't. It's going to argue something narrower and, we think, more useful: <strong>digiKam is a cataloging tool, and cataloging is not curation.</strong> Once you see where that line falls, it becomes fairly obvious which of the two solves your actual problem — and why plenty of photographers end up using both.",
      },
      {
        type: "h2",
        text: "What digiKam Does Well",
        id: "what-digikam-does-well",
      },
      {
        type: "p",
        html: "An honest comparison starts here. digiKam's core strength is being a <strong>complete, self-hosted digital asset manager</strong>: SQLite or MariaDB under the hood, hierarchical tags, ratings, color and pick labels, versioning, and a metadata engine that survives you switching software. Its AI features have come a long way, too — recent versions do face detection and recognition with an ensemble classifier, auto-tag assignment powered by YOLOv11 and EfficientNet models, and an Image Quality Scanner that flags images by blur, noise, exposure, and compression. And the upcoming 9.2 release adds natural-language search built on a <em>local</em> LLM, so nothing leaves your machine.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Who should just use digiKam",
        html: "If your priority is a free, offline, open-source catalog you fully control — no cloud, no account, no vendor — and your daily problem is <em>filing and retrieving</em> photos by people, dates, places, and keywords, install digiKam. It's excellent at that job and we'd never suggest otherwise. The rest of this article is about a different job.",
      },
      {
        type: "h2",
        text: "Where the Walls Are",
        id: "where-the-walls-are",
      },
      {
        type: "p",
        html: "Every wall below follows from the same architectural decision: digiKam's intelligence lives in the <strong>database</strong>. Everything it knows about a photo has to become a tag, a label, or a field first — and whatever can't be written into a field, it can't know.",
      },
      {
        type: "list",
        items: [
          "Auto-tagging produces labels, not understanding. Object detection returns 'dog', 'car', 'person', 'beach'. It will never return 'the loneliness of a bus station at 6am', because that isn't a class in a detection model.",
          "Natural-language search compiles to metadata filters. digiKam's LLM search is genuinely clever, but it translates your sentence into structured criteria — dates, ratings, labels, keywords — and runs it against the database. It can only ever find what someone, or something, already recorded.",
          "Image quality is technical, not artistic. The Quality Scanner measures blur, noise, exposure, and compression. It can tell you a frame is sharp. It cannot tell you it's good.",
          "One database, one machine. The catalog lives on a specific computer. Sharing it across machines means shared storage, a MySQL/MariaDB setup, and maintenance you now own.",
          "It organizes; it doesn't curate. There's no scoring across artistic dimensions, no portfolio sequencing, no conversational review of a body of work, no view of the whole archive as a single space.",
          "The learning curve is real. digiKam's density is the price of its power, and plenty of photographers bounce off it before that power pays off.",
        ],
      },
      {
        type: "h2",
        text: "Photoreka's Different Starting Point",
        id: "photorekas-different-starting-point",
      },
      {
        type: "p",
        html: "Photoreka doesn't try to be a better database — it deliberately isn't one. It's an intelligence layer that sits on top of the files you already have, wherever they already are.<br /><br /><strong>1. Meaning instead of labels.</strong> Every photo becomes an embedding: a numerical description of composition, light, palette, subject, and mood. Search runs against that meaning, so a frame nobody ever tagged still surfaces for the right query.<br /><br /><strong>2. Browser-based, nothing to install or maintain.</strong> It runs on Windows, Mac, and Linux, and connects to Lightroom Classic (via an official plugin), Google Photos, Dropbox, and local files. Analysis happens in the cloud from compressed previews; your full-resolution originals never leave your machine.<br /><br /><strong>3. Curation is the destination, not a feature.</strong> Organizing is step one. Photoreka is built for what comes after: scoring, choosing, ranking, and sequencing the work that matters.",
      },
      {
        type: "quote",
        text: "digiKam answers 'where is it, and who's in it?'. That's retrieval. The question that decides whether a body of work goes anywhere is 'which ones — and in what order?'",
      },
      {
        type: "h2",
        text: "Feature by Feature",
        id: "feature-by-feature",
      },
      {
        type: "h3",
        text: "Search",
        id: "search",
      },
      {
        type: "p",
        html: "digiKam offers keyword search, a powerful advanced-search builder, similarity search, and, from version 9.2, local-LLM natural language search — all of it ultimately resolved against database fields. Photoreka's <a href='/ai_photo_search/'>AI photo search</a> runs against the image itself, in three explicit modes: <strong>Broad</strong> (pure embedding similarity, for moods and styles), <strong>Adaptive</strong> (expands cultural references like 'Blade Runner-inspired' into their implicit visual vocabulary), and <strong>Precise</strong> (a logical inference layer that <em>verifies</em> each result against your conditions — 'exactly three people, one looking away' means exactly that). There's no query length limit, so a long, specific description isn't silently truncated.",
      },
      {
        type: "p",
        html: "The practical difference is simple: in digiKam, a photo you never tagged is a photo you can't find by description. In Photoreka, nothing needs tagging first — the archive becomes searchable the moment it's analyzed.",
      },
      {
        type: "h3",
        text: "Quality Scanning vs. Artistic Scoring",
        id: "quality-vs-scoring",
      },
      {
        type: "p",
        html: "This is the sharpest contrast between the two tools. digiKam's Image Quality Scanner assigns pick labels based on measurable defects — blurry, noisy, badly exposed, over-compressed. That's genuinely useful for a first culling pass. Photoreka's <a href='/photo_scoring/'>scoring</a> asks an entirely different question, and keeps eight criteria separate: aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity, with subject clarity and commercial intent swapped in for commercial work. It doesn't measure blur or noise at all. A technically flawless photograph can score badly, and a slightly soft one can score brilliantly — which is exactly how editors actually choose.",
      },
      {
        type: "h3",
        text: "Beyond Organization",
        id: "beyond-organization",
      },
      {
        type: "p",
        html: "Here the two products stop overlapping altogether. Photoreka includes a <a href='/photography_portfolio_builder/'>portfolio builder</a> that selects and sequences 10–40 images under coherence constraints (visual, chromatic, narrative), an <a href='/photo_chat/'>AI photo assistant</a> that can critique your portfolio and track how your work evolves, <a href='/ai_photo_organizer/#reports'>style and pattern reports</a>, and a <a href='/ai_photo_organizer/#atlas'>2D/3D atlas</a> that renders your entire archive as a navigable space instead of a scrolling grid. digiKam has no equivalent to any of these, because none of them were ever part of what a DAM is for.",
      },
      {
        type: "h3",
        text: "Where digiKam Still Wins",
        id: "where-digikam-still-wins",
      },
      {
        type: "p",
        html: "Fairness requires this section, and here it's a long one. digiKam is <strong>free and open source</strong> — no per-batch cost, no account, no company that can change its mind. It processes <strong>everything locally</strong>, which is decisive if cloud analysis is a hard no for you. It handles <strong>video</strong>; Photoreka is photography-only. It does <strong>face recognition</strong> and named-person management, which Photoreka doesn't. It edits RAW files, runs batch conversions, writes metadata back into your files, and watches folders continuously rather than working in analysis batches. If any of those are load-bearing in your workflow, no amount of semantic search replaces them.",
      },
      {
        type: "h2",
        text: "They're Not Really Competing",
        id: "not-really-competing",
      },
      {
        type: "p",
        html: "The most honest conclusion we can offer is that many photographers shouldn't be choosing at all. digiKam is a great <em>system of record</em>: it owns the files, the tags, the faces, the backups, the metadata that has to survive the next twenty years. Photoreka is a <em>thinking layer</em>: point it at the photographs you've decided to keep — digiKam's Quality Scanner is a perfectly good <a href='/blog/culling-is-not-editing/'>first, technical pass</a> for getting there — to find what you can't put into keywords, score a body of work across artistic dimensions, and build a sequence out of it. Neither one moves your originals. Neither one asks you to migrate anything.",
      },
      {
        type: "list",
        items: [
          "Choose digiKam if: you want free and open source, everything must stay offline, you need video, RAW editing, or face recognition, and your problem is filing and retrieving photos reliably.",
          "Choose Photoreka if: you'd rather search by meaning than by tags you'd have to write first, you need artistic scoring instead of technical quality flags, or your real goal isn't organizing the archive — it's curating it.",
          "Use both if: digiKam is already your catalog and what you're missing isn't storage or metadata but judgment — which photographs are strongest, what they say together, and in what order they should be seen.",
        ],
      },
      {
        type: "cta",
        eyebrow: "See it on a real archive",
        title: "Try Photoreka's demo — nothing to install",
        text: "Semantic search, artistic scores, and the 3D Atlas on a real catalog, straight from the browser.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "One last note on philosophy. digiKam's twenty-year bet — that photographers should own their catalog, their metadata, and their files outright — is a bet we agree with, which is why Photoreka never moves or takes custody of your originals either. Where we differ is on what an archive is <em>for</em>. A perfectly tagged catalog is still a beautifully organized pile of photographs. Organization is the floor. <strong>Curation is the point.</strong>",
      },
    ],
  },
  {
    slug: "peakto-alternative-windows",
    title:
      "Looking for Peakto on Windows? Photoreka vs Peakto for AI Photo Curation",
    excerpt:
      "Peakto is one of the most interesting AI photo organizers of the last few years — and it's Mac-only, subscription-priced. An honest comparison for photographers who want AI-powered organization and curation on Windows, Linux, or simply without a monthly fee.",
    description:
      "An honest comparison of Photoreka and Peakto (CYME): platform support, pricing model, AI search depth, aesthetic scoring, and curation tools. For photographers looking for a Peakto alternative on Windows or without a subscription.",
    keywords:
      "peakto alternative, peakto windows, peakto alternative windows, photoreka vs peakto, cyme peakto alternative, ai photo organizer windows, photo curation software windows, peakto vs, ai photo organizer without subscription, excire foto alternative",
    category: "Comparisons",
    tags: ["Comparisons", "Peakto", "AI Photo Organizer", "Photo Curation"],
    coverImage: "/blog/photoreka_vs_peakto.png",
    publishedAt: "2026-07-10",
    updatedAt: "2026-11-05",
    readingMinutes: 7,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Let's start with credit where it's due: <strong>Peakto</strong>, by French developer CYME, is one of the most genuinely interesting photo tools of the last few years. It pioneered an idea we deeply agree with — that photographers don't need another place to <em>store</em> photos, they need an intelligence layer that understands the photos they already have. If you're reading this, you've probably seen Peakto's AI-sorted Panorama view or its aesthetic scoring and thought: <em>this is what my archive needs</em>.",
      },
      {
        type: "p",
        html: "And then you hit one of two walls. Either you opened the download page and found it's <strong>Mac-only</strong>, or you looked at the <strong>subscription pricing</strong> and did the multi-year math. This article is for photographers who want what Peakto promises — AI-powered organization and curation on top of an existing library — but on Windows, on Linux, or simply without a monthly fee.",
      },
      {
        type: "h2",
        text: "What Peakto Does Well",
        id: "what-peakto-does-well",
      },
      {
        type: "p",
        html: "An honest comparison starts here. Peakto's core strength is being a <strong>meta-catalog for the Mac ecosystem</strong>: it indexes Apple Photos, Lightroom Classic, Capture One, Luminar, DxO PhotoLab, and plain folders into one searchable view — without moving or duplicating your originals. If your library is scattered across three or more Mac apps accumulated over a decade, Peakto is genuinely the only tool built to unify them in place. It also processes everything locally, handles video alongside stills, and its AI-generated albums and aesthetic scores are solid.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Who should just buy Peakto",
        html: "If you're a Mac user whose main pain is <em>fragmentation</em> — photos split across Apple Photos, Lightroom, and Capture One catalogs — and you want a local desktop app that unifies them, Peakto is a good choice and we're happy to say so. The rest of this article is about a different problem.",
      },
      {
        type: "h2",
        text: "Where the Walls Are",
        id: "where-the-walls-are",
      },
      {
        type: "list",
        items: [
          "Mac-only at its core. There is no Windows or Linux version of the app. A newer web app lets you reach a library from any browser, but the library still has to be indexed and analyzed by Peakto on a Mac. Roughly two out of three photographers edit on Windows.",
          "Mostly subscription-priced. There is a Standard lifetime license, but the main plans are monthly, yearly or two-yearly subscriptions, so the intelligence layer over your own archive tends to become a recurring cost.",
          "Organization-first, curation-second. Peakto excels at unifying and finding, but it is not built around the next step: scoring a body of work across artistic dimensions, sequencing a portfolio, or interrogating your archive in conversation.",
          "Single-mode AI search. Search is associative — great for 'show me something like this', with no way to enforce precise, verifiable conditions.",
        ],
      },
      {
        type: "h2",
        text: "Photoreka's Different Starting Point",
        id: "photorekas-different-starting-point",
      },
      {
        type: "p",
        html: "Photoreka shares Peakto's founding conviction — <strong>your files stay where they are; the intelligence comes to them</strong> — but makes three structurally different choices.<br /><br /><strong>1. Web-based, so platform stops mattering.</strong> Photoreka runs in the browser on Windows, Mac, and Linux. It connects to Lightroom Classic (via an official plugin), Google Photos, Dropbox, and local files. Analysis runs in the cloud from compressed previews; your full-resolution originals never leave your machine.<br /><br /><strong>2. Pay per batch, not per month.</strong> You pay once to analyze a set of photos. The resulting organization — tags, scores, embeddings, maps — is yours; there's no monthly fee to keep accessing it.<br /><br /><strong>3. Curation is the destination, not a feature.</strong> Organizing is step one. Photoreka is built for what comes after: choosing, ranking, and sequencing the work that matters.",
      },
      {
        type: "quote",
        text: "An organizer answers 'where is it?'. A curation tool answers 'which ones — and in what order?'. Most archives are stuck on the first question when the second one is the one that pays.",
      },
      {
        type: "h2",
        text: "Feature by Feature",
        id: "feature-by-feature",
      },
      {
        type: "h3",
        text: "AI Search",
        id: "ai-search",
      },
      {
        type: "p",
        html: "Both tools offer semantic search over untagged photos. Peakto's is single-mode and associative. Photoreka offers <a href='/ai_photo_search/'>three explicit modes</a>: <strong>Broad</strong> (pure embedding similarity, for moods and styles), <strong>Adaptive</strong> (expands cultural references like 'Blade Runner-inspired' into their implicit visual vocabulary), and <strong>Precise</strong> (a logical inference layer that <em>verifies</em> each result against your conditions — 'exactly three people, one looking away' means exactly that). There is no query length limit, unlike CLIP-based tools that silently truncate long descriptions at ~77 tokens.",
      },
      {
        type: "h3",
        text: "Scoring and Aesthetic Analysis",
        id: "scoring-and-aesthetic-analysis",
      },
      {
        type: "p",
        html: "Peakto computes an aesthetic score that blends aesthetics, composition, and technique into a global number used by its Panorama view. Photoreka's <a href='/photo_scoring/'>scoring</a> keeps eight criteria separate — aesthetic quality, composition, storytelling, originality, message, humor, visual games and spontaneity, with subject clarity and commercial intent swapped in for commercial work — so you can rank the same catalog differently for a gallery submission than for a stock pitch. Peakto's score helps you pick the better frame; Photoreka's criteria are built for judging a <a href='/blog/culling-is-not-editing/'>body of work rather than a single frame</a>.",
      },
      {
        type: "h3",
        text: "Beyond Organization",
        id: "beyond-organization",
      },
      {
        type: "p",
        html: "This is where the two products stop overlapping. Photoreka includes a <a href='/photography_portfolio_builder/'>portfolio builder</a> that selects and sequences 10–40 images under coherence constraints (visual, chromatic, narrative), a <a href='/photo_chat/'>conversational assistant</a> that can critique your portfolio and track your evolution over time, <a href='/ai_photo_organizer/#reports'>style and pattern reports</a>, and a <a href='/ai_photo_organizer/#atlas'>2D/3D atlas</a> that renders the entire archive as a navigable space. Peakto's Panorama offers a taste of that spatial idea; the Atlas is built around it.",
      },
      {
        type: "h3",
        text: "Where Peakto Still Wins",
        id: "where-peakto-still-wins",
      },
      {
        type: "p",
        html: "Fairness requires this section. Peakto indexes <em>more Mac apps</em> (Apple Photos, Capture One, Luminar, DxO) than Photoreka connects to. It handles video; Photoreka is photography-only. It processes everything locally, which matters if cloud analysis is a hard no for you. And as a native desktop app, it can watch folders continuously rather than working in analysis batches.",
      },
      {
        type: "h2",
        text: "The Short Version",
        id: "the-short-version",
      },
      {
        type: "list",
        items: [
          "Choose Peakto if: you're Mac-only, your problem is fragmentation across Apple Photos / Capture One / Luminar catalogs, you need video support, or local-only processing is non-negotiable.",
          "Choose Photoreka if: you're on Windows or Linux (or move between machines), you'd rather pay per photo batch than per month, or your real goal isn't just organizing the archive — it's curating it: scoring, selecting, sequencing, and understanding a body of work.",
        ],
      },
      {
        type: "cta",
        eyebrow: "See it on your own archive",
        title: "Try Photoreka's demo — no Mac required",
        text: "Search, scores, and the 3D Atlas on a real catalog, straight from the browser.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "One last note on philosophy: we think CYME is right that the future of photo management is an intelligence layer over storage you already own. The disagreement is about where that layer should live (any browser, not one OS), how it should be paid for (once per analysis, not forever), and what it should ultimately be for. Organization is the floor. <strong>Curation is the point.</strong>",
      },
    ],
  },
  {
    slug: "catalog-3d-universe-not-a-grid",
    title:
      "Your Catalog Is a Universe, Not a Grid: The Case for the 2D/3D Atlas",
    excerpt:
      "Grids and folders show you fifty photos at a time, ordered by filename. Your catalog isn't a list — it has shape, density, and gaps that no scrollbar can reveal. On why nothing else renders an entire archive as a navigable space, and what happens when you finally see your work from the outside.",
    description:
      "An essay on why grid views and infinite scroll fail large photo catalogs, how the 2D and 3D Atlas map an entire archive by visual similarity using AI embeddings and UMAP, and why no existing photo tool offers a navigable view of a whole body of work.",
    keywords:
      "3d atlas, 2d atlas, photo catalog visualization, umap photography, ai photo clustering, catalog map, photo organization software, visual similarity clustering, photography portfolio tool",
    category: "Curation Philosophy",
    tags: ["3D Atlas", "2D Atlas", "Photo Organization", "Data Visualization"],
    coverImage: "/atlas/2d.png",
    publishedAt: "2026-07-04",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Open almost any photo tool and the interface makes the same quiet assumption: your catalog is a list. A very long list, paginated or infinite-scrolled, but structurally no different from a spreadsheet — fifty thumbnails per screen, click, fifty more. That's an interface built for one job: retrieval. Find the file, open the file. It was never built for the other job a serious archive eventually demands of you — understanding what you've actually made — and a scrollbar, no matter how smooth, cannot do that job for you.",
      },
      {
        type: "h2",
        text: "The Scrollbar Was Never a View",
        id: "the-scrollbar-was-never-a-view",
      },
      {
        type: "p",
        html: "Scroll far enough through five thousand photos and you stop seeing individual images — you start seeing a blur of near-identical thumbnails, punctuated by the occasional one that catches your eye by accident. Whatever sits next to whatever in that scroll is decided by filename or import date, not by anything about the photographs themselves. Photo #412 and photo #4,891 might be the two most visually related frames in your entire career — same light, same gesture, same quiet mood shot four years apart — and the interface will never once put them side by side, because a list has no concept of 'side by side' beyond the order you loaded it in.",
      },
      {
        type: "p",
        html: "This is the same failure as the folder, just wearing different clothes. A folder forces you to decide a category before you can find anything in it. A grid forces you to decide an order — usually chronological — before you can look at anything in it. Both flatten a catalog that is, in reality, not linear at all. A body of work has shape: dense regions where you keep returning to the same kind of image, sparse regions you've barely touched, clusters that turn out to be more connected to each other than you'd have guessed. None of that shape survives being poured into a list.",
      },
      {
        type: "h2",
        text: "A Catalog Is a Space, Not a List",
        id: "a-catalog-is-a-space",
      },
      {
        type: "p",
        html: "The Atlas — available in both 2D and 3D — starts from a different premise: don't flatten the catalog, map it. Every photograph is run through computer vision to extract a high-dimensional embedding, a numerical description of what it visually is: composition, color palette, subject matter, lighting, mood. That embedding is then projected down into two or three dimensions with UMAP (Uniform Manifold Approximation and Projection), a dimensionality-reduction technique built specifically to preserve relationships during the drop: images that are visually alike end up near each other in the final space, images that are unalike end up far apart.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Why it looks like a satellite photo",
        html: "Open the 2D Atlas and the resemblance to a night-time satellite image isn't a stylistic choice — it's an honest visualization. Bright, dense patches are regions where your camera keeps returning to the same kind of frame: same light, same subject, same visual language, shot again and again until it forms a landmass. The dark space between those patches is real too. It isn't a rendering gap — it's the visual territory you simply haven't photographed, an accurate map of the gaps in a body of work, not just its concentrations.",
      },
      {
        type: "image",
        alt: "2D Atlas overview showing distinct bright clusters of photo thumbnails separated by dark, empty space",
        caption:
          "A full catalog rendered as a map: dense clusters where the work concentrates, dark space where it doesn't.",
        src: "/atlas/2d_detail.webp",
      },
      {
        type: "h2",
        text: "Two Ways to Fly",
        id: "two-ways-to-fly",
      },
      {
        type: "p",
        html: "The 2D Atlas is the map you'd check before a trip: a flat, top-down view of the entire catalog at once, built for spotting continents and gaps in a single glance. It's the fastest way to answer 'what does my archive actually look like,' because it shows you everything at the same scale, at the same time.<br /><br />The 3D Atlas is the trip itself. Same underlying space, same embeddings, same clusters — but now you're inside it, flying between regions, rotating a cluster to see it from another angle, diving into a dense patch until individual photographs resolve out of the blur. Where the 2D view answers 'what shape is my catalog,' the 3D view answers 'what does it feel like to actually stand inside that region of my own work.'",
      },
      {
        type: "quote",
        text: "A grid asks you to look at your photographs one at a time, in an order someone else decided. A map lets you decide where you want to go.",
      },
      {
        type: "p",
        html: "Both modes share the same navigation logic, and it isn't limited to raw visual similarity. The same catalog can be organized by different lenses depending on what you're trying to see:",
      },
      {
        type: "list",
        items: [
          "Contextual — grouped by content and subject matter",
          "Narrative — arranged by time and story, so a project or a year unfolds in order",
          "Visual Accents — clustered by standout visual elements rather than overall similarity",
          "Overall Style — organized by the aesthetic and stylistic fingerprint of each image",
        ],
      },
      {
        type: "cta",
        eyebrow: "See it live",
        title: "Fly through a real catalog",
        text: "Explore a live 3D Atlas built from an actual photography archive — no upload required.",
        buttonLabel: "Try the Atlas",
        action: "demo",
      },
      {
        type: "h2",
        text: "What a Map Reveals That a List Never Could",
        id: "what-a-map-reveals",
      },
      {
        type: "p",
        html: "This is where the Atlas stops being a navigation convenience and starts being something closer to a mirror. Switch to Narrative mode and watch a decade of work arrange itself by time: you can see a stylistic shift happen mid-catalog — the moment your compositions got tighter, or your color palette went from saturated to desaturated — as an actual, visible migration across the map, not a fact you'd have to reconstruct from memory.",
      },
      {
        type: "p",
        html: "Switch to Overall Style and a photograph you took for a client in one country will sometimes land right next to one you took for yourself in another, four years apart, because the model can see something about your eye that you filed under two completely unrelated projects. That's not something you can stumble into by scrolling. It requires the whole catalog to exist in the same space at the same time, so that distance itself becomes information — and, for once, you're the one looking at your own work from the outside, instead of trying to remember it from the inside.",
      },
      {
        type: "image",
        alt: "3D Atlas flythrough showing navigation between two distinct visual clusters in an immersive 3D space",
        caption:
          "Flying from one region of a catalog to another in the 3D Atlas.",
        src: "/atlas/3d_detail.webp",
      },
      {
        type: "h2",
        text: "Nobody Else Shows You the Whole Thing",
        id: "nobody-else-shows-you-the-whole-thing",
      },
      {
        type: "p",
        html: "This isn't a case of doing an existing feature better — it's hard to compare because the feature doesn't really exist elsewhere. Lightroom's smart collections, Google Photos' object clustering, and visual-similarity tools like Excire all work adjacent to this problem, but they all answer a narrower question: 'what else looks like this one photo I've selected.' That's useful, and it's a different problem from the one this piece is about. It's still a query, run one photo or one phrase at a time — never a view of the entire archive at once, rendered as a single, continuous, explorable space.<br /><br />None of the major cataloging tools — Lightroom Classic, Capture One, Google Photos, Mylio, digiKam — render your whole catalog as a place you can actually enter. They browse. The Atlas is a first attempt at letting you see the shape of everything you've ever shot, all at once, from the outside.",
      },

      {
        type: "h2",
        text: "From Region to Sequence",
        id: "from-region-to-sequence",
      },
      {
        type: "p",
        html: "Seeing the shape of an archive is the destination for some photographers and the starting point for others. Once a region of the map reveals itself — a cluster of images that share a mood, a light, a subject — it becomes raw material: the start of a <a href='/blog/how-to-sequence-photos/'>sequence</a>, a portfolio section, or an exhibition wall, built from photographs that belong together because a space said so, not because a filename happened to put them in the same export folder.",
      },
      {
        type: "p",
        html: "A folder can only tell you where you put something. A grid can only show you what's next in line. Neither was ever built to answer the question that actually matters once an archive gets large enough to outgrow memory: not 'where is this photo,' but <strong>'what does all of this, together, actually look like — and what does it say about the work?'</strong> That's not a retrieval problem anymore. It's an <a href='/blog/culling-is-not-editing/'>editing problem</a>, and it starts with a map.",
      },
    ],
  },
  {
    slug: "folders-are-a-failed-metaphor",
    hidden: true,
    title: "Folders Are a Failed Metaphor: The Case for AI Photo Search",
    excerpt:
      "Folders and keyword tags organize static categories, not fluid meaning. Here is why semantic AI search is replacing them and changing how we view our archives.",
    description:
      "An essay on why folders fail photographers, how semantic AI photo search works, and how Photoreka compares to Excire, Google Photos, Mylio, and DigiKam.",
    keywords:
      "ai photo search, semantic photo search, photo organization, excire alternative, google photos alternative, mylio alternative, digikam alternative, photo curation philosophy, computer vision photography",
    category: "Curation Philosophy",
    tags: ["Photo Curation", "AI Photo Search", "Semantic Search"],
    coverPlaceholder: true,
    publishedAt: "2026-07-04",
    readingMinutes: 4,
    author: {
      name: "Photoreka Team",
      role: "Product",
    },
    toc: true,
    content: [
      {
        type: "p",
        html: "Every photographer eventually faces the same crisis: an ever-growing archive where finding a specific image feels impossible. The problem isn't that the photo is missing, but that our filing systems have nothing to do with how we actually look for images.",
      },
      {
        type: "h2",
        text: "The Filing Cabinet Problem",
        id: "the-filing-cabinet-problem",
      },
      {
        type: "p",
        html: "Folders and tags work for static data—dates, clients, locations—but fail when you look for something subjective. How do you find a photograph that conveys 'solitude' or a specific cinematic mood? A photo's meaning isn't fixed, and no tagging system can anticipate every future search query you might invent.",
      },
      {
        type: "quote",
        text: "A folder answers the question you asked when you created it. It cannot answer the question you didn't know you'd ask two years later.",
      },
      {
        type: "h2",
        text: "Meaning, Not Metadata",
        id: "meaning-not-metadata",
      },
      {
        type: "p",
        html: "Semantic search changes the paradigm. Instead of relying on manual tags, computer vision analyzes the actual content—composition, light, mood—and converts it into an <strong>embedding</strong>. The system matches your search query to these visual meanings, surfacing relevant images even if they were never tagged.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Embeddings, briefly",
        html: "Think of an embedding as a coordinate. Photos with similar meanings are placed close together in a mathematical space. Search simply finds what's nearby.",
      },
      {
        type: "p",
        html: "The result is magical: you can type <em>'a lone figure walking into fog'</em> and instantly surface a photograph filed under an unrelated client name, taken years ago, and never tagged with those words.",
      },
      {
        type: "image",
        alt: "Screenshot placeholder: semantic search results for a mood-based query like 'a lone figure walking into fog'",
        caption:
          "Search results for a query that was never written anywhere near the photo.",
        placeholder: true,
      },
      {
        type: "h2",
        text: "Honesty About Precision",
        id: "honesty-about-precision",
      },
      {
        type: "p",
        html: "Current search tools fail in two directions. Exact-tag search is too rigid. Pure embedding search (like Excire) is too broad, often confusing cats with dogs because they share a semantic field. Others rely on a single AI model (like CLIP) that truncates complex descriptions after 50 words. Consumer tools like Google Photos are great for basic objects, but fail at compositional intent.",
      },
      {
        type: "p",
        html: "Photoreka solves this by separating the tasks into three distinct modes. <strong>Broad</strong> search uses associative similarity for chasing a mood. <strong>Adaptive</strong> search expands cultural references (e.g., <em>'Blade Runner-inspired'</em> automatically looks for neon and wet asphalt). <strong>Precise</strong> search uses a reasoning model to strictly enforce your conditions—asking for exactly three people yields exactly three people, no exceptions.",
      },
      {
        type: "image",
        alt: "Screenshot placeholder: Broad, Adaptive, and Precise search modes shown side by side for the same query",
        caption: "The same query, three different kinds of answers.",
        placeholder: true,
      },
      {
        type: "h2",
        text: "What This Frees You to Do",
        id: "what-this-frees-you-to-do",
      },
      {
        type: "p",
        html: "When retrieval no longer depends on your memory, you can finally stop:",
      },
      {
        type: "list",
        items: [
          "Pre-tagging every photo by mood or subject",
          "Building overly complex folder taxonomies",
          "Relying on memory to find a specific client or year",
          "Endlessly scrolling through catalogs to spot an image visually",
        ],
      },
      {
        type: "p",
        html: "Organization becomes about broad structure, while retrieval becomes a fluid conversation with your archive.",
      },
      {
        type: "h2",
        text: "The Archive as a Body of Work",
        id: "the-archive-as-a-body-of-work",
      },
      {
        type: "p",
        html: "Searching by meaning reveals unconscious patterns in your work. Searching for <em>'harsh midday shadow'</em> might connect a street photo, a portrait, and a travel shot. It shows you the style that recurs across thousands of independent decisions—a revelation that folders completely obscure.",
      },
      {
        type: "h2",
        text: "Beyond Search",
        id: "beyond-search",
      },
      {
        type: "p",
        html: "Folders were just a proxy for retrieving meaning from pixels. Now that AI can read the meaning directly, that proxy is obsolete. The goal is no longer just finding a file faster; it's finally understanding what you have actually created.",
      },
    ],
  },
  {
    slug: "chatlab-a-conversation-with-your-entire-archive",
    title: "ChatLab: A Conversation with Your Entire Photo Archive",
    excerpt:
      "We wanted to talk to an entire catalog—not just a single photo—and we couldn't find anything that could do it. That's how ChatLab was born: an agent built on frontier models that knows your archive, actually sees your photos, and orchestrates the rest of Photoreka's tools.",
    description:
      "What ChatLab is and how it works: an agentic chat powered by frontier models, RAG, and tools for search, pattern analysis, and scoring that treats a photographic library as a whole—it sees the actual photos, not just metadata, and acts as the orchestrator of the entire organization suite.",
    keywords:
      "ai photo chat, chat with photo library, agentic ai photography, ai photo curation, rag photography, photo catalog assistant, llm photo analysis, conversational photo curation, ai photo critique",
    category: "Inside Photoreka",
    tags: ["ChatLab", "AI Agents", "RAG", "Photo Curation"],
    // coverPlaceholder: true,
    coverImage: "/blog/chatlab.png",
    publishedAt: "2026-07-16",
    readingMinutes: 5,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "There are questions no photo search engine has ever been able to answer. <em>“What does this archive say about me as a photographer?” “Where am I repeating myself?” “Which of my photos from this year could stand up in a serious competition?”</em> These aren't searches: they have no keywords and return no ranked list. They're questions about the whole body of work—and until now, the only intelligence capable of answering them was another photographer with hours to spare and your entire archive in mind.",
      },
      {
        type: "p",
        html: "<a href='/photo_chat/'>ChatLab</a> was born from a very specific need: we wanted to talk to an entire catalog—not just one photo, but a complete body of work. And when we looked for someone already doing it, the surprise was: nobody was. Yes, some chatbots can describe a single image quite well; none knows your catalog, your style, or your evolution. So we built it inside Photoreka, on the same architectural principles that power modern AI agents: frontier models, RAG, and a solid toolkit.",
      },
      {
        type: "h2",
        text: "An Archive Is a Whole, Not Just a Folder of Files",
        id: "an-archive-is-a-whole",
      },
      {
        type: "p",
        html: "The core idea is easy to state: your style is not contained in any single photo. It is an <strong>emergent property of the collection</strong>—it lives in what you keep repeating without realizing it, in how your palette has changed over three years, in the distance between what you think you photograph and what you actually photograph. None of that is visible from the local perspective of traditional tools: one photo, one folder, one search at a time. It's also why ChatLab works best on a body of work rather than on a raw dump of every frame: a collection only has a style once someone has chosen what belongs in it — the argument we make in <a href='/blog/culling-is-not-editing/'>culling is not editing</a>.",
      },
      {
        type: "p",
        html: "ChatLab works across your entire catalog. It can measure proportions (<em>“Do I photograph more men or women?”</em>), trace your evolution over time, read clusters and imbalances that no individual image contains, and combine all of that with the <a href='/photo_scoring/'>artistic scores</a> assigned to each photo. It doesn't answer with impressions—it answers with your entire archive in hand.",
      },
      {
        type: "image",
        alt: "Example conversation with ChatLab: a compound query combining semantic search, filters, and ranking, followed by the chat's answer with a curated photo selection",
        caption: "Example Conversation with ChatLab",
        src: "/chatlab/conversacion.webp",
      },
      {
        type: "h2",
        text: "What You Can Ask It",
        id: "what-you-can-ask",
      },
      {
        type: "list",
        items: [
          "Compound curation: “my best vertical black-and-white photos with elderly people, ranked by composition.” A single sentence combining semantic search, tags, filters, and ranking—things that normally live across four different screens.",
          "Collection-wide questions: “What subjects dominate my archive?”, “Do I have more motorcycles or cars?”, “Which year was I the most daring?”",
          "An outside perspective: “Look up this year's categories for award X and tell me which of my photos fit.” The agent searches the web and turns the criteria into a search across your catalog.",
          "Revealing contradictions: “Photos that make a strong first impression but say nothing”—high aesthetics, low narrative. Or the opposite: hidden gems that score highly on storytelling but usually go unnoticed.",
          "Critique with the photo in front of it: attach an image and ask for an honest reading—or ask it to find its sisters by palette, narrative, or visual similarity.",
        ],
      },

      {
        type: "h2",
        text: "One Catalog, Two Ways of Seeing It",
        id: "one-catalog-two-views",
      },
      {
        type: "p",
        html: "This idea of treating an archive as a whole isn't unique to ChatLab: it's the principle that organizes all of Photoreka, and the <a href='/ai_photo_organizer/#atlas'>2D/3D Atlas</a> is its most visual expression. The Atlas turns your catalog into a navigable map—a universe of points where similar images cluster together and different ones drift apart—allowing you to <strong>see</strong> the overall shape of your work at a glance: where it concentrates, where the gaps are, what clusters exist. That same map is one of the spaces ChatLab can explore on your behalf when you ask about the archive as a whole. But the chat goes further: beyond the spatial view, it combines tags, scores, temporal evolution, and even web information when needed, then answers with a judgment built from all of that—not just by pointing at a region of the map.",
      },
      {
        type: "image",
        alt: "2D Atlas displaying the entire catalog as a map of clusters alongside a ChatLab conversation asking about those same regions",
        caption:
          "The 2D Atlas: the closest visual representation of how ChatLab sees your entire archive.",
        src: "/atlas/2d.webp",
      },
      {
        type: "h2",
        text: "How It Works Under the Hood",
        id: "how-it-works",
      },
      {
        type: "p",
        html: "Internally, ChatLab works in two stages: first it gathers evidence, then it judges. In the first stage it has access to the same arsenal of tools you would use through the interface—semantic search, tag filters, patterns and clusters, scoring, even web search—and combines them, sometimes in parallel and sometimes sequentially, until it has solid evidence to answer your question. A real example: for <em>“my best vertical black-and-white photos with elderly people, ranked by composition”</em>, it combines semantic search by subject and composition, filters by orientation and palette, and a final ranking by score—three different tools, one answer.",
      },
      {
        type: "p",
        html: "Once the evidence is on the table, the second stage begins: a frontier model with visual capabilities examines the actual photos—not just their data—compares them side by side, and writes the final answer, grouping the results and giving each selection a meaningful name. It only talks about photos that those tools have genuinely returned, so if nothing matches, it simply says so.",
      },
      {
        type: "image",
        alt: "Diagram of ChatLab's internal pipeline: an investigative stage orchestrating catalog tools followed by a curator stage with visual access to thumbnails",
        caption:
          "The mechanism, simplified: an investigator gathering evidence with catalog tools, and a curator with eyes judging it—placeholder, final diagram pending.",
        src: "/chatlab/diagram.webp",
      },
      {
        type: "h2",
        text: "An Eye That Adapts to Your Style",
        id: "an-eye-that-adapts",
      },
      {
        type: "p",
        html: "A good editor doesn't judge a documentary essay the same way as a commercial portfolio—and neither does ChatLab. Its criteria adapt to each photographer's profile: in street photography it gives more weight to spontaneity, visual play, and originality; in documentary work, to message and narrative; in commercial photography, to subject clarity and intent. And the stored scores are only a starting point, not the verdict: each photo was originally evaluated in isolation, and <strong>side-by-side comparison is exactly what the conversation adds</strong>.",
      },
      {
        type: "h2",
        text: "The Chat That Orchestrates Everything Else",
        id: "the-chat-that-orchestrates",
      },
      {
        type: "p",
        html: "Building assistants for other products taught us a lesson that keeps repeating itself: when a dashboard has a chat, users eventually gravitate toward the chat. The same happens with ChatLab, and it makes sense—it can do, to a large extent, almost everything you'd do in a photo organizer: search, compare, group, analyze. To be fair, there are limits: each response can only cover so much, and every conversation consumes frontier-model tokens, so for large-scale exploration the dedicated tools—<a href='/ai_photo_search/'>Search</a>, the <a href='/ai_photo_organizer/#atlas'>Atlas</a>, the Workspace—remain more efficient and, above all, give you greater control. But its role as the <strong>orchestrator of the entire organizer</strong> is undeniable.",
      },
      {
        type: "p",
        html: "That orchestration goes both ways. Outward: beneath every response you'll find <strong>one-click actions</strong>—create a collection using the name the curator already suggested, turn a group into a series, send the selection to another tool—all with your confirmation. Inward: ChatLab uses the exact same tools available through the interface—the same search, the same patterns, clusters, tag distribution, and scoring. It isn't a chat built <em>on top of</em> Photoreka: it's built <em>from</em> Photoreka.",
      },
      {
        type: "image",
        alt: "Suggested actions beneath a ChatLab response: create collection, add to series, open in Workspace",
        caption:
          "The conversation flows back into the application: one-click actions beneath every answer, always requiring confirmation—placeholder, screenshot pending.",
        src: "/chatlab/actions.webp",
      },
      {
        type: "quote",
        text: "A search engine gives you what you ask for. A curator argues with you about what you ask for. That difference—between a list of results and judgment—is what ChatLab is here to provide.",
      },
      {
        type: "callout",
        variant: "info",
        title: "What ChatLab Isn't",
        html: "It doesn't modify your library on its own: every action requires your confirmation. It works with limited selections (around 20 photos per response): a carefully considered starting point, not a full inventory. And its interpretation is a <strong>second opinion</strong>, not the final word—the best curation emerges from the collaboration between the system and your own eye.",
      },
      {
        type: "h2",
        text: "What's Next",
        id: "whats-next",
      },
      {
        type: "p",
        html: "ChatLab is growing rapidly. New tools for the agent are on the way, and we're exploring a <strong>multi-agent</strong> approach that will allow it to 'see' far more photos in a single conversation: multiple curators examining different regions of the catalog in parallel and combining their insights. The direction is clear: every month, the chat gets to know your archive a little better.",
      },
      {
        type: "cta",
        eyebrow: "Try It on a Real Archive",
        title: "Talk to a Real Photo Catalog",
        text: "The demo includes ChatLab running on a real photographic archive: ask questions, request curated selections, challenge its answers.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
      {
        type: "p",
        html: "We don't promise magic. We promise something rarer: a conversation partner that knows your entire archive, actually looks at your photos, and turns every answer into real work inside the application. That conversation didn't exist before—and it's the one we'd wanted to have with our own archive for years.",
      },
    ],
  },
  {
    slug: "how-to-choose-photos-for-a-photo-contest",
    title: "How to Choose Which Photos to Enter in a Photography Contest",
    excerpt:
      "Most contest entries don't lose because they are bad photos. They lose because they were the wrong photos to send. A practical way to shortlist like a jury: read the brief first, pass the first-glance test, and get a critique instead of a vote.",
    description:
      "A practical guide to choosing your photography competition entries: how judges screen images, the thumbnail test, genre fit, originality, technical checks, series vs singles, and how AI can shortlist hundreds of photos.",
    keywords:
      "how to choose photos for a photo contest, which photo to enter in a photography competition, photography competition tips, photo contest entry selection, how photo contests are judged, choose best photos for competition, photography award submission tips, street photography competition entry, ai photo critique, ai photo picker",
    category: "Photography Tips",
    tags: ["Photo Contests", "Photo Selection", "Photo Critique", "Picks"],
    coverImage: "/blog/photo_contest_selection.png",
    publishedAt: "2026-10-09",
    readingMinutes: 7,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    promo: "critique",
    content: [
      {
        type: "p",
        html: "Most photographers spend weeks on a contest entry and about ten minutes choosing it. They open the folder, scroll until something feels right, and send the photo they remember best. The result is predictable: <strong>most entries don't lose because they are bad photos, they lose because they were the wrong photos to send.</strong> A strong frame in the wrong category, a beautiful image the jury has seen five hundred times, a picture that only works at full screen when the first round is judged on a grid of thumbnails.",
      },
      {
        type: "p",
        html: "Choosing well is a separate skill from shooting well, and it can be learned. This is the process we recommend, from reading the brief to sending the file. If you have not picked a competition yet, our <a href='/photo-contests/'>photo contest calendar</a> lists the ones open now, with their deadlines, entry fees and prizes.",
      },
      {
        type: "h2",
        text: "Read the Brief Before You Open Your Archive",
        id: "read-the-brief",
      },
      {
        type: "p",
        html: "The brief decides what a winning photo looks like before any judge does. Read it twice and write down, in your own words, what each category is really asking for. A “street” category that also accepts staged portraits is a different contest from one that requires candid moments. A theme such as “resilience” will be read literally by some juries and metaphorically by others; past winners are the best evidence of which one you are facing.",
      },
      {
        type: "list",
        items: [
          "Category definitions: what belongs, and what is explicitly excluded.",
          "Editing rules: many documentary and nature competitions forbid adding or removing elements, and some ask for the original raw file if you reach the final round.",
          "Rules on AI-generated or AI-edited images, which are now common and strictly enforced.",
          "Number of entries, whether a series is allowed, and whether entries can be previously published or awarded.",
          "Technical specs: file size, long edge, colour space, and naming conventions.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Look at the last two years of winners",
        html: "Not to copy them, but to calibrate. You will see which genres the jury rewards, how much post-processing they accept, and which subjects already won, which makes a near-identical entry much harder to justify.",
      },
      {
        type: "h2",
        text: "Build a Long List Fast, Without Filtering by Memory",
        id: "build-a-long-list",
      },
      {
        type: "p",
        html: "Your memory of a shoot is a poor index of your archive. You remember the photos that were hard to take, the trips that mattered, and the frames people praised, and none of those is the same as your strongest image. So start wide: pull every photo that could plausibly fit the brief into one folder, even the ones you are unsure about. For most photographers that means a long list of 30 to 100 candidates, sometimes drawn from several thousand frames.",
      },
      {
        type: "p",
        html: "This is the step where most people give up and fall back on the three photos they always send. If your archive is large, it is also where a tool helps most: an <a href='/ai_photo_picks/'>AI photo picker</a> can rank thousands of frames in minutes and surface strong images you had forgotten, so your long list is built from the whole archive rather than from what you happen to remember. We cover the general workflow in <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos from hundreds of shots</a>.",
      },
      {
        type: "h2",
        text: "Pass the First-Glance Test",
        id: "first-glance-test",
      },
      {
        type: "p",
        html: "Large competitions receive thousands of entries, and the first round is usually a fast screening on a screen, often on a grid of small images. A judge may spend only a few seconds on each photo before deciding whether it moves on. <strong>Your photo has to earn a second look before it can win on its subtleties.</strong>",
      },
      {
        type: "p",
        html: "Test it the same way. Put your long list on a grid at thumbnail size, step back, and note which images still read: a clear subject, a strong shape, a striking light or colour, a gesture you understand instantly. Photos whose power depends on a small detail, a caption, or knowing the story behind them tend to fall at this stage, however good they are at full size.",
      },
      {
        type: "h2",
        text: "Judge the Frame, Not the Memory",
        id: "judge-the-frame",
      },
      {
        type: "p",
        html: "The hardest bias to escape is the back-story. You know how cold it was, how long you waited, how rare the moment felt. The jury knows none of that; they only see the rectangle. For each candidate, ask one question: <em>if a stranger had taken this, would I still put it on the shortlist?</em> If the answer depends on something outside the frame, the photo is probably weaker than it feels.",
      },
      {
        type: "h2",
        text: "Score Each Candidate Against What Juries Reward",
        id: "what-juries-reward",
      },
      {
        type: "p",
        html: "Every competition words it differently, but most juries weigh a similar set of qualities. Scoring your shortlist on them, even roughly from 1 to 10, forces you to compare photos on the same terms instead of on mood:",
      },
      {
        type: "list",
        items: [
          "Impact: does the photo stop you, and does it hold you after the first second?",
          "Composition: is every element in the frame working, with clean edges and a clear reading order?",
          "Storytelling and message: does the image say something, or only show something?",
          "Originality: has the jury seen this subject, from this angle, many times this year?",
          "Moment and spontaneity: in street and documentary work especially, is it a decisive moment or a well-lit scene?",
          "Technical execution: focus where it matters, controlled highlights, an edit that serves the image rather than announcing itself.",
        ],
      },
      {
        type: "p",
        html: "Then weigh those scores for the category. The jury of a <a href='/photo-contests/street/'>street photography contest</a> will forgive some noise for a perfect gesture; the jury of a <a href='/photo-contests/landscape/'>landscape photography contest</a> will not forgive blown highlights for a nice composition. The same photo can be a finalist in one category and an early cut in another, which is why it is worth checking where each candidate is strongest before deciding where to enter it.",
      },
      {
        type: "h2",
        text: "Ask for a Critique, Not a Vote",
        id: "critique-not-vote",
      },
      {
        type: "p",
        html: "Asking friends “which one do you like?” gives you a popularity vote, and popularity rewards bright colours, cute subjects and familiar views. What you need is a <strong>reason</strong>: what makes the frame work, and what holds it back. A critique such as “the split frame creates a clever visual rhyme, but the right edge cuts the figure's arm” tells you both whether to send the photo and how to improve it before you do. Ask a photographer you trust, a club, or a mentor, and ask them to explain their ranking.",
      },
      {
        type: "h2",
        text: "Singles vs Series",
        id: "singles-vs-series",
      },
      {
        type: "p",
        html: "If the contest accepts series, judge the set as a whole. A series is only as strong as its weakest image, and juries notice repetition fast: two photos that make the same point weaken each other. Look for consistency of tone and treatment, a <a href='/blog/how-to-sequence-photos/'>sequence that builds</a>, and a final image that closes the story. When in doubt, a tight series of five beats a loose series of ten. If you want an outside reading of the whole body of work before you cut it down, an <a href='/photography_portfolio_review/'>AI photography portfolio review</a> names what repeats across the set, which images hold it back and which contests your strongest photographs suit, open now or in their next edition.",
      },
      {
        type: "h2",
        text: "Final Technical Checks",
        id: "technical-checks",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "View the final file at 100% and look for sensor dust, halos from sharpening, and banding in skies.",
          "Check the edit against the rules: no added or removed elements if the category forbids it.",
          "Export to the exact specs, in the requested colour space, and keep the original raw file ready.",
          "Write the title and caption carefully; in documentary categories they are part of the entry.",
          "Re-read the deadline and the time zone.",
        ],
      },
      {
        type: "h2",
        text: "Where AI Fits in the Selection",
        id: "where-ai-fits",
      },
      {
        type: "p",
        html: "AI will not choose your entry for you, and it shouldn't: it does not know the theme, the jury, or what you are trying to say. Where it is genuinely useful is in the two slowest steps: <strong>going through the whole archive</strong> to build the long list, and giving you a <strong>consistent second opinion</strong> on each candidate. <a href='/ai_photo_picks/'>Photoreka Picks</a> does exactly that: you drop up to 5,000 photos, an AI jury scores every frame on eight artistic criteria and writes a short critique for each one, and you can rank the results through genre juries such as street or documentary, or through award juries that only keep photos above a high bar. Every competition in our <a href='/photo-contests/'>photo contest calendar</a> also has its own jury, weighted towards the kind of work that contest tends to reward.",
      },
      {
        type: "cta",
        eyebrow: "Build your shortlist",
        title: "Let an AI jury pre-select your contest entries",
        text: "Try Picks free with 10 of your own photos: scores, a written critique for each frame and every jury. No account, no card.",
        buttonLabel: "Discover Picks",
        action: "link",
        href: "/ai_photo_picks/",
      },
      {
        type: "p",
        html: "Whatever tools you use, the principle is the same: read the brief, search the whole archive, test at a glance, and choose with reasons rather than memories. The photo that wins is often not the one you love most; it is the one that makes a stranger stop.",
      },
    ],
  },
  {
    slug: "how-to-pick-your-best-photos",
    title: "How to Pick Your Best Photos from Hundreds of Shots",
    excerpt:
      "You came back with 800 photos and you know there are ten great ones in there. A practical editing workflow to find them: separate culling from selecting, let the photos cool down, compare like with like, and choose with criteria instead of memories.",
    description:
      "A step-by-step workflow to pick your best photos from a trip, a shoot or a whole archive: culling vs selecting, the two-pass method, criteria for choosing, common traps, and how AI photo pickers can help.",
    keywords:
      "how to pick your best photos, how to choose best photos from a shoot, find my best photos, choose best photos from trip, photo selection workflow, photo editing selection tips, cull and select photos, how to choose photos for portfolio, ai photo picker, best photo selector",
    category: "Photography Tips",
    tags: ["Photo Selection", "Photo Culling", "Portfolio", "Picks"],
    coverImage: "/blog/pick_best_photos.png",
    publishedAt: "2026-10-09",
    updatedAt: "2026-11-05",
    readingMinutes: 6,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    promo: "critique",
    content: [
      {
        type: "p",
        html: "You came back from a trip, a wedding or a long weekend of street photography with 800 frames. Somewhere in there are the ten photos you will still be proud of in five years, and most of them will never be seen, because the folder is too big to face. Choosing is the part of photography nobody teaches, and it matters as much as pressing the shutter: <strong>the photographer is judged by the photos they show, not the photos they took.</strong>",
      },
      {
        type: "h2",
        text: "Separate Culling from Selecting",
        id: "culling-vs-selecting",
      },
      {
        type: "p",
        html: "The most common mistake is trying to do two jobs at once. <strong>Culling</strong> is removing what failed: missed focus, motion blur, closed eyes, bad exposure, and the twenty near-identical frames of the same burst. <strong>Selecting</strong> is choosing what is genuinely good among what remains. Culling is fast and mostly technical; selecting is slow and mostly artistic — it's what picture editors simply call editing, and <a href='/blog/culling-is-not-editing/'>it isn't the same job as culling</a>. Mixing them makes both worse: you agonise over obvious rejects and rush the decisions that matter.",
      },
      {
        type: "h2",
        text: "Pass One: Cull Fast",
        id: "cull-fast",
      },
      {
        type: "p",
        html: "Go through everything once, quickly, with one rule: reject only what is clearly broken or redundant. Use a single flag or a one-star rating and do not stop to compare. For bursts and sequences, keep the best one or two frames of each moment and drop the rest. Expect to remove half of the shoot or more. If you work in a catalog such as Lightroom, this is also where <a href='/blog/best-ai-culling-software/'>AI culling tools</a> — Aftershoot, Narrative Select or Lightroom's own Assisted Culling — save the most time, because technical defects are exactly what software detects well.",
      },
      {
        type: "h2",
        text: "Let the Photos Cool Down",
        id: "cool-down",
      },
      {
        type: "p",
        html: "Right after a shoot, every photo is attached to a memory: the effort, the place, the people. That attachment is the enemy of a good selection. If you can, wait a few days before the second pass. Photos that still stand out after the excitement has faded are usually the real ones; photos you liked because of how they felt to take tend to fade with the memory.",
      },
      {
        type: "h2",
        text: "Pass Two: Select with Criteria",
        id: "select-with-criteria",
      },
      {
        type: "p",
        html: "Now slow down. For each remaining photo, ask the questions an editor would ask, rather than “do I like it?”:",
      },
      {
        type: "list",
        items: [
          "Aesthetics: is the light, colour and tone working for the image?",
          "Composition: does the eye know where to go, and is anything at the edges stealing attention?",
          "Storytelling: does the photo say something about the place, the person or the moment?",
          "Originality: is this your view, or the view everyone takes from the same spot?",
          "Moment: is there a gesture, an expression or a coincidence that will never happen again?",
        ],
      },
      {
        type: "p",
        html: "Giving each photo a rough score on these criteria sounds mechanical, but it does something useful: it makes you compare a landscape and a portrait on the same terms, and it exposes photos that are technically perfect but say nothing.",
      },
      {
        type: "h2",
        text: "Compare Like with Like",
        id: "compare-like-with-like",
      },
      {
        type: "p",
        html: "Put similar photos side by side: the three versions of the same street corner, the five portraits of the same person. Choose one per moment. Then compare the winners across moments. Seeing two frames together reveals differences you miss when viewing them one by one: a cleaner background, a better gesture, a horizon that is not quite level.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "The stranger test",
        html: "For every photo you keep, ask: if a stranger had taken this, would it still make my shortlist? If the answer depends on knowing the story behind it, it belongs in your personal album, not in your portfolio.",
      },
      {
        type: "h2",
        text: "Decide How Many You Need",
        id: "how-many",
      },
      {
        type: "p",
        html: "The right number depends on where the photos are going, and deciding it in advance makes the last cuts much easier:",
      },
      {
        type: "list",
        items: [
          "A social post or a message to friends: one to ten photos.",
          "A portfolio project or a series: usually ten to twenty images that work together.",
          "A photo book or a family album of a long trip: a larger edit, but still built from the strongest frame of each moment.",
          "A competition entry: the handful of images that fit the brief best.",
        ],
      },
      {
        type: "p",
        html: "Competitions are a special case, because the brief and the jury matter as much as the photo. We cover it in detail in <a href='/blog/how-to-choose-photos-for-a-photo-contest/'>how to choose which photos to enter in a photo contest</a>, and list the <a href='/photo-contests/'>photo contests open now</a> with their deadlines and entry fees.",
      },
      {
        type: "h2",
        text: "Common Traps",
        id: "common-traps",
      },
      {
        type: "list",
        items: [
          "Keeping the photo that was hardest to take instead of the one that is best to look at.",
          "Choosing technical perfection over a strong moment with a little noise or softness.",
          "Keeping several near-identical frames because you cannot decide; they weaken each other.",
          "Selecting only from the last shoot and forgetting the strong photos already sitting in your archive.",
        ],
      },
      {
        type: "h2",
        text: "Where AI Can Help",
        id: "where-ai-can-help",
      },
      {
        type: "p",
        html: "There are two kinds of AI tools for this job, and they solve different steps. Culling tools look for technical defects and duplicates, which is ideal for pass one. AI photo pickers judge artistic qualities, which helps with pass two and with digging through a large archive. <a href='/ai_photo_picks/'>Photoreka Picks</a> is the second kind: you drop up to 5,000 photos, an AI jury scores each one on eight artistic criteria (aesthetics, composition, storytelling, originality, message, humor, visual games and spontaneity) and writes a one- or two-sentence critique explaining its score. You can then switch between street, documentary, landscape or award juries and watch the ranking reorder itself. Your originals never leave your device: only a small thumbnail of each photo is sent for judging.",
      },
      {
        type: "p",
        html: "Use it as a second opinion, not a verdict. The value is not that the AI is always right, but that it looks at every frame with the same eye, never gets tired at photo 600, and has no memory of how cold it was when you took the shot. If you want the same second pass permanently across your body of work, that is what <a href='/ai_photo_culling/'>Photoreka's AI culling</a> and <a href='/photo_scoring/'>Photo Scoring</a> do inside an account, on up to 50,000 of the photos you kept. And once you have your final set, <a href='/blog/how-to-sequence-photos/'>putting it in order</a> is the last step of the edit.",
      },
      {
        type: "cta",
        eyebrow: "Find your best photos",
        title: "Let an AI jury rank your next shoot",
        text: "Try Picks free with 10 of your own photos: scores on eight criteria and a written critique for every frame. No account, no card.",
        buttonLabel: "Discover Picks",
        action: "link",
        href: "/ai_photo_picks/",
      },
    ],
  },
  {
    slug: "how-to-add-gps-location-to-photos",
    title:
      "How to Add GPS Location to Photos Already Taken (Even Without a GPS Camera)",
    seoTitle: "How to Geotag Photos Already Taken: 4 Ways, Even Without GPS",
    excerpt:
      "Your camera never recorded where you were, and now your archive is a map with no pins. Four ways to geotag photos after the fact — a GPS track, a map and your memory, a visual search, or AI that reads the place from the picture — and how to choose between them.",
    description:
      "Add GPS location to old photos in 4 ways: a GPX track in Lightroom or exiftool, pins on a map, a visual search, or AI that recognizes the place. No GPS camera needed.",
    keywords:
      "how to add gps location to photos, add gps to photos already taken, how to geotag photos already taken, geotag photos without gps, add location to old photos, add gps data to photos, add gps coordinates to photos in bulk, geotag photos lightroom classic, lightroom tracklog gpx, exiftool geotag gpx, geotag scanned slides, add location to scanned photos, geotag dslr photos without gps, ai photo geolocation, bulk exif gps editor",
    category: "Photography Tips",
    tags: ["Geotagging", "EXIF GPS", "Lightroom Classic", "Geo Recovery"],
    coverImage: "/blog/geotag_photos.webp",
    publishedAt: "2026-11-09",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "Most cameras ever sold never recorded where a photo was taken. If you shot with a DSLR, a mirrorless body without a phone link, or film you later scanned, your archive probably holds thousands of photos with a date and no place. That gap matters more than it seems: location is how most people remember a trip, how catalogs build their map view, and one of the fastest ways to find a photo years later. <strong>You can add it afterwards.</strong> The right method depends on what you still have: a GPS track, your memory, or only the photos themselves.",
      },
      {
        type: "h2",
        text: "What Geotagging Actually Writes",
        id: "what-geotagging-writes",
      },
      {
        type: "p",
        html: "Geotagging means writing GPS coordinates — latitude, longitude and, optionally, altitude — into the EXIF metadata of the image file. Once they are there, every EXIF-aware app (Lightroom, Capture One, Apple Photos, Google Photos, Windows Explorer) can show the photo on a map, and the location travels with the file wherever you copy it.",
      },
      {
        type: "p",
        html: "One trap is worth knowing before you start: <strong>some apps store the location only in their own catalog, not in the file.</strong> Lightroom Classic, for example, keeps metadata changes in its catalog until you save metadata to the file or turn on automatic XMP writing, and for proprietary RAW formats it writes an XMP sidecar next to the original instead of touching it. If you want the location to survive a change of software, make sure it ends up in the file or in its sidecar.",
      },
      {
        type: "h2",
        text: "Choose a Method by What You Still Have",
        id: "choose-a-method",
      },
      {
        type: "list",
        items: [
          "A GPS track from your phone, a watch or a logger, recorded while you were shooting: match it to the photos by time. It is the most precise method.",
          "Your memory of where each set was taken: place the photos on a map by hand, or write the coordinates in bulk.",
          "One mystery photo of a known landmark: a visual search will usually name the place in seconds.",
          "Nothing but the photos, and far too many to place by hand: AI visual geolocation reads the place from the image itself.",
        ],
      },
      {
        type: "h2",
        text: "Method 1: Match a GPS Track to Your Photos",
        id: "gps-track",
      },
      {
        type: "p",
        html: "If a GPS logger was running while you shot — a tracking app on your phone, a sports watch, a dedicated logger — you already know where every photo was taken. That information simply lives in a separate file, usually a GPX. Geotagging software compares each photo's capture time with the track and gives the photo the position you were at in that moment.",
      },
      {
        type: "p",
        html: "In <strong>Lightroom Classic</strong>, open the Map module, load the GPX file with Map → Tracklog → Load Tracklog, select the photos and choose Auto-Tag Selected Photos. On the command line, <a href='https://exiftool.org/geotag.html' target='_blank' rel='noopener'>exiftool</a> does the same for a whole folder with <code>exiftool -geotag track.gpx ./photos</code>. digiKam's Geolocation Editor and HoudahGeo on the Mac offer the same matching with a map preview.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Check the camera clock first",
        html: "Track matching only works if the camera clock and the track agree, and camera clocks drift or stay on home time when you travel. The classic trick: at the start of a trip, photograph your phone's clock with the camera. The difference between the time shown on screen and the time recorded in that photo is the offset to enter in Lightroom (Map → Tracklog → Set Time Zone Offset) or in exiftool before matching.",
      },
      {
        type: "h2",
        text: "Method 2: Place Photos on a Map by Hand",
        id: "map-by-hand",
      },
      {
        type: "p",
        html: "If you remember where you were, a map is enough. In Lightroom Classic's Map module you can drag a selection of photos onto the map, or search for a place, right-click it and add its coordinates to the selected photos. digiKam, Mylio and Apple Photos have similar tools. When a whole folder was shot in one place, exiftool writes the coordinates in a single line, for example <code>exiftool -GPSLatitude=40.4168 -GPSLatitudeRef=N -GPSLongitude=3.7038 -GPSLongitudeRef=W ./madrid</code>.",
      },
      {
        type: "p",
        html: "This works well for a trip you remember day by day. It stops working at scale: placing ten years of travel folder by folder is a weekend you will never find, and memory fails exactly where you need it most — which of the three villages on that road was this one?",
      },
      {
        type: "h2",
        text: "Method 3: One Mystery Photo? Try a Visual Search",
        id: "visual-search",
      },
      {
        type: "p",
        html: "For a single photo of something recognisable — a cathedral, a bridge, a famous viewpoint — a visual search such as Google Lens often names the place in seconds. It is free and perfect for the odd mystery shot. It is not a geotagging workflow, though: it works one image at a time, it names a landmark instead of writing coordinates into your file, and it has little to say about a street, a beach or a mountain road that isn't famous.",
      },
      {
        type: "h2",
        text: "Method 4: No Track, No Memory: AI Visual Geolocation",
        id: "ai-geolocation",
      },
      {
        type: "p",
        html: "The hardest case is also the most common one: an archive with no track and a fading memory. Years of DSLR travel, an inherited collection, a box of scanned slides. Here the only source of location is the photograph itself. AI visual geolocation reads the same clues a well-travelled person would: architecture and building materials, street signs and the script they are written in, road markings, vegetation, the shape of the landscape, the quality of the light.",
      },
      {
        type: "p",
        html: "Honest expectations matter, because this is inference, not measurement:",
      },
      {
        type: "list",
        items: [
          "Precision is usually city or district level. A recognisable landmark can place a photo on a specific square or street, but that is the exception. City level is enough for a map of your archive, for search and for captions, though not for finding the exact spot where the tripod stood.",
          "Outdoor photos with context work best: streets, buildings, landscapes and signage, in wide or medium framing and in daylight.",
          "Portraits, interiors, studio, macro and abstract shots carry little geographic information and usually can't be placed.",
          "A good tool says 'unknown' instead of guessing. A wrong pin is worse than no pin, because you will trust it later.",
          "You should review and correct every placement on a map before anything is written into your files.",
        ],
      },
      {
        type: "p",
        html: "On a large batch this is where AI earns its place. A person can place a hundred photos in an evening; a model goes through thousands, and you only fix the pins that look wrong.",
      },
      {
        type: "image",
        alt: "World map showing clusters of photo thumbnails placed across Europe, Africa, Asia and Australia by AI visual geolocation",
        caption:
          "A travel archive with no GPS data, placed on the world map by AI visual geolocation.",
        src: "/ai_geoinference/1.webp",
      },
      {
        type: "h2",
        text: "Scanned Slides and Negatives",
        id: "scanned-film",
      },
      {
        type: "p",
        html: "Film scans are a special case, because the file carries the date of the scan, not the day you took the photo. That rules out track matching even if you had a track. Your options are the box label and your memory, a map by hand, or visual geolocation, which doesn't care when the scan was made. If you also want to fix the capture date (in Lightroom Classic, Metadata → Edit Capture Time), do it in the same session, so the archive ends up both dated and placed.",
      },
      {
        type: "h2",
        text: "Geotag Your Photos with Photoreka",
        id: "photoreka",
      },
      {
        type: "p",
        html: "Photoreka has two tools for this, depending on whether you want a one-off job or locations inside your catalog.",
      },
      {
        type: "p",
        html: "<a href='/ai_geo_recovery/'>Geo Recovery</a> is the one-off option, with no account. You drop a batch of JPEG, PNG or WebP files into the browser; your originals stay on your device and only small thumbnails are sent for analysis. The AI places every photo it can locate on a map, marks the rest as unknown, and lets you move any pin or search for the right place by name. When you download, you get your original files back with the GPS coordinates written into their EXIF. It costs €0.012 per photo, VAT included, with a €2.40 minimum per batch, paid once. If you aren't sure your photos are suitable, you can test up to 10 of them for free first. RAW files aren't supported yet; for those, use the track or map methods above, or geotag the JPEGs you export.",
      },
      {
        type: "p",
        html: "If you already use Photoreka, <a href='/ai_geo_inference/'>AI Geo-Inference</a> does the same job inside your catalog. It places photos without GPS on your world map, shows a free forecast of how many are likely to be located before you spend any credits, and works on photos synced from Lightroom Classic. It enriches your catalog rather than rewriting your files.",
      },
      {
        type: "image",
        alt: "Adjust location dialog on a city map, showing a street portrait, the place the AI inferred and a search box to choose a different location",
        caption:
          "Every placement can be corrected: search for the right place by name and your choice replaces the AI's guess.",
        src: "/ai_geoinference/5.webp",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Location works both ways",
        html: "Coordinates are useful in your archive and risky in public. A photo shared with GPS in its EXIF can reveal where you live, or where a nest or a quiet spot is. Many platforms strip location on upload, but a file sent by email or shared from a cloud folder keeps it. When you export for the web, remove it: in Lightroom Classic, tick Remove Location Info in the Metadata section of the Export dialog.",
      },
      {
        type: "cta",
        eyebrow: "Geotag photos already taken",
        title: "Put your archive back on the map",
        text: "Test up to 10 photos for free, then geotag the whole batch: review every pin and download your originals with GPS in their EXIF. No account, no subscription.",
        buttonLabel: "Try Geo Recovery",
        action: "link",
        href: "/ai_geo_recovery/",
      },
    ],
  },
  {
    slug: "how-to-find-your-photography-style",
    title:
      "How to Find Your Photography Style (It's Already in Your Archive)",
    excerpt:
      "Every guide gives the same advice: look back at your work and notice what you repeat. Almost none explains how to do that with 20,000 photos. A practical method to find, describe and develop your photography style from the photos you've already taken.",
    description:
      "A practical method to find your photography style: audit what you already shoot, break style into subject, light, colour, composition and mood, put it into words for a bio or portfolio, and develop it on purpose.",
    keywords:
      "how to find your photography style, find your photography style, photography style, how to describe your photography style, develop your photography style, what is my photography style, personal photography style, how to find your style in photography, photographic voice, signature photography style, photography style examples, understand my photography style, photography style analysis, ai photography style analysis",
    category: "Photography Tips",
    tags: ["Photography Style", "Body of Work", "ChatLab", "Reports"],
    coverImage: "/blog/photography_style.webp",
    publishedAt: "2026-11-09",
    readingMinutes: 8,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    promo: "critique",
    content: [
      {
        type: "p",
        html: "Style is what people recognise in your photos before they read your name. Most advice on finding it comes down to one instruction: look back at your work and notice what you keep doing. It's good advice, but it assumes you can actually see your work. With a few hundred photos you can. With twenty thousand spread across folders, drives and years, you see your last shoot and a handful of favourites, and the pattern stays invisible. <strong>Your style already exists; the hard part is seeing it.</strong>",
      },
      {
        type: "h2",
        text: "Style Is What You Repeat, Not What You Admire",
        id: "style-is-repetition",
      },
      {
        type: "p",
        html: "There are two lists in every photographer's head. One is the work you admire: the photographers you follow, the books on your shelf. The other is the work you actually make. Style lives in the second list. It is the sum of the decisions you take without thinking — where you stand, when you press the shutter, what you leave out of the frame — repeated across hundreds of photos.",
      },
      {
        type: "p",
        html: "That is why style is found rather than chosen. Your influences tell you where you'd like to go; your archive tells you where you are. The two rarely match, and the gap between them is useful information, not a failure.",
      },
      {
        type: "h2",
        text: "The Five Layers of a Style",
        id: "five-layers",
      },
      {
        type: "p",
        html: "“Style” is too vague to analyse in one go. Break it into layers and look at each one separately:",
      },
      {
        type: "list",
        items: [
          "Subject: what you point the camera at — people, streets, landscapes, details — and, just as telling, what you never photograph.",
          "Light: hard or soft, golden hour or midday, backlight, night, flash.",
          "Colour and tone: your palette, warm or cold, saturated or muted, colour or black and white, high or low contrast.",
          "Composition: how close you stand, how much empty space you leave, symmetry or tension, a centred subject or one pushed to the edge, a single layer or several.",
          "Moment and mood: the decisive instant or stillness; humour, melancholy, tension, intimacy.",
        ],
      },
      {
        type: "p",
        html: "Editing sits on top of all five, but it is the thinnest layer. A preset can give a set of photos a common look; it can't give them a common way of seeing. If your photos only look alike after the preset, the style is in the preset, not in you.",
      },
      {
        type: "h2",
        text: "Step 1: Audit What You Actually Shoot",
        id: "audit",
      },
      {
        type: "p",
        html: "Start from the photos you kept over the last two or three years, not from everything on the card: rejects are noise. Pick thirty to fifty favourites by instinct, without thinking too hard, and lay them out together — a grid in your catalog, a contact sheet, prints on a table. Then go layer by layer and write down what dominates.",
      },
      {
        type: "p",
        html: "Count instead of judging. “Twelve of forty are backlit” or “almost nothing is shot closer than three metres” is far more useful than “I like moody light”. Numbers expose habits you would never describe on your own.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Borrow a stranger's eyes",
        html: "Show twenty of those photos to someone who doesn't know your work and ask them to describe the set in three words. The words they repeat are how your work reads from the outside — which is exactly what a style is.",
      },
      {
        type: "h2",
        text: "Step 2: Look Across Years, Not Across One Shoot",
        id: "across-years",
      },
      {
        type: "p",
        html: "A single trip always has a look, because the place imposes it. Style is what survives a change of place and subject: the same distance, the same light, the same palette in Lisbon and in your own neighbourhood. Compare shoots from different years and different genres, and keep only what appears in all of them.",
      },
      {
        type: "p",
        html: "Do the same across time. Put a year from your early work next to the last twelve months. What did you drop? What appeared and stayed? Style is not fixed, and seeing its direction is often more useful than seeing where it stands today.",
      },
      {
        type: "h2",
        text: "Step 3: Put Your Style into Words",
        id: "describe-your-style",
      },
      {
        type: "p",
        html: "Sooner or later you need a sentence: for a bio, an artist statement, a portfolio introduction, a client brief or a contest entry. A simple structure works: <strong>subject + light or colour + composition + mood</strong>. For example:",
      },
      {
        type: "list",
        items: [
          "“Quiet urban scenes in soft, low light, framed from a distance with plenty of empty space.”",
          "“Close, warm, candid portraits of people at work, in available light.”",
          "“Graphic black-and-white street photography built on hard shadows and layered frames.”",
        ],
      },
      {
        type: "p",
        html: "Avoid a genre label on its own (“I'm a street photographer”) and adjectives that describe everyone (“authentic”, “unique”, “timeless”). The test for a good description: could a stranger pick your photos out of a pile using only your sentence?",
      },
      {
        type: "h2",
        text: "Step 4: Develop It on Purpose",
        id: "develop",
      },
      {
        type: "list",
        items: [
          "Edit tighter. Style becomes visible when you stop showing the photos that don't belong.",
          "Shoot a project with a constraint: one lens, one neighbourhood, one season. Constraints force you to repeat decisions, and repetition is what a style is made of.",
          "Build series, not single images. A series reveals consistency, or the lack of it, faster than anything else.",
          "Look at the gaps. What you never shoot is information too. Try it on purpose once and see whether it belongs.",
          "Repeat the audit every year and compare the two descriptions.",
        ],
      },
      {
        type: "p",
        html: "For the first and third points, our guides on <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos</a> and <a href='/blog/how-to-sequence-photos/'>how to sequence photos</a> cover the method step by step.",
      },
      {
        type: "h2",
        text: "Common Traps",
        id: "common-traps",
      },
      {
        type: "list",
        items: [
          "Confusing a preset with a style.",
          "Copying a photographer you admire instead of finding what you genuinely share with them.",
          "Forcing consistency too early: style needs volume before it shows.",
          "Judging only from your latest shoot, which reflects the place more than you.",
        ],
      },
      {
        type: "h2",
        text: "Seeing a Whole Archive at Once",
        id: "whole-archive",
      },
      {
        type: "p",
        html: "The audit above works with fifty photos. It breaks with twenty thousand, which is exactly where a long-term style shows. This is where software can help — not by telling you what your style should be, but by showing what you already do across everything you kept.",
      },
      {
        type: "p",
        html: "Photoreka analyses every photo you keep — subject, light, colour, composition and mood, plus eight artistic scores — and gives you several ways to look at the result.",
      },
      {
        type: "p",
        html: "The <a href='/blog/catalog-3d-universe-not-a-grid/'>2D/3D Atlas</a> places your whole catalog on one map, grouped by what the images actually look like: the dense regions are the work you keep returning to, and the empty space is the work you haven't made yet.",
      },
      {
        type: "image",
        alt: "2D Atlas of a photo catalog with clusters of thumbnails on a dark map and a side panel listing detected patterns such as People On Pathways and Red Rock Canyons",
        caption:
          "The Atlas groups a catalog by visual and stylistic similarity and names the patterns it finds.",
        src: "/report/2.webp",
      },
      {
        type: "p",
        html: "Reports summarise your dominant colour profiles, moods and recurring motifs, your strengths and gaps across the scoring criteria, and how your scores evolved month by month. They also name the narrative and contextual patterns that run through your work, each with example photos.",
      },
      {
        type: "image",
        alt: "Report showing narrative patterns such as Marketplace Narratives and Metropolitan Pathways, each with a written description and example photos",
        caption:
          "Narrative and contextual patterns detected across a collection: the recurring themes, written out with examples.",
        src: "/report/3.webp",
      },
      {
        type: "p",
        html: "And you can simply ask. <a href='/photo_chat/'>ChatLab</a> answers questions such as “Which collection best represents my style?”, “How has my style changed since 2022?” or “What's my most common lighting?” with your own photos as evidence. On the <a href='/ai_photo_storyboard/'>storyboard canvas</a>, an assistant that sees the board describes what holds a set of photos together — a useful first draft of the sentence from step 3.",
      },
      {
        type: "image",
        alt: "Storyboard canvas with street portraits laid out on a board and a chat panel describing the set as an exploration of urban experience that balances intimate portraiture with layered compositions",
        caption:
          "Asked about a board of portraits, the assistant puts its common thread into words and suggests photos from the archive that fit it.",
        src: "/canvas/chatlab.webp",
      },
      {
        type: "p",
        html: "Treat it as the stranger from step 1, but one who has looked at every photo instead of twenty. The sentence that describes your style is still yours to write. It works best on a curated body of work: first insights appear from around a hundred photos, and patterns over time become meaningful with a few hundred spread across years.",
      },
      {
        type: "p",
        html: "If you would rather have that outside reading written down, an <a href='/photography_portfolio_review/'>AI photography portfolio review</a> does it for 20 to 30 photographs: the report includes a style profile counted photo by photo — the devices that carry your pictures, where the camera stands and how close — next to your strengths as an author and the habits that could harden into a formula.",
      },
      {
        type: "cta",
        eyebrow: "See your style from the outside",
        title: "Explore a real photographer's catalog",
        text: "The demo includes the Atlas, a style report and ChatLab on a real, already-curated archive. Nothing to install.",
        buttonLabel: "Try the Demo",
        action: "demo",
      },
    ],
  },
  {
    slug: "white-border-instagram-photos",
    title:
      "How to Add White Borders to Instagram Photos — in Bulk and Without Cropping",
    excerpt:
      "You framed a landscape in 3:2 and Instagram wants to cut the sides off. A white border keeps the whole photo and makes every post in a carousel the same shape. Which canvas size to pick, the ways to add borders, and how to frame a whole batch at once for free.",
    description:
      "How to post full photos on Instagram without cropping: why photographers add white borders, which aspect ratio to use (4:5, 3:4, 1:1, 9:16), how to handle mixed carousels, and how to add borders to many photos at once for free.",
    keywords:
      "white border instagram, add white border to photos for instagram, how to post full photo on instagram without cropping, instagram border, white frame instagram photo, add border to multiple photos at once, batch add white border to photos, bulk photo border free, instagram 4:5 border, instagram 3:4 photo, instagram carousel different sizes, post landscape photo on instagram without cropping, white border app alternative, free photo framer online",
    category: "Photography Tips",
    tags: ["Instagram", "White Borders", "Free Framer", "Batch Editing"],
    coverImage: "/blog/instagram_white_borders.webp",
    publishedAt: "2026-11-09",
    readingMinutes: 6,
    author: { name: "Photoreka Team", role: "Product" },
    toc: true,
    content: [
      {
        type: "p",
        html: "You composed a landscape in 3:2, every centimetre of it on purpose, and Instagram offers to cut off the sides. The white border is the photographers' answer: place the whole photo on a canvas of the shape Instagram likes, fill the rest with white, and nothing gets cropped. It is simple, it looks deliberate — and done one photo at a time it eats an evening. <strong>Here is how to choose the canvas and frame a whole batch in one go.</strong>",
      },
      {
        type: "h2",
        text: "Why Photographers Add White Borders",
        id: "why-white-borders",
      },
      {
        type: "list",
        items: [
          "No cropping. The audience sees the photo as you framed it, not Instagram's guess at the important part.",
          "Mixed carousels stay intact. Instagram gives every slide of a carousel the shape of the first one. Put verticals and horizontals on the same canvas and none of them loses its edges.",
          "A consistent feed. Every post has the same shape and the same margin, which reads like a gallery wall instead of a pile of crops.",
          "Breathing room. The white separates the photo from the posts around it, so the eye stays on the image for a moment longer.",
        ],
      },
      {
        type: "h2",
        text: "Pick the Right Canvas Shape",
        id: "aspect-ratio",
      },
      {
        type: "p",
        html: "The border is defined by the canvas, not by the photo. Choose the canvas shape first and keep it for the whole post:",
      },
      {
        type: "list",
        items: [
          "4:5 (portrait): the classic tall feed format and the safest default. It takes much more vertical space in the feed than a square or a horizontal post.",
          "3:4 (vertical): the same shape as the thumbnails on your profile grid, so the grid shows the whole post, border included, instead of trimming it.",
          "1:1 (square): the original Instagram format. It takes the least space in the feed but gives the most uniform, old-school grid.",
          "9:16 (story): for stories, where an unframed horizontal photo looks lost in the middle of the screen.",
        ],
      },
      {
        type: "p",
        html: "A horizontal photo on a vertical canvas will always have more white above and below than on the sides; that is the trade-off for not cropping. What makes it look intentional is a <strong>consistent margin</strong>: the same thin border on the sides of every photo, whatever its orientation.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "One canvas per carousel",
        html: "Decide the canvas before you frame, and frame every photo of the carousel with the same ratio and the same margin. Mixing a 4:5 border with an unframed square makes the second slide look like a mistake.",
      },
      {
        type: "h2",
        text: "Ways to Add the Border",
        id: "ways-to-add-borders",
      },
      {
        type: "h3",
        text: "Phone apps",
        id: "phone-apps",
      },
      {
        type: "p",
        html: "Apps such as White Border or Whitagram are quick for a single photo straight from the camera roll. For batches they are less generous: free versions usually cap how many photos you can frame at once, show ads or ask for a purchase to unlock batch export. Fine for one post a week, tedious for a trip.",
      },
      {
        type: "h3",
        text: "Photoshop or Lightroom",
        id: "photoshop-lightroom",
      },
      {
        type: "p",
        html: "In Photoshop you can record an action that enlarges the canvas and run it with File → Automate → Batch. It works, but the canvas you need depends on each photo's shape, so one action rarely fits both verticals and horizontals. Lightroom Classic has no border option in its export dialog; you need an export plugin such as LR/Mogrify, or the Print module's Print to JPEG workaround, one layout at a time.",
      },
      {
        type: "h3",
        text: "A free batch tool in the browser",
        id: "batch-tool",
      },
      {
        type: "p",
        html: "<a href='/framer/'>Free Framer</a> is the tool we built for exactly this job. You drop as many photos as you like, choose a canvas — Instagram presets for 1:1, 3:4, 4:5 and 9:16, plus classic, cinema and print ratios — set the margin and the frame colour, and download everything as a ZIP. There is no account, no watermark and no batch limit, and the photos are processed in your browser instead of being uploaded to a server.",
      },
      {
        type: "image",
        alt: "Free Framer interface with a grid of canvas presets for Instagram, Facebook, X and LinkedIn, a preview of a photo with a white border, a margin slider and frame colour swatches",
        caption:
          "Free Framer: choose a canvas preset, set the margin and colour, and every selected photo gets the same frame.",
        src: "/home/free_framer.webp",
      },
      {
        type: "h2",
        text: "Step by Step with Free Framer",
        id: "step-by-step",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open Free Framer and drop the photos for the post — or a whole month of posts.",
          "Choose the Instagram preset: 4:5 or 3:4 for the feed, 9:16 for stories.",
          "Set the margin, and check one horizontal and one vertical photo in the preview before going further.",
          "Pick the frame colour: white for a gallery look, black for night and moody work, or grey, warm grey, cream or beige.",
          "Download all the framed photos as a ZIP and post them.",
        ],
      },
      {
        type: "h2",
        text: "Before You Post: Choose the Photos",
        id: "choose-the-photos",
      },
      {
        type: "p",
        html: "A border makes a photo look finished; it doesn't make it better. The decision that matters more is which photos earn a post, and in what order the slides of a carousel should go. Our guides on <a href='/blog/how-to-pick-your-best-photos/'>how to pick your best photos</a> and <a href='/blog/how-to-sequence-photos/'>how to sequence photos</a> cover both. If you want a second opinion before posting, <a href='/ai_photo_picks/'>Photoreka Picks</a> ranks your photos with an AI jury and explains each score in a short critique, and the first 10 photos are free.",
      },
      {
        type: "cta",
        eyebrow: "Frame a whole batch",
        title: "White borders for every photo, in one go",
        text: "Instagram presets, any number of photos, one ZIP. Free, no account, no watermark.",
        buttonLabel: "Open Free Framer",
        action: "link",
        href: "/framer/",
      },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return [...blogPosts]
    .filter((post) => !post.hidden)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug && !post.hidden);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.slug !== slug)
    .slice(0, limit);
}

export function formatBlogDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}
