/* ---------- edit your content here ---------- */
export const ME = {
  name: "Marvelous Rose",
  full: "Akorede Rose Marvelous",
  handle: "@marvelousrose02",
  instagram: "https://instagram.com/marvelousrose02",
  github: "https://github.com/rhose1234",
  x: "https://x.com/RoseMarvelous4",
  linkedin: "https://www.linkedin.com/in/rose-marvelous/",
  facebook: "https://web.facebook.com/profile.php?id=100070538305621",
  tiktok: "https://www.tiktok.com/@marvelousrose02",
  medium: "https://medium.com/@marvelousrhose",
  email: "himarvelousrose@gmail.com",
  calendly: "https://calendly.com/marvelousrhose/30min",
};

export type Stat = { n: number; s: string; l: string };
export type Role = { title: string; description: string };
/** A project's case study, at /projects/<slug>. Kept short on purpose: goal is one sentence and features a few words each. result (what changed for the client) and review (the reviewer's name in REVIEWS) are optional and only show once filled in. */
export type CaseStudy = { location: string; builtWith?: string[]; goal: string; features: string[]; result?: string; review?: string };
/** shortTitle is used on the home page when the full name is long. kind is the short label above the title. image is a tall 1200x2800 screenshot and phone a 780x1688 one, both in public/images/projects/. */
export type Project = { slug: string; title: string; shortTitle?: string; kind: string; description: string; link: string; image: string; phone: string; category: 'websites' | 'java'; study: CaseStudy };
export type VideoLinks = { instagram?: string; x?: string; tiktok?: string };
export type UgcVideo = { src: string; cover?: string; length?: string; title?: string; links?: VideoLinks };
export type UgcBrand = { slug: string; name: string; description: string; code?: string; codeLink?: string; logo: string; logoBg: string; videos: UgcVideo[] };

export const STATS: Stat[] = [
  { n: 10, s: "+", l: "Client websites shipped" },
  { n: 200, s: "+", l: "Video Contents" },
  { n: 4, s: "", l: "Brands for UGC" },
];

export const TOOLS = ["Next.js", "React js", "Javascript", "TypeScript", "Tailwind", "Bootstrap", "HTML", "CSS", "Wordpress", "Shopify", "Java", "MSSQL", ];

export const UGC_SKILLS = ["Content Creator", "UGC Creator", "User-Generated Content"];

export const ROLES: Role[] = [
  { title: "Software Engineer", description: "Growing as a software engineer, building functional applications with JavaScript, Java, and MSSQL." },
  { title: "Web Developer", description: "Helping business owners build functional websites and web apps for their businesses on the internet." },
  { title: "UGC Creator", description: "Creating relatable short-form video content that helps brands connect with their audiences." },
];

/* The first three show on the home page; all of them are on /projects, the very first on the wide card. */
export const WORK: Project[] = [
  {
    slug: "noebimm", title: "NOEBIMM", kind: "Bridal & fashion", category: "websites",
    description: "Bridal and occasion wear, made to measure in London and Kent.",
    link: "https://noebimm.com/", image: "/images/projects/noebimm.jpg", phone: "/images/projects/noebimm-phone.jpg",
    study: {
      location: "London & Kent, UK", builtWith: ["WordPress", "Elementor", "WooCommerce", "MailPoet"],
      goal: "Let the gowns make the first impression, then lead brides to a consultation.",
      features: ["Looks shown piece by piece", "Enquiries about a specific look", "Online appointments", "Ready-to-wear shop"],
    },
  },
  {
    slug: "fortomo", title: "Fortomo International", shortTitle: "Fortomo", kind: "Online store", category: "websites",
    description: "Tyres, batteries and car parts, delivered in Lagos.",
    link: "https://www.fortomointl.com/", image: "/images/projects/fortomo.jpg", phone: "/images/projects/fortomo-phone.jpg",
    study: {
      location: "Lagos, Nigeria", builtWith: ["Next.js"],
      goal: "Get drivers to the right tyre fast, and give businesses a way to buy in bulk.",
      features: ["Search by tyre size", "Filters for price, brand and vehicle", "Cart, wishlist and accounts", "Quotes for bulk orders"],
    },
  },
  {
    slug: "jb-studios", title: "JB Studios Production", shortTitle: "JB Studios", kind: "Photography studio", category: "websites",
    description: "A photography studio in Northampton, UK.",
    link: "https://jbstudiosproduction.co.uk/", image: "/images/projects/jb-studios.jpg", phone: "/images/projects/jb-studios-phone.jpg",
    study: {
      location: "Northampton, UK", builtWith: ["WordPress", "Elementor", "WooCommerce", "MailPoet"],
      goal: "Let the photos do the talking, and make booking a shoot simple.",
      features: ["Portfolio by type of shoot", "Clear package prices", "Online booking", "Shop for frames and extras"],
    },
  },
  {
    slug: "brookside", title: "BrookSide Supports", kind: "Healthcare", category: "websites",
    description: "Private nursing at home in Ottawa, Canada.",
    link: "https://www.brooksidesupport.ca/", image: "/images/projects/brookside.jpg", phone: "/images/projects/brookside-phone.jpg",
    study: {
      location: "Ottawa, Canada", builtWith: ["Next.js"],
      goal: "Help families feel at ease and book a first conversation.",
      features: ["Prices in the open", "Free consultation booking", "Services in plain words", "Phone, email and WhatsApp"],
    },
  },
  {
    slug: "mesktomo", title: "MESKTOMO Logistics", kind: "Logistics", category: "websites",
    description: "Logistics and warehousing across Nigeria and beyond.",
    link: "https://mesktomolog.com/", image: "/images/projects/mesktomo.jpg", phone: "/images/projects/mesktomo-phone.jpg",
    study: {
      location: "Lagos, Nigeria", builtWith: ["React"],
      goal: "Make a wide range of services clear, and turn visitors into quote requests.",
      features: ["Detailed quote form", "Every service explained", "Container tracking link", "Industry articles"],
    },
  },
  {
    slug: "adatheva", title: "AdaTheVA HealthTech Academy", kind: "Online academy", category: "websites",
    description: "Training for remote healthcare careers.",
    link: "https://adathevahealthtech.com/", image: "/images/projects/adatheva.jpg", phone: "/images/projects/adatheva-phone.jpg",
    study: {
      location: "Online", builtWith: ["HTML", "CSS", "JavaScript"],
      goal: "Show career changers who's teaching, what they'll learn and how to enrol.",
      features: ["Courses easy to compare", "Founder's story up front", "Enrol buttons on every course", "Contact form and WhatsApp"],
      review: "Adaobi Iloduba",
    },
  },
  {
    slug: "carespaceng", title: "Carespaceng", kind: "Counselling & therapy", category: "websites",
    description: "Counselling and therapy in Lagos and online.",
    link: "https://carespacenig.com/", image: "/images/projects/carespaceng.jpg", phone: "/images/projects/carespaceng-phone.jpg",
    study: {
      location: "Lagos, Nigeria", builtWith: ["WordPress", "Elementor", "WooCommerce"],
      goal: "Feel calm and private, and make booking a first session easy.",
      features: ["Book and pay in one place", "A booking link for each therapy", "Meet the therapist", "Clarity calls and WhatsApp"],
    },
  },
  {
    slug: "peosa", title: "Peosa Cosmetics", kind: "Online store", category: "websites",
    description: "Skincare from Benin City, delivered across Nigeria.",
    link: "https://peosacosmetics.com/", image: "/images/projects/peosa.jpg", phone: "/images/projects/peosa-phone.jpg",
    study: {
      location: "Benin City, Nigeria", builtWith: ["Shopify"],
      goal: "Help shoppers find the right product, or pick a ready-made set.",
      features: ["Bundles first", "Shop by category", "WhatsApp help", "Skincare guides"],
    },
  },
  {
    slug: "bloomview", title: "BloomView Living Support", kind: "Supported living", category: "websites",
    description: "Supported living for adults across Kent.",
    link: "https://bloomviewlsltd.co.uk/", image: "/images/projects/bloomview.jpg", phone: "/images/projects/bloomview-phone.jpg",
    study: {
      location: "Kent, UK", builtWith: ["React"],
      goal: "Be clear and warm for families and care professionals alike.",
      features: ["Services in plain words", "Free call booking", "FAQ page", "Soft, friendly look"],
    },
  },
  {
    slug: "theprofixr", title: "TheProfixr", kind: "Tech brand", category: "websites",
    description: "Branding, websites and apps for growing businesses.",
    link: "https://theprofixr.com/", image: "/images/projects/theprofixr.jpg", phone: "/images/projects/theprofixr-phone.jpg",
    study: {
      location: "Online", builtWith: ["Next.js"],
      goal: "Explain a wide range of services simply, and show real work.",
      features: ["Services in three groups", "Free business scan", "Client case studies", "Articles"],
    },
  },
];

/* Client reviews, shown as chat messages in the "Reviews" section. Only real reviews from real clients, in their own words.
   Separate paragraphs in a quote with a blank line (\n\n). Add one like:
   { name: "Client name", company: "Their company", service: "Website", quote: "…", rating: 5, source: "Google" } */
export const GOOGLE_REVIEWS = "https://share.google/m1TjFz4xjgbHpVgRb";
export type Review = { name: string; company?: string; service: string; quote: string; rating?: number; date?: string; source?: string };
export const REVIEWS: Review[] = [
  {
    name: "Adaobi Iloduba",
    service: "Website",
    quote: "Huge thanks to Rose for bringing my vision to life! The website turned out clean, modern, and so intuitive for my students and visitors. From communication to execution, the delivery was smooth, professional and on point. I couldn't be happier with the outcome. I give a 10/10 recommendation!",
    rating: 5,
    source: "Google",
  },
  {
    name: "Olatunbosun Adebola",
    service: "Website",
    quote: "Working with her to develop our website was an excellent experience. She was professional, creative, patient, and very attentive to our needs throughout the entire process.\n\nShe understood our vision and transformed it into a clean, modern, user-friendly website that we are genuinely proud of. She also paid attention to the little details and was always willing to make adjustments and improvements whenever necessary.\n\nHer communication, professionalism, and commitment to delivering quality work really stood out. I would highly recommend her to anyone looking for a skilled and reliable website developer. She did an amazing job, and we truly appreciate her effort!",
    rating: 5,
    source: "Google",
  },
  {
    name: "Victor Opara",
    service: "Business website",
    quote: "While looking for a web designer to create my business website, I saw Marvelous and my first impression was that she will deliver and truly she did. From the start she was very responsive, knowledgeable and professional. The work was done highest standard and with precision. I have a website that is functional, appealing and presentable. Thanks to Marvelous.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Ayodeji Akiwowo",
    service: "Portfolio",
    quote: "Marvelous delivered a 5* personal website! She was responsive and took time to identify my requirements for the website. She was also timely in responding to slight changes and updates as required.\n\nThank you very much Marvelous!",
    rating: 5,
    source: "Google",
  },
  {
    name: "Amaka Mercy",
    service: "Web design",
    quote: "Marvelous is so lovely to work with and she did an excellent job with my web design",
    rating: 5,
    source: "Google",
  },
];

/* Your UGC rate card, shown on the UGC page (/ugc). While RATES is empty the page says rates are on request.
   Add a package like: { name: "Starter", price: "₦50,000", description: "One video to test the waters", includes: ["1 UGC video (up to 60s)", "1 revision"], featured: false } */
export type RatePackage = { name: string; price: string; description?: string; includes: string[]; featured?: boolean };
export const RATES: RatePackage[] = [
  { name: "Basic", price: "₦150,000", includes: ["1 edited video (15–60 sec)", "2 rounds of script revisions per video", "1 story upload"] },
  { name: "Standard", price: "₦250,000", includes: ["2 edited videos (15–60 sec)", "2 rounds of script revisions per video", "2 story uploads"] },
  { name: "Premium", price: "₦500,000", includes: ["4 edited videos (60–90 sec)", "2 rounds of script revisions per video", "2 photo posts", "3 story uploads"] },
];
/* Terms shown under the packages, added like: { title: "Turnaround", text: "5–7 working days from the brief." } */
export type RateNote = { title: string; text: string };
export const RATE_NOTES: RateNote[] = [
  { title: "Payment before production", text: "After our clarity call, full payment or a deposit is made before I start creating your videos." },
  { title: "Organic use only", text: "Videos in these packages are for organic posting and can't be used to run ads." },
  { title: "Ads are charged separately", text: "Want to run a video as an ad? Ad usage is a separate cost, based on how long you'll run it for." },
  { title: "Posted on all my socials", text: "When I post on my page, it goes out on X, Instagram, Facebook and TikTok." },
  { title: "Your brand gets credit", text: "Every post tags your brand, or adds you as a collaborator where the platform allows it." },
];

/* UGC brands. The description shows on the hanging card and the brand's page; the logo (public/images/ugc/) on the card's back, over logoBg; code is an optional sign-up code, codeLink its referral link.
   Videos go in public/videos/. Paste each post's link into links so its icon opens that post; an empty link opens my profile on that platform instead.
   cover (an image shown before the video plays, in public/images/ugc/covers/), length (shown on the cover) and title are optional, e.g.
   { src: "/videos/ClevaVideo1.mp4", cover: "/images/ugc/cleva-1.jpg", title: "Sending money home", links: { instagram: "https://…", x: "https://…", tiktok: "https://…" } } */
export const UGC_BRANDS: UgcBrand[] = [
  { slug: "cleva", name: "Cleva", description: "A fintech banking app that allows you to receive cross-border payments seamlessly.", code: "ROSE851", codeLink: "https://app.getcleva.com/refer/ROSE851", logo: "/images/ugc/cleva.png", logoBg: "#000000", videos: [
    { src: "/videos/ClevaVideo1.mp4", cover: "/images/ugc/covers/ClevaVideo1.jpg", length: "0:50", links: { instagram: "", x: "", tiktok: "" } },
    { src: "/videos/ClevaVideo2.mp4", cover: "/images/ugc/covers/ClevaVideo2.jpg", length: "1:12", links: { instagram: "", x: "", tiktok: "" } },
    { src: "/videos/ClevaVideo3.mp4", cover: "/images/ugc/covers/ClevaVideo3.jpg", length: "1:08", links: { instagram: "", x: "", tiktok: "" } },
    { src: "/videos/ClevaVideo4.mp4", cover: "/images/ugc/covers/ClevaVideo4.jpg", length: "1:22", links: { instagram: "", x: "", tiktok: "" } },
    { src: "/videos/clevaVideo5.mp4", cover: "/images/ugc/covers/clevaVideo5.jpg", length: "1:35", links: { instagram: "", x: "", tiktok: "" } },
    { src: "/videos/ClevaVideo6.mp4", cover: "/images/ugc/covers/ClevaVideo6.jpg", length: "1:21", links: { instagram: "", x: "", tiktok: "" } },
    { src: "/videos/ClevaVideo7.mp4", cover: "/images/ugc/covers/ClevaVideo7.jpg", length: "0:53", links: { instagram: "", x: "", tiktok: "" } },
  ] },
  { slug: "codebridge-hub", name: "Codebridge Hub", description: "An ed-tech platform where you can learn any tech skill.", logo: "/images/ugc/codebridge-hub.png", logoBg: "#ffffff", videos: [
    { src: "/videos/codebridgehub.mp4", cover: "/images/ugc/covers/codebridgehub.jpg", length: "0:53", links: { instagram: "", x: "", tiktok: "" } },
  ] },
  { slug: "collan", name: "Collan", description: "A community networking platform and shared workspace built for developers, UI/UX designers, tech founders and more.", logo: "/images/ugc/collan.png", logoBg: "#f9f9f9", videos: [
    { src: "/videos/Collan.mp4", cover: "/images/ugc/covers/Collan.jpg", length: "1:10", links: { instagram: "", x: "", tiktok: "" } },
  ] },
  { slug: "linq", name: "Linq", description: "A payments app that makes sending money across borders easier.", logo: "/images/ugc/linq.png", logoBg: "#cdfce6", videos: [
    { src: "/videos/Linq.mp4", cover: "/images/ugc/covers/Linq.jpg", length: "0:37", links: { instagram: "https://www.instagram.com/reel/DgzZI7sNeEf/", x: "", tiktok: "" } },
  ] },
];
/* --------------------------------------------- */
