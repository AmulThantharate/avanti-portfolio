import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

// ===== data/site.js =====
// =========================================================================
// SITE CONSTANTS — edit these once. All placeholder values.
// =========================================================================
const CONTACT_EMAIL = "hello@example.com";
const INSTAGRAM_URL = "https://www.instagram.com/yourhandle/";
const UPI_ID = "yourname@ybl";
const UPI_NAME = "Avanti";
const UPI_NOTE = "Avanti booking";
const UPI_QR = "/media/upi-qr.png";

const INSTAGRAM_HANDLE = `@${INSTAGRAM_URL.replace(
  "https://www.instagram.com/",
  ""
).replace(/\/$/, "")}`;

const SITE = {
  name: "Avanti",
  email: CONTACT_EMAIL,
  instagramUrl: INSTAGRAM_URL,
  instagramHandle: INSTAGRAM_HANDLE,
  upiId: UPI_ID,
  upiName: UPI_NAME,
  upiNote: UPI_NOTE,
  upiQr: UPI_QR,
  kitFilename: "avanti-media-kit-template.html",
  city: "[Your city]",
  edition: "[Year]",
};

// =========================================================================
// MEDIA INVENTORY — drop real files into public/media, then set
// MEDIA_READY to true. Until then every frame renders a designed placeholder.
// =========================================================================
const MEDIA = {
  hero: "/media/hero.jpg",
  heroVideo: "/media/hero.mp4",
  upiQr: UPI_QR,
  looks: [
    "/media/look-01.jpg",
    "/media/look-02.jpg",
    "/media/look-03.jpg",
    "/media/look-04.jpg",
    "/media/look-05.jpg",
    "/media/look-06.jpg",
    "/media/look-07.jpg",
    "/media/look-08.jpg",
  ],
  reels: [
    "/media/reel-01.mp4",
    "/media/reel-03.mp4",
    "/media/reel-05.mp4",
    "/media/reel-08.mp4",
  ],
  reelPosters: [
    "/media/reel-01.jpg",
    "/media/reel-03.jpg",
    "/media/reel-05.jpg",
    "/media/reel-08.jpg",
  ],
  postThumbs: [
    "/media/post-01.jpg",
    "/media/post-02.jpg",
    "/media/post-03.jpg",
    "/media/post-04.jpg",
  ],
  collabVisuals: [
    "/media/collab-01.jpg",
    "/media/collab-02.jpg",
    "/media/collab-03.jpg",
  ],
  testimonialAvatars: [
    "/media/avatar-01.jpg",
    "/media/avatar-02.jpg",
    "/media/avatar-03.jpg",
  ],
};

const MEDIA_READY = false;

const CHAPTERS = [
  { id: "cover", num: "01", nav: "Cover", name: "Cover" },
  { id: "numbers", num: "02", nav: "Numbers", name: "Numbers" },
  { id: "lookbook", num: "03", nav: "Lookbook", name: "Lookbook" },
  { id: "content", num: "04", nav: "The mix", name: "What I post" },
  { id: "collabs", num: "05", nav: "Collabs", name: "Brand collabs" },
  { id: "work", num: "06", nav: "Work", name: "Work with me" },
  { id: "love", num: "07", nav: "Love", name: "Kind words" },
  { id: "contact", num: "08", nav: "Contact", name: "Contact" },
];

const FILTERS = [
  { id: "all", label: "All looks (08)" },
  { id: "reel", label: "Reels (04)" },
  { id: "fit", label: "Fits (03)" },
  { id: "bts", label: "BTS (01)" },
];

const LOOKS = [
  {
    id: 1,
    title: "Denim on denim, undone",
    kind: "Reel",
    cardKind: "Reel",
    type: "reel",
    views: "[XXK views]",
    tone: "clay",
    ratio: "4 / 5",
    top: ["Look 01", "Reel · 9:16"],
    bottom: ["Denim / denim", "Open notes ↔"],
    play: true,
    note: "[Why it worked: add the insight here — the mirror-pan hook, the layering reveal, or the on-screen caption that made people save it.]",
    alt: "Image placeholder for Look 01: Denim on denim, undone. Replace with a Reel still or photo.",
  },
  {
    id: 2,
    title: "Market run, 9 a.m.",
    kind: "Photo set",
    cardKind: "Fit",
    type: "fit",
    views: "[XXK likes]",
    tone: "olive",
    ratio: "3 / 4",
    top: ["Look 02", "Carousel · 4:5"],
    bottom: ["Shot on [camera]", "Open notes ↔"],
    play: false,
    note: "[Why it worked: note the styling trick or carousel structure — e.g. the low-angle crop and the colour story across slides.]",
    alt: "Image placeholder for Look 02: Market run, 9 a.m. Replace with a photo from your carousel.",
  },
  {
    id: 3,
    title: "One shirt, three ways",
    kind: "Reel",
    cardKind: "Reel",
    type: "reel",
    views: "[XXK views]",
    tone: "butter",
    ratio: "1 / 1",
    top: ["Look 03", "Reel · 9:16"],
    bottom: ["1 shirt / 3 looks", "Open notes ↔"],
    play: true,
    note: "[Why it worked: add the repeat-view insight — e.g. the three-outfit reveal was short enough to rewatch.]",
    alt: "Image placeholder for Look 03: One shirt, three ways. Replace with a Reel still.",
  },
  {
    id: 4,
    title: "Butter yellow, black shoes",
    kind: "Photo set",
    cardKind: "Fit",
    type: "fit",
    views: "[XXK likes]",
    tone: "butter",
    ratio: "4 / 5",
    top: ["Look 04", "Carousel · 4:5"],
    bottom: ["Colour study 02", "Open notes ↔"],
    play: false,
    note: "[Why it worked: explain the colour contrast and why the final frame was the saveable one.]",
    alt: "Image placeholder for Look 04: Butter yellow, black shoes. Replace with your outfit photo.",
  },
  {
    id: 5,
    title: "The blazer I thrifted for [price]",
    kind: "Reel",
    cardKind: "Reel",
    type: "reel",
    views: "[XXK views]",
    tone: "ink",
    ratio: "4 / 5",
    top: ["Look 05", "Reel · 9:16"],
    bottom: ["Thrift find", "Open notes ↔"],
    play: true,
    note: "[Why it worked: note the price reveal, the fit check, or the comment prompt that started the thrift conversation.]",
    alt: "Image placeholder for Look 05: The blazer I thrifted. Replace with a Reel still or photo.",
  },
  {
    id: 6,
    title: "Monochrome, warmed up",
    kind: "Photo set",
    cardKind: "Fit",
    type: "fit",
    views: "[XXK likes]",
    tone: "clay",
    ratio: "4 / 3",
    top: ["Look 06", "Carousel · 4:5"],
    bottom: ["Tone on tone", "Open notes ↔"],
    play: false,
    note: "[Why it worked: add the note on tone, texture or the styling detail people asked about in comments.]",
    alt: "Image placeholder for Look 06: Monochrome, warmed up. Replace with your outfit photo.",
  },
  {
    id: 7,
    title: "Backstage at [shoot / collab]",
    kind: "Behind the scenes",
    cardKind: "BTS",
    type: "bts",
    views: "[XXK views]",
    tone: "red",
    ratio: "4 / 5",
    top: ["Look 07", "BTS · 4:5"],
    bottom: ["On set", "Open notes ↔"],
    play: false,
    note: "[Why it worked: note the candid format, the team credit, or the CTA that made this BTS clip perform.]",
    alt: "Image placeholder for Look 07: Backstage at a shoot or brand collaboration. Replace with a behind-the-scenes photo.",
  },
  {
    id: 8,
    title: "The red shoe theory",
    kind: "Reel",
    cardKind: "Reel",
    type: "reel",
    views: "[XXK views]",
    tone: "olive",
    ratio: "3 / 4",
    top: ["Look 08", "Reel · 9:16"],
    bottom: ["One red accent", "Open notes ↔"],
    play: true,
    note: "[Why it worked: add the insight — e.g. the single red accent made the whole look legible in the thumbnail.]",
    alt: "Image placeholder for Look 08: The red shoe theory. Replace with a Reel still.",
  },
];

const STATS = [
  { index: "01", value: "XX.XK", label: "Instagram followers" },
  { index: "02", value: "XXK", label: "Average Reel views" },
  { index: "03", value: "X.X%", label: "Engagement rate" },
  { index: "04", value: "City", label: "Top audience location" },
];

const POSTS = [
  {
    num: "01",
    title: "Outfit of the day",
    desc: "Real-life looks with a styling note you can steal — proportions, colour, and the piece that pulls it together. Shot in natural light, edited warm.",
    tags: ["Styling", "Reel", "Photo set"],
    thumbLabel: ["OOTD", "01"],
    thumbTone: "default",
  },
  {
    num: "02",
    title: "Get ready with me",
    desc: "Getting ready, but make it a mini-film. Chatty, honest and paced for saves — from the first outfit panic to the final mirror check.",
    tags: ["Talking head", "GRWM", "Story-led"],
    thumbLabel: ["GRWM", "02"],
    thumbTone: "butter",
  },
  {
    num: "03",
    title: "Thrift & budget styling",
    desc: "The same aesthetic, a fraction of the spend. Sourcing, price checks, restyling what’s already in the wardrobe, and the hunt that makes it worth it.",
    tags: ["Haul", "Try-on", "Price reveals"],
    thumbLabel: ["Thrift", "03"],
    thumbTone: "olive",
  },
  {
    num: "04",
    title: "Trend breakdowns",
    desc: "A trend, decoded. What’s worth trying, how I’d wear it in real life, and where to find it for less. Educational, not preachy.",
    tags: ["Explainers", "Carousel", "Shop the look"],
    thumbLabel: ["Trends", "04"],
    thumbTone: "ink",
  },
];

const CASES = [
  {
    tone: "ink",
    industry: "[Industry] · Case 01",
    index: "01 / 03",
    brand: "[BRAND LOGO / NAME]",
    title: "[Campaign title]",
    made: ["[1 × Reel + 3 × Stories]", "[concept, styling, edit]", "[usage]"],
    story: "[One line on the brief and the idea that made it work.]",
    results: [
      { label: "Reach", value: "[XXK]" },
      { label: "Saves", value: "[X.XK]" },
      { label: "Clicks", value: "[XXX]" },
    ],
    cta: "Start a project like this",
  },
  {
    tone: "butter",
    industry: "[Industry] · Case 02",
    index: "02 / 03",
    brand: "[BRAND LOGO / NAME]",
    title: "[Campaign title]",
    made: ["[1 × Reel + photo set]", "[launch moment]", "[usage]"],
    story: "[Add the short story: what the brand needed and the creative choice that answered it.]",
    results: [
      { label: "Reach", value: "[XXK]" },
      { label: "Saves", value: "[X.XK]" },
      { label: "Clicks", value: "[XXX]" },
    ],
    cta: "Plan a launch together",
  },
  {
    tone: "red",
    industry: "[Industry] · Case 03",
    index: "03 / 03",
    brand: "[BRAND LOGO / NAME]",
    title: "[Campaign title]",
    made: ["[monthly partnership]", "[X Reels / X Stories]", "[usage]"],
    story: "[Add the result in one human line — what changed for the brand, not just the metric.]",
    results: [
      { label: "Reach", value: "[XXK]" },
      { label: "Saves", value: "[X.XK]" },
      { label: "Clicks", value: "[XXX]" },
    ],
    cta: "Book a partnership",
  },
];

const PACKAGES = [
  {
    index: "01 / Single",
    title: "Single Reel",
    desc: "One focused Reel, from the first hook to the final caption. Best for a launch, a single hero product or testing the waters.",
    price: "[RATE]",
    suffix: "",
    features: [
      "Concept, hook & short script",
      "Styling & wardrobe direction",
      "Shoot day & editing",
      "Captions, cover & hashtag notes",
      "One round of revisions",
      "Usage: [X days] · [scope]",
    ],
    cta: "Enquire about a Reel",
    featured: false,
    packageValue: "Single Reel",
  },
  {
    index: "02 / Reel + Stories",
    title: "Reel + Stories",
    desc: "A main-feed moment with a full day of Stories around it. Built to move someone from “seen it” to “saved it.”",
    price: "[RATE]",
    suffix: "",
    features: [
      "1 × concepted & edited Reel",
      "3 × Stories with link sticker",
      "Behind-the-scenes frame",
      "Styling, shoot & captions",
      "One round of revisions",
      "Usage: [X days] · [scope]",
    ],
    cta: "Build a launch",
    featured: true,
    badge: "Best for launches",
    packageValue: "Reel + Stories",
  },
  {
    index: "03 / Monthly",
    title: "Monthly partnership",
    desc: "A content partner instead of a one-off post. For brands who want a consistent voice in the feed, not a random spike.",
    price: "[RATE]",
    suffix: "/ month",
    features: [
      "4 × concepted & edited Reels",
      "8 × Stories across the month",
      "Monthly concept session",
      "Priority production slots",
      "Performance recap & learnings",
      "Usage: [X days] · [scope]",
    ],
    cta: "Start a partnership",
    featured: false,
    packageValue: "Monthly partnership",
  },
];

const QUOTES = [
  {
    text: "[Add a real quote from a brand partner here — about the creative process, the ease of working together, or what the content did for the launch.]",
    name: "[Name]",
    role: "[Role, Brand]",
  },
  {
    text: "[A short follower or customer note about how a styling tip, thrift find or Reel changed the way they get dressed.]",
    name: "[Name]",
    role: "[Reader or customer]",
  },
  {
    text: "[A line from a repeat brand client about consistency, communication or the performance of the partnership.]",
    name: "[Name]",
    role: "[Role, Brand]",
  },
];

const TICKER = [
  "Outfit diaries",
  "Get ready with me",
  "Thrift finds",
  "Trend notes",
  "Brand stories",
];

// ===== lib/upi.js =====
/**
 * Build a UPI payment URI.
 * PhonePe and Paytm are UPI apps, not separate integrations: one payee
 * UPI ID can be paid from any UPI app.
 *
 * @param {"upi" | "phonepe" | "paytm"} app
 * @param {number | string} [amount] Optional amount in INR.
 */
function upiLink(app, amount = "") {
  const schemes = {
    upi: "upi://pay",
    phonepe: "phonepe://pay",
    paytm: "paytmmp://pay",
  };

  const scheme = schemes[app];
  if (!scheme) throw new Error(`Unknown UPI app: ${app}`);

  const params = new URLSearchParams({
    pa: SITE.upiId,
    pn: SITE.upiName,
    cu: "INR",
    tn: SITE.upiNote,
  });

  if (amount !== "" && amount !== null && amount !== undefined) {
    const numeric = Number(amount);
    if (Number.isFinite(numeric) && numeric > 0) {
      params.set("am", numeric.toFixed(2));
    }
  }

  return `${scheme}?${params.toString().replace(/\+/g, "%20")}`;
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise((resolve, reject) => {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (copied) resolve();
    else reject(new Error("Copy failed"));
  });
}

// ===== lib/mediaKit.js =====
function buildMediaKit() {
  const year = new Date().getFullYear();

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${SITE.name} — Media Kit (starter template)</title>
<style>
  :root { --ink:#17140f; --paper:#f4efe5; --red:#a8341f; --butter:#e8d8ae; --line:rgba(23,20,15,.2); }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--paper); color:var(--ink); font-family:Arial,Helvetica,sans-serif; line-height:1.5; }
  .page { max-width:820px; margin:0 auto; padding:48px 40px 64px; }
  .top { display:flex; justify-content:space-between; gap:24px; align-items:flex-start; padding-bottom:28px; border-bottom:1px solid var(--ink); }
  .logo { font-family:Georgia,serif; font-size:52px; line-height:.8; letter-spacing:-.04em; }
  .logo span { color:var(--red); }
  .meta { max-width:240px; font-size:10px; letter-spacing:.12em; text-transform:uppercase; text-align:right; }
  .meta p { margin:0 0 6px; }
  h1, h2, h3 { font-family:Georgia,serif; font-weight:400; }
  h1 { max-width:700px; margin:36px 0 16px; font-size:64px; line-height:.9; letter-spacing:-.03em; }
  h1 em { color:var(--red); }
  .lede { max-width:560px; font-size:15px; color:#51493d; }
  .section { padding-top:28px; margin-top:32px; border-top:1px solid var(--line); }
  h2 { margin:0 0 16px; font-size:12px; font-family:Arial,Helvetica,sans-serif; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--red); }
  .stats { display:grid; grid-template-columns:repeat(4,1fr); border-top:1px solid var(--ink); border-left:1px solid var(--line); }
  .stat { padding:16px; border-right:1px solid var(--line); border-bottom:1px solid var(--line); }
  .stat strong { display:block; font-family:Georgia,serif; font-size:28px; font-weight:400; letter-spacing:-.03em; }
  .stat span { display:block; margin-top:8px; font-size:9px; letter-spacing:.1em; text-transform:uppercase; color:#51493d; }
  .two { display:grid; grid-template-columns:1fr 1fr; gap:32px; }
  ul { margin:0; padding:0; list-style:none; }
  li { padding:8px 0; border-bottom:1px solid var(--line); font-size:13px; }
  li::before { content:"✳"; color:var(--red); font-size:9px; margin-right:10px; }
  p { margin:0 0 10px; }
  .box { padding:20px; background:var(--butter); border:1px solid var(--ink); }
  .box h3 { margin:0 0 6px; font-size:24px; line-height:1; }
  .box p { font-size:12px; color:#51493d; }
  .foot { margin-top:36px; padding-top:18px; border-top:1px solid var(--ink); display:flex; justify-content:space-between; gap:20px; font-size:10px; letter-spacing:.08em; text-transform:uppercase; }
  .template-note { margin-top:36px; padding:12px 16px; border:1px dashed var(--red); font-size:11px; color:var(--red); }
  @media (max-width:640px) {
    .page { padding:28px 20px 40px; }
    .top { flex-direction:column; }
    .meta { text-align:left; }
    h1 { font-size:44px; }
    .stats { grid-template-columns:1fr 1fr; }
    .two { grid-template-columns:1fr; gap:16px; }
    .foot { flex-direction:column; }
  }
  @media print {
    body { -webkit-print-color-adjust:exact; print-color-adjust:exact; }
    .page { padding:0; }
    .template-note { display:none; }
    @page { margin:18mm; }
  }
</style>
</head>
<body>
  <main class="page">
    <div class="top">
      <div class="logo">${SITE.name}<span>.</span></div>
      <div class="meta">
        <p>Media kit / ${year}</p>
        <p>[Your city, Country]</p>
        <p>${SITE.email}</p>
        <p>${SITE.instagramHandle}</p>
      </div>
    </div>

    <h1>Fashion, styled<br>like a <em>story.</em></h1>
    <p class="lede">[Add your 2–3 line bio here. Who you create for, the aesthetic you're known for, and what makes your point of view different.]</p>

    <section class="section">
      <h2>At a glance</h2>
      <div class="stats">
        <div class="stat"><strong>[XX.XK]</strong><span>Instagram followers</span></div>
        <div class="stat"><strong>[XXK]</strong><span>Average Reel views</span></div>
        <div class="stat"><strong>[X.X%]</strong><span>Engagement rate</span></div>
        <div class="stat"><strong>[City]</strong><span>Top audience location</span></div>
      </div>
    </section>

    <section class="section two">
      <div>
        <h2>What I make</h2>
        <ul>
          <li>Outfit of the day Reels</li>
          <li>Get ready with me</li>
          <li>Thrift &amp; budget styling</li>
          <li>Trend breakdowns</li>
          <li>Photo sets &amp; Stories</li>
        </ul>
      </div>
      <div>
        <h2>Audience snapshot</h2>
        <ul>
          <li>[Top city] — [XX%]</li>
          <li>[Second city] — [XX%]</li>
          <li>[Age bracket] — [XX%]</li>
          <li>[Audience note]</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2>Selected collaborations</h2>
      <ul>
        <li>[Brand name] — [campaign] — [result]</li>
        <li>[Brand name] — [campaign] — [result]</li>
        <li>[Brand name] — [campaign] — [result]</li>
      </ul>
    </section>

    <section class="section two">
      <div class="box">
        <h3>Single Reel</h3>
        <p>One concepted, styled and edited Reel. From [RATE].</p>
      </div>
      <div class="box">
        <h3>Reel + Stories</h3>
        <p>One Reel, three Stories and a BTS frame. From [RATE].</p>
      </div>
      <div class="box">
        <h3>Monthly partnership</h3>
        <p>Four Reels and eight Stories a month. From [RATE].</p>
      </div>
      <div class="box">
        <h3>Let's talk</h3>
        <p>${SITE.email}<br>${SITE.instagramHandle}</p>
        <p><strong>UPI:</strong> ${SITE.upiId} (${SITE.upiName})</p>
        <p>Send the payment screenshot or 12-digit UTR by email or Instagram so the booking can be confirmed manually.</p>
      </div>
    </section>

    <p class="template-note">Starter template generated from your portfolio. Replace every [bracketed] field, add your logo and real numbers, then print to PDF before sending.</p>

    <div class="foot">
      <span>${SITE.name} — fashion creator</span>
      <span>${SITE.instagramHandle} · ${SITE.email}</span>
    </div>
  </main>
</body>
</html>`;
}

function downloadMediaKit() {
  const blob = new Blob([buildMediaKit()], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = SITE.kitFilename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// ===== components/Reveal.jsx =====
const EASE = [0.22, 1, 0.36, 1];

function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  amount = 0.12,
  as = "div",
  ...rest
}) {
  const reduce = useReducedMotion();
  const Component = motion[as] ?? motion.div;

  if (reduce) {
    return (
      <Component className={className} {...rest}>
        {children}
      </Component>
    );
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}

// ===== components/SectionHead.jsx =====
function SectionHead({
  num,
  kicker,
  title,
  titleId,
  aside,
  asideLink,
  asideLinkLabel,
  asideNote,
  asideNoteStyle,
}) {
  return (
    <header className="sec-head">
      <div>
        <p className="eyebrow">
          <span className="num">{num}</span>
          <span className="line" aria-hidden="true" />
          {kicker}
        </p>
        <h2 className="sec-title" id={titleId}>
          {title}
        </h2>
      </div>
      <div className="sec-aside">
        {aside ? <p>{aside}</p> : null}
        {asideLink ? (
          <p>
            <a className="text-link" href={asideLink}>
              {asideLinkLabel} <span aria-hidden="true">↗</span>
            </a>
          </p>
        ) : null}
        {asideNote ? (
          <p className="eyebrow" style={asideNoteStyle}>
            {asideNote}
          </p>
        ) : null}
      </div>
    </header>
  );
}

// ===== components/MediaPlaceholder.jsx =====
function MediaPlaceholder({
  tone = "clay",
  ratio = "4 / 5",
  top,
  bottom,
  alt,
  image = null,
  play = false,
  open = false,
  cross = false,
  className = "",
  style,
}) {
  return (
    <div
      className={`media media--${tone} ${className}`.trim()}
      style={{ "--ratio": ratio, ...style }}
      role="img"
      aria-label={alt}
    >
      {image ? (
        <img className="media-img" src={image} alt="" loading="lazy" decoding="async" />
      ) : null}

      {top ? (
        <div className="media-top">
          <span>{top[0]}</span>
          <span>{top[1]}</span>
        </div>
      ) : null}

      {!image ? (
        <span className="media-mark" aria-hidden="true">
          A.
        </span>
      ) : null}

      {cross ? <span className="media-cross" aria-hidden="true" /> : null}
      {play ? (
        <span className="play-disc" aria-hidden="true">
          Play
        </span>
      ) : null}
      {open ? (
        <span className="look-open" aria-hidden="true">
          ↗
        </span>
      ) : null}

      {bottom ? (
        <div className="media-bottom">
          <span>{bottom[0]}</span>
          <span className="media-note">{bottom[1]}</span>
        </div>
      ) : null}
    </div>
  );
}

// ===== components/Ticker.jsx =====
function TickerGroup() {
  return (
    <div className="ticker-group">
      {TICKER.map((item) => (
        <Fragment key={item}>
          <span className="ticker-item">{item}</span>
          <span className="ticker-star" aria-hidden="true">
            ✳
          </span>
        </Fragment>
      ))}
    </div>
  );
}

function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <TickerGroup />
        <TickerGroup />
      </div>
    </div>
  );
}

// ===== components/Header.jsx =====
function Header({ activeIndex, progress }) {
  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <header className="masthead">
      <div className="mast-inner">
        <a className="brand" href="#cover" aria-label="Avanti — back to top">
          Avanti<span className="brand-dot">.</span>
          <sup>®</sup>
        </a>

        <p className="chapter-now" aria-hidden="true">
          <span id="chapterNumber">{String(activeIndex + 1).padStart(2, "0")}</span> /{" "}
          <span id="chapterName">{activeChapter.name}</span>
        </p>

        <a className="mast-cta" href="#contact">
          Let’s talk <span aria-hidden="true">↗</span>
        </a>

        <nav className="storynav" aria-label="Portfolio story navigation">
          {CHAPTERS.map((chapter, index) => {
            const fill = index < activeIndex ? 1 : index === activeIndex ? progress : 0;
            const isActive = index === activeIndex;

            return (
              <a
                key={chapter.id}
                className={`story-link${isActive ? " is-active" : ""}`}
                href={`#${chapter.id}`}
                aria-label={`Chapter ${index + 1}: ${chapter.name}`}
                aria-current={isActive ? "location" : undefined}
              >
                <span className="story-bar">
                  <span
                    className="story-fill"
                    style={{ transform: `scaleX(${fill})` }}
                  />
                </span>
                <span className="story-label">{chapter.nav}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

// ===== components/Cursor.jsx =====
function Cursor({ disabled = false }) {
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState("View");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.35 });

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const enabled = finePointer && !reduce && !disabled;

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-cursor");
      setVisible(false);
      return undefined;
    }

    document.documentElement.classList.add("has-cursor");
    setVisible(false);

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const overField =
        event.target instanceof Element && event.target.closest("input, textarea, select");
      setVisible(!overField);
    };

    const onOver = (event) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest("a, button, [data-cursor]");
      if (!target) {
        setActive(false);
        return;
      }

      setActive(true);
      if (target.dataset.cursor) setLabel(target.dataset.cursor);
      else if (target.classList.contains("look-card")) setLabel("View");
      else if (target.tagName === "A") setLabel("Open");
      else setLabel("Tap");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onBlur = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("blur", onBlur);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div className="cursor" aria-hidden="true">
      <motion.div className="cursor-dot" style={{ x, y, opacity: visible ? 1 : 0 }} />
      <motion.div
        className={`cursor-ring${active ? " is-active" : ""}`}
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.82 : 1,
        }}
        transition={{ scale: { duration: 0.18 } }}
      >
        <span>{label}</span>
      </motion.div>
    </div>
  );
}

// ===== components/LookDialog.jsx =====
function LookDialog({ look, looks, trigger, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const open = Boolean(look);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open) {
      if (!dialog.open) {
        triggerRef.current = trigger ?? document.activeElement;
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
      const frame = window.requestAnimationFrame(() => closeRef.current?.focus());
      return () => window.cancelAnimationFrame(frame);
    }

    document.body.style.overflow = "";
    if (dialog.open) dialog.close();
    return undefined;
  }, [open, trigger]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      document.body.style.overflow = "";
      onClose();

      const trigger = triggerRef.current;
      if (trigger && typeof trigger.focus === "function") {
        trigger.focus({ preventScroll: true });
      }
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const handleDialogClick = (event) => {
    const dialog = dialogRef.current;
    if (!dialog || event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) dialog.close();
  };

  const handleKeyDown = (event) => {
    if (!look) return;

    if (event.key === "Tab") {
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusables = [
        ...dialog.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ),
      ].filter((node) => node.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || !dialog.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !dialog.contains(current))) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (looks.length < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onNavigate(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      onNavigate(1);
    }
  };

  const index = look ? looks.findIndex((item) => item.id === look.id) : -1;

  return (
    <dialog
      ref={dialogRef}
      id="lookDialog"
      className="look-dialog"
      aria-labelledby={look ? "look-dialog-title" : undefined}
      aria-label={look ? undefined : "Look details"}
      aria-describedby={look ? "look-dialog-note" : undefined}
      onClick={handleDialogClick}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={closeRef}
        className="dialog-close"
        type="button"
        aria-label="Close look details"
        onClick={() => dialogRef.current?.close()}
      >
        ✕
      </button>

      {look ? (
        <div className="dialog-grid">
          <div className="dialog-visual">
            <MediaPlaceholder
              tone={look.tone}
              ratio={look.ratio}
              alt={look.alt}
              image={MEDIA_READY ? MEDIA.looks[look.id - 1] : null}
              cross
              top={[
                `Look ${String(look.id).padStart(2, "0")}`,
                look.ratio.replace(" / ", ":"),
              ]}
              bottom={[
                look.kind,
                look.image ? (
                  "Selected look"
                ) : (
                  <>
                    Image
                    <br />
                    placeholder
                  </>
                ),
              ]}
            />
          </div>

          <div className="dialog-copy">
            <motion.div
              key={look.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="dialog-kind">{look.kind}</p>
              <h2 className="dialog-title" id="look-dialog-title">
                {look.title}
              </h2>
              <p className="dialog-views">{look.views}</p>

              <div className="dialog-note">
                <h3>What worked</h3>
                <p id="look-dialog-note">{look.note}</p>
              </div>

              <div className="dialog-actions">
                <a
                  className="btn btn--fill btn--sm"
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open on Instagram <span className="arrow" aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="dialog-nav" hidden={looks.length < 2}>
                <button type="button" onClick={() => onNavigate(-1)}>
                  ← Previous look
                </button>
                <button type="button" onClick={() => onNavigate(1)}>
                  Next look →
                </button>
              </div>

              {index >= 0 ? (
                <p className="sr-only" aria-live="polite">
                  Look {index + 1} of {looks.length}
                </p>
              ) : null}
            </motion.div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

// ===== components/Footer.jsx =====
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-wordmark">
              {SITE.name}
              <span className="dot">.</span>
            </p>
            <p className="footer-brandline">
              Fashion creator · {SITE.city}
              <br />
              Made for the feed. Built to be edited.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#cover">Top ↑</a>
            <a href="#lookbook">Lookbook</a>
            <a href="#work">Packages</a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
            <a href={`mailto:${SITE.email}`}>Email ↗</a>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © <span>{year}</span> {SITE.name}. All rights reserved.
          </span>
          <span>{SITE.city} · [Your niche]</span>
          <a href="#cover">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

// ===== components/MediaKitButton.jsx =====
function MediaKitButton() {
  const [status, setStatus] = useState("");

  const handleClick = () => {
    downloadMediaKit();
    setStatus("Downloaded. Open it and print to PDF when you’re ready.");
  };

  return (
    <div className="work-foot-actions">
      <button className="btn btn--fill" type="button" onClick={handleClick} data-cursor="Download">
        Download media kit <span className="arrow" aria-hidden="true">↓</span>
      </button>
      <span className="kit-note">PDF-ready · opens in your browser</span>
      <span className="kit-status" role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}

// ===== components/PaymentBlock.jsx =====
function PaymentBlock() {
  const [status, setStatus] = useState("");
  const [qrFailed, setQrFailed] = useState(false);

  const handleCopy = async () => {
    try {
      await copyText(SITE.upiId);
      setStatus("UPI ID copied.");
    } catch {
      setStatus(`Could not copy automatically. UPI ID: ${SITE.upiId}`);
    }
  };

  const showQr = Boolean(MEDIA.upiQr) && !qrFailed;

  return (
    <div className="pay-box" aria-labelledby="pay-title">
      <div className="pay-head">
        <p className="pay-title" id="pay-title">
          Pay a booking deposit
        </p>
        <span className="pay-title">UPI · India</span>
      </div>

      <p className="pay-id">
        <span>UPI ID</span>
        <strong>{SITE.upiId}</strong>
        <button className="copy-btn" type="button" onClick={handleCopy}>
          Copy
        </button>
      </p>

      <div className="pay-actions">
        <a
          className="btn btn--line btn--sm"
          href={upiLink("phonepe")}
          aria-label="Pay with PhonePe"
          data-cursor="Pay"
        >
          PhonePe <span aria-hidden="true">↗</span>
        </a>
        <a
          className="btn btn--line btn--sm"
          href={upiLink("paytm")}
          aria-label="Pay with Paytm"
          data-cursor="Pay"
        >
          Paytm <span aria-hidden="true">↗</span>
        </a>
        <a
          className="btn btn--fill btn--sm"
          href={upiLink("upi")}
          aria-label="Pay with any UPI app"
          data-cursor="Pay"
        >
          Any UPI app <span aria-hidden="true">↗</span>
        </a>
      </div>

      <p className="pay-note">
        On mobile, tap a button. On desktop, scan the QR with any UPI app. After paying, send the
        screenshot or the 12-digit UTR by email or Instagram so I can confirm it.
      </p>

      {showQr ? (
        <img
          className="pay-qr"
          src={MEDIA.upiQr}
          alt={`UPI QR code for ${SITE.upiName} — pay by UPI ID ${SITE.upiId}`}
          width="164"
          height="164"
          loading="lazy"
          onError={() => setQrFailed(true)}
        />
      ) : (
        <div className="pay-qr-fallback" role="img" aria-label={`UPI ID: ${SITE.upiId}`}>
          QR code
          <br />
          add your own
          <br />
          UPI QR
        </div>
      )}

      <p className="pay-status" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}

// ===== components/ContactForm.jsx =====
function ContactForm({ packageValue, onPackageChange }) {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    brand: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const brand = String(data.get("brand") || "").trim();
    const packageChoice = String(data.get("package") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = `Collab idea — ${name}${brand ? ` / ${brand}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Brand / company: ${brand || "—"}`,
      `Package: ${packageChoice}`,
      "",
      "The idea:",
      message,
    ].join("\n");

    setStatus(`Opening your email app… If nothing happens, email ${SITE.email} directly.`);
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form" id="inquiryForm" aria-labelledby="form-title" onSubmit={handleSubmit}>
      <div className="form-head">
        <h3 id="form-title">Tell me the idea.</h3>
        <span>Collab brief / 01</span>
      </div>

      <div className="form-fields">
        <div className="form-row form-row--two">
          <div className="field">
            <label htmlFor="in-name">
              Your name <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="in-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              value={fields.name}
              onChange={update}
            />
          </div>

          <div className="field">
            <label htmlFor="in-email">
              Email <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="in-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@brand.com"
              value={fields.email}
              onChange={update}
            />
          </div>
        </div>

        <div className="form-row form-row--two">
          <div className="field">
            <label htmlFor="in-brand">Brand / company</label>
            <input
              id="in-brand"
              name="brand"
              type="text"
              autoComplete="organization"
              placeholder="Who you’re with"
              value={fields.brand}
              onChange={update}
            />
          </div>

          <div className="field">
            <label htmlFor="in-package">
              What are we making? <span className="req" aria-hidden="true">*</span>
            </label>
            <select
              id="in-package"
              name="package"
              required
              value={packageValue}
              onChange={(event) => onPackageChange(event.target.value)}
            >
              <option value="" disabled>
                Choose a package
              </option>
              <option value="Single Reel">Single Reel</option>
              <option value="Reel + Stories">Reel + Stories</option>
              <option value="Monthly partnership">Monthly partnership</option>
              <option value="Something else">Something else</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="in-message">
            The idea <span className="req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="in-message"
            name="message"
            required
            placeholder="What are you launching? What should it feel like? Any dates or must-haves?"
            value={fields.message}
            onChange={update}
          />
        </div>

        <p className="form-note">
          This opens your email app with the details filled in. Nothing is stored on this site.
          Prefer email? Use the link on the left.
        </p>

        <button className="btn btn--red btn--wide" type="submit">
          Send the brief <span className="arrow" aria-hidden="true">↗</span>
        </button>

        <p className="form-status" id="formStatus" role="status" aria-live="polite">
          {status}
        </p>
      </div>
    </form>
  );
}

// ===== hooks/useActiveChapter.js =====
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function useActiveChapter() {
  const [active, setActive] = useState({ index: 0, progress: 0 });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const sections = CHAPTERS.map((chapter) => document.getElementById(chapter.id)).filter(Boolean);
      if (sections.length === 0) return;

      const marker = window.scrollY + window.innerHeight * 0.36;
      let activeIndex = 0;

      sections.forEach((section, index) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) activeIndex = index;
      });

      const section = sections[activeIndex];
      const top = section.getBoundingClientRect().top + window.scrollY;
      const height = Math.max(section.offsetHeight, 1);
      const pageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      const progress = pageBottom ? 1 : clamp((marker - top) / height, 0, 1);
      setActive({ index: activeIndex, progress });
    };

    const request = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("load", request);

    const observer = new ResizeObserver(request);
    observer.observe(document.body);

    if (document.fonts?.ready) {
      document.fonts.ready.then(request).catch(() => {});
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      window.removeEventListener("load", request);
      observer.disconnect();
    };
  }, []);

  return active;
}

function useHashAlignment() {
  useEffect(() => {
    const align = () => {
      const hash = window.location.hash;
      if (!hash || hash.length < 2) return;

      let target;
      try {
        target = document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return;
      }
      if (!target) return;

      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      target.scrollIntoView({ block: "start" });
      root.style.scrollBehavior = previous;
    };

    const timer = window.setTimeout(align, 0);
    window.addEventListener("load", align);

    if (document.fonts?.ready) {
      document.fonts.ready.then(align).catch(() => {});
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", align);
    };
  }, []);
}

// ===== sections/Cover.jsx =====
function Cover() {
  const reduce = useReducedMotion();
  const stampId = `stamp-${useId().replace(/:/g, "")}`;

  const line = (delay) =>
    reduce
      ? { initial: false }
      : {
          initial: { y: "110%" },
          animate: { y: 0 },
          transition: { duration: 1, ease: EASE, delay },
        };

  return (
    <section className="hero" id="cover" data-chapter="Cover" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-top">
          <p className="eyebrow">
            <span className="num">01</span>
            <span className="line" aria-hidden="true" />
            Fashion creator · stylist · Reel maker
          </p>
          <p className="edition">Portfolio / Ed. 01 — {SITE.edition}</p>
        </div>

        <h1 className="hero-title" id="hero-title">
          <span className="hero-meet line-reveal">
            <motion.span {...line(0)}>Meet</motion.span>
          </span>
          <span className="hero-name line-reveal">
            <motion.span {...line(0.06)}>
              Avanti<span className="dot">.</span>
            </motion.span>
          </span>
          <span className="hero-tagline line-reveal">
            <motion.span {...line(0.13)}>
              Streetwear with a <em>thrift-store soul.</em>
            </motion.span>
          </span>
        </h1>

        <div className="hero-stage">
          <Reveal className="hero-copy" delay={0.2}>
            <p className="hero-lede">
              I turn <strong>thrifted finds and clean streetwear</strong> into Reels you can copy —
              and a story in every seam.
            </p>

            <div className="hero-actions">
              <a className="btn btn--fill" href="#contact" data-cursor="Talk">
                Work with me <span className="arrow" aria-hidden="true">↗</span>
              </a>
              <a className="btn btn--line" href="#lookbook" data-cursor="Browse">
                See the lookbook <span className="arrow" aria-hidden="true">↓</span>
              </a>
            </div>

            <ul className="hero-facts" aria-label="Quick facts">
              <li>
                <span className="dot" aria-hidden="true" /> Based in {SITE.city}
              </li>
              <li>
                <span className="dot" aria-hidden="true" /> Thrift-first style
              </li>
              <li>
                <span className="dot" aria-hidden="true" /> Booking [Month Year]
              </li>
            </ul>
          </Reveal>

          <Reveal className="hero-figure" delay={0.12} as="figure">
            <div className="hero-frame">
              <MediaPlaceholder
                className="hero-media"
                tone="clay"
                ratio="4 / 5"
                alt="Image placeholder for your hero portrait or looping video. Replace this box with your best vertical photo and a descriptive alt text."
                image={MEDIA_READY ? MEDIA.hero : null}
                top={["Fig. 01 / Hero", "4:5"]}
                cross
                bottom={[
                  <>
                    Photo
                    <br />
                    or looping
                    <br />
                    video
                  </>,
                  <>
                    Swap this box
                    <br />
                    for your best frame
                  </>,
                ]}
              />

              <div className="hero-stamp" aria-hidden="true">
                <svg className="stamp-ring" viewBox="0 0 100 100">
                  <defs>
                    <path
                      id={stampId}
                      d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    />
                  </defs>
                  <text>
                    <textPath href={`#${stampId}`} textLength="218" lengthAdjust="spacing">
                      STYLE AS STORY • SAVED &amp; REPEATED •{" "}
                    </textPath>
                  </text>
                </svg>
                <span className="stamp-core">✳</span>
              </div>
            </div>

            <figcaption className="hero-caption">
              <span>Fig. 01 / [Season]</span>
              <span>{SITE.city} · Every outfit</span>
            </figcaption>
          </Reveal>
        </div>
      </div>

      <Ticker />
    </section>
  );
}

// ===== sections/Numbers.jsx =====
function Numbers() {
  return (
    <section
      className="section stats-band"
      id="numbers"
      data-chapter="Numbers"
      aria-labelledby="numbers-title"
    >
      <div className="wrap">
        <SectionHead
          num="02"
          kicker="The numbers"
          titleId="numbers-title"
          title={
            <>
              Receipts,
              <br />
              <em>not noise.</em>
            </>
          }
          aside="The snapshot brands ask for first: community, reach and the people who actually save the post. Figures last updated [Month Year]."
          asideLink="#work"
          asideLinkLabel="Preview the media kit"
        />

        <div className="stats-grid" role="list" aria-label="Audience statistics">
          {STATS.map((stat, index) => (
            <Reveal
              key={stat.index}
              className="stat"
              role="listitem"
              delay={index * 0.06}
            >
              <span className="stat-index">{stat.index}</span>
              <p className="stat-value">
                <span className="br" aria-hidden="true">[</span>
                {stat.value}
                <span className="br" aria-hidden="true">]</span>
              </p>
              <p className="stat-label">{stat.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="stats-foot">
          <span>Figures as of [Month Year] · Source: Instagram Insights</span>
          <a className="text-link" href="#contact">
            Ask for the full breakdown <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

// ===== sections/Lookbook.jsx =====
function Lookbook({ onOpenLook }) {
  const [filter, setFilter] = useState("all");
  const [status, setStatus] = useState("");

  const visible = useMemo(
    () => (filter === "all" ? LOOKS : LOOKS.filter((look) => look.type === filter)),
    [filter]
  );

  const selectFilter = (id) => {
    setFilter(id);
    const count = id === "all" ? LOOKS.length : LOOKS.filter((look) => look.type === id).length;
    setStatus(`Showing ${count} ${count === 1 ? "look" : "looks"}.`);
  };

  return (
    <section
      className="section lookbook"
      id="lookbook"
      data-chapter="Lookbook"
      aria-labelledby="lookbook-title"
    >
      <div className="wrap">
        <SectionHead
          num="03"
          kicker="Selected looks"
          titleId="lookbook-title"
          title={
            <>
              The <em>lookbook.</em>
            </>
          }
          aside="Outfits, Reel stills and the occasional backstage frame. Tap any image for the story, the view count and the styling note behind it."
          asideNote="Tap a frame to open it"
          asideNoteStyle={{ color: "var(--red)" }}
        />

        <div className="look-filters" role="group" aria-label="Filter looks">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              className="filter-btn"
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => selectFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {status}
        </p>

        <div className="look-grid" id="lookGrid">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((look, index) => (
              <motion.button
                key={look.id}
                layout
                className="look-card"
                type="button"
                aria-haspopup="dialog"
                aria-label={`Open look ${String(look.id).padStart(2, "0")}: ${look.title}. ${look.alt}`}
                data-cursor="View"
                onClick={(event) => onOpenLook(look, visible, event.currentTarget)}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28, delay: index * 0.02 }}
              >
                <MediaPlaceholder
                  tone={look.tone}
                  ratio={look.ratio}
                  alt={look.alt}
                  image={MEDIA_READY ? MEDIA.looks[look.id - 1] : null}
                  play={look.play}
                  open
                  top={look.top}
                  bottom={look.bottom}
                />
                <span className="look-meta">
                  <span className="look-title">{look.title}</span>
                  <span className="look-kind">{look.cardKind}</span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ===== sections/Content.jsx =====
const thumbStyles = {
  default: undefined,
  butter: { backgroundColor: "var(--butter)" },
  olive: { backgroundColor: "#b9b9a0" },
  ink: { backgroundColor: "var(--ink)", color: "var(--paper)" },
};

function Content() {
  return (
    <section
      className="section posts"
      id="content"
      data-chapter="What I post"
      aria-labelledby="content-title"
    >
      <div className="wrap">
        <SectionHead
          num="04"
          kicker="The content mix"
          titleId="content-title"
          title={
            <>
              What I <em>post.</em>
            </>
          }
          aside="Four recurring formats, one point of view: useful styling without the performance of having it all figured out."
          asideLink="#lookbook"
          asideLinkLabel="See the formats in action"
        />

        <div className="post-list">
          {POSTS.map((post, index) => (
            <Reveal key={post.num} as="article" className="post-row" delay={index * 0.04}>
              <span className="post-num" aria-hidden="true">
                {post.num}
              </span>
              <div className="post-main">
                <h3 className="post-title">{post.title}</h3>
                <p className="post-desc">{post.desc}</p>
                <div className="post-tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div
                className="post-thumb"
                style={thumbStyles[post.thumbTone]}
                aria-hidden="true"
              >
                <span className="thumb-label">
                  <span>{post.thumbLabel[0]}</span>
                  <span>{post.thumbLabel[1]}</span>
                </span>
                <span className="media-mark">A.</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== sections/Collabs.jsx =====
function Collabs() {
  return (
    <section
      className="section collabs"
      id="collabs"
      data-chapter="Brand collabs"
      aria-labelledby="collabs-title"
    >
      <div className="wrap">
        <SectionHead
          num="05"
          kicker="Selected partnerships"
          titleId="collabs-title"
          title={
            <>
              Brand work,
              <br />
              <em>with the receipts.</em>
            </>
          }
          aside="Three partnerships, three different briefs. The full case studies — concept, deliverables and raw performance — are available on request."
          asideLink="#contact"
          asideLinkLabel="Ask for the full case studies"
        />

        <div className="case-grid">
          {CASES.map((item, index) => (
            <Reveal
              key={item.index}
              as="article"
              className={`case-card case-card--${item.tone}`}
              delay={index * 0.08}
            >
              <div className="case-card-top">
                <span className="case-industry">{item.industry}</span>
                <span className="case-index">{item.index}</span>
              </div>

              <div className="case-brand">{item.brand}</div>

              <div>
                <h3 className="case-title">{item.title}</h3>
                <p className="case-made">
                  <strong>What I made:</strong> {item.made.join(" · ")}.
                </p>
                <p className="case-made">{item.story}</p>
              </div>

              <dl className="case-results">
                {item.results.map((result) => (
                  <div key={result.label} className="case-result">
                    <dt>{result.label}</dt>
                    <dd>{result.value}</dd>
                  </div>
                ))}
              </dl>

              <a className="case-cta" href="#contact">
                {item.cta} <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== sections/Work.jsx =====
function Work({ onSelectPackage }) {
  return (
    <section
      className="section work"
      id="work"
      data-chapter="Work with me"
      aria-labelledby="work-title"
    >
      <div className="wrap">
        <SectionHead
          num="06"
          kicker="Packages"
          titleId="work-title"
          title={
            <>
              Work <em>with me.</em>
            </>
          }
          aside="Three ways to make something people save. Every project starts with the idea, not the deliverable count."
          asideLink="#contact"
          asideLinkLabel="Or tell me what you need"
        />

        <div className="packages">
          {PACKAGES.map((item, index) => (
            <Reveal
              key={item.packageValue}
              as="article"
              className={`package${item.featured ? " package--feature" : ""}`}
              delay={index * 0.07}
            >
              <div className="package-top">
                <span className="package-index">{item.index}</span>
                {item.badge ? <span className="package-badge">{item.badge}</span> : null}
              </div>

              <h3>{item.title}</h3>
              <p className="package-desc">{item.desc}</p>
              <p className="package-price">
                <small>From</small> {item.price}
                {item.suffix ? <small> {item.suffix}</small> : null}
              </p>

              <ul className="package-list">
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <a
                className={`btn ${item.featured ? "btn--fill" : "btn--line"} btn--wide`}
                href="#contact"
                data-cursor="Talk"
                onClick={() => onSelectPackage(item.packageValue)}
              >
                {item.cta} <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="stats-foot">
          <span>
            Rates shown are placeholders, in [currency]. Usage rights, exclusivity and paid
            boosting are quoted per project.
          </span>
          <span>Prices exclude [taxes / production costs]</span>
        </div>

        <div className="work-foot">
          <div className="work-foot-copy">
            <h3>The whole picture, one download.</h3>
            <p>Audience, engagement, formats and rates — everything a brand needs before we start.</p>
          </div>
          <MediaKitButton />
        </div>
      </div>
    </section>
  );
}

// ===== sections/Love.jsx =====
function Love() {
  return (
    <section
      className="section section--butter love"
      id="love"
      data-chapter="Kind words"
      aria-labelledby="love-title"
    >
      <div className="wrap">
        <SectionHead
          num="07"
          kicker="Kind words"
          titleId="love-title"
          title={
            <>
              Notes from
              <br />
              <em>the other side.</em>
            </>
          }
          aside="What it’s like to work together, in someone else’s words — from the first brief to the final cut."
        />

        <div className="love-grid">
          {QUOTES.map((quote, index) => (
            <Reveal key={quote.role + index} as="article" className="quote" delay={index * 0.07}>
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <div>
                <blockquote>“{quote.text}”</blockquote>
                <footer>
                  <strong>{quote.name}</strong>
                  <span>/ {quote.role}</span>
                </footer>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== sections/Contact.jsx =====
function Contact({ packageValue, onPackageChange }) {
  return (
    <section
      className="section contact"
      id="contact"
      data-chapter="Contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <Reveal className="contact-grid">
          <div>
            <p className="eyebrow">
              <span className="num">08</span>
              <span className="line" aria-hidden="true" />
              Start something
            </p>

            <p className="contact-kicker">
              <span className="dot" aria-hidden="true" /> Available for [Month Year]
            </p>

            <h2 className="contact-title" id="contact-title">
              Let’s make
              <br />
              something
              <br />
              <em>worth saving.</em>
            </h2>

            <p className="contact-lede">
              Brands, founders and fellow creators: tell me what you’re launching, the feeling you
              want and the timeline. I’ll come back with a clear idea and a straight answer.
            </p>

            <div className="contact-links">
              <a className="contact-link" href={`mailto:${SITE.email}`}>
                {SITE.email} <span aria-hidden="true">↗</span>
              </a>
              <a
                className="contact-link"
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE.instagramHandle} <span aria-hidden="true">↗</span>
              </a>
            </div>

            <PaymentBlock />

            <div className="contact-meta">
              <span>
                <span className="dot" aria-hidden="true" /> Based in {SITE.city}
              </span>
              <span>
                <span className="dot" aria-hidden="true" /> Working worldwide
              </span>
              <span>
                <span className="dot" aria-hidden="true" /> [Response time]
              </span>
            </div>
          </div>

          <ContactForm packageValue={packageValue} onPackageChange={onPackageChange} />
        </Reveal>
      </div>
    </section>
  );
}

// ===== App.jsx =====
function App() {
  const { index, progress } = useActiveChapter();
  useHashAlignment();

  const [packageValue, setPackageValue] = useState("");
  const [activeLook, setActiveLook] = useState(null);
  const [dialogLooks, setDialogLooks] = useState([]);
  const [lookTrigger, setLookTrigger] = useState(null);

  const openLook = useCallback((look, list, trigger) => {
    setDialogLooks(list);
    setLookTrigger(trigger ?? null);
    setActiveLook(look);
  }, []);

  const closeLook = useCallback(() => {
    setActiveLook(null);
  }, []);

  const navigateLook = useCallback(
    (direction) => {
      setActiveLook((current) => {
        if (!current || dialogLooks.length < 2) return current;

        const currentIndex = dialogLooks.findIndex((item) => item.id === current.id);
        if (currentIndex < 0) return current;

        const nextIndex =
          (currentIndex + direction + dialogLooks.length) % dialogLooks.length;
        return dialogLooks[nextIndex];
      });
    },
    [dialogLooks]
  );

  return (
    <>
      <style>{STYLES}</style>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Cursor disabled={Boolean(activeLook)} />
      <Header activeIndex={index} progress={progress} />

      <main id="main">
        <Cover />
        <Numbers />
        <Lookbook onOpenLook={openLook} />
        <Content />
        <Collabs />
        <Work onSelectPackage={setPackageValue} />
        <Love />
        <Contact packageValue={packageValue} onPackageChange={setPackageValue} />
      </main>

      <LookDialog
        look={activeLook}
        looks={dialogLooks}
        trigger={lookTrigger}
        onClose={closeLook}
        onNavigate={navigateLook}
      />

      <Footer />
    </>
  );
}

// =========================================================================
// EMBEDDED STYLES — the entire visual system lives in this file.
// =========================================================================
const STYLES = `
    /* =========================================================
       1. TOKENS & RESET
       Palette: bone paper, near-black ink, brick red, butter.
       Change these four values to re-skin the whole site.
       ========================================================= */
    :root {
      --paper: #f4efe5;
      --paper-2: #ebe3d4;
      --ink: #17140f;
      --ink-soft: #51493d;
      --red: #a8341f;
      --red-deep: #8e2b1b;
      --butter: #e8d8ae;
      --line: rgba(23, 20, 15, .16);
      --line-strong: rgba(23, 20, 15, .38);

      --serif: "Instrument Serif", "Times New Roman", Georgia, serif;
      --sans: "DM Sans", ui-sans-serif, system-ui, -apple-system, sans-serif;

      --edge: clamp(1rem, 4.2vw, 4.5rem);
      --max: 1560px;
      --header-h: 96px;
      --ease: cubic-bezier(.22, 1, .36, 1);
      --ease-soft: cubic-bezier(.4, 0, .2, 1);
    }

    *, *::before, *::after { box-sizing: border-box; }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: calc(var(--header-h) + 20px);
      scrollbar-gutter: stable;
      -webkit-text-size-adjust: 100%;
    }

    body {
      margin: 0;
      padding-top: var(--header-h);
      background: var(--paper);
      color: var(--ink);
      font-family: var(--sans);
      font-size: 16px;
      line-height: 1.55;
      font-weight: 400;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    /* Very light paper grain. Remove if you want a flat background. */
    body::after {
      content: "";
      position: fixed;
      inset: 0;
      z-index: 9998;
      pointer-events: none;
      opacity: .032;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    h1, h2, h3, h4, p, figure, blockquote, dl, dd { margin: 0; }
    ul, ol { margin: 0; padding: 0; list-style: none; }
    img, svg { display: block; max-width: 100%; }
    button, input, select, textarea { font: inherit; color: inherit; }
    button { cursor: pointer; }
    a { color: inherit; }
    address { font-style: normal; }

    ::selection { background: var(--red); color: var(--paper); }

    :focus-visible {
      outline: 2px solid var(--red);
      outline-offset: 3px;
    }

    /* Keep keyboard focus visible on red and ink surfaces. */
    .contact :focus-visible,
    .footer :focus-visible,
    .case-card--ink :focus-visible,
    .case-card--red :focus-visible {
      outline-color: var(--butter);
    }

    .wrap {
      width: 100%;
      max-width: var(--max);
      margin-inline: auto;
      padding-inline: var(--edge);
    }

    .skip-link {
      position: fixed;
      top: 10px;
      left: 10px;
      z-index: 10005;
      padding: .75rem 1rem;
      background: var(--ink);
      color: var(--paper);
      text-decoration: none;
      font-size: .8rem;
      transform: translateY(-160%);
      transition: transform .2s var(--ease-soft);
    }
    .skip-link:focus { transform: translateY(0); }

    .sr-only {
      position: absolute !important;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    [hidden] { display: none !important; }

    /* =========================================================
       2. CUSTOM CURSOR (desktop / mouse only)
       ========================================================= */
    .cursor {
      position: fixed;
      inset: 0 auto auto 0;
      z-index: 10002;
      pointer-events: none;
      display: none;
    }
    .cursor-dot,
    .cursor-ring {
      position: fixed;
      top: 0; left: 0;
      border-radius: 50%;
      pointer-events: none;
      will-change: transform;
    }
    .cursor-dot {
      width: 6px; height: 6px;
      margin: -3px 0 0 -3px;
      background: var(--red);
    }
    .cursor-ring {
      width: 38px; height: 38px;
      margin: -19px 0 0 -19px;
      display: grid;
      place-items: center;
      border: 1px solid var(--ink);
      background: color-mix(in srgb, var(--paper) 88%, transparent);
      color: var(--ink);
      font-family: var(--sans);
      font-size: .52rem;
      font-weight: 600;
      letter-spacing: .12em;
      text-transform: uppercase;
      transition: width .28s var(--ease), height .28s var(--ease),
                  margin .28s var(--ease), background-color .28s var(--ease),
                  border-color .28s var(--ease);
    }
    .cursor-ring span { opacity: 0; transition: opacity .18s; }
    .cursor-ring.is-active {
      width: 74px; height: 74px;
      margin: -37px 0 0 -37px;
      background: var(--ink);
      border-color: var(--ink);
      color: var(--paper);
    }
    .cursor-ring.is-active span { opacity: 1; }
    .cursor-ring.is-down { transform: scale(.82); }

    @media (hover: hover) and (pointer: fine) {
      html.has-cursor .cursor { display: block; }
      html.has-cursor,
      html.has-cursor a,
      html.has-cursor button,
      html.has-cursor [role="button"] { cursor: none; }
      html.has-cursor input,
      html.has-cursor textarea,
      html.has-cursor select { cursor: auto; }
      html.has-cursor [data-cursor] { cursor: none; }
    }

    /* =========================================================
       3. REVEAL ANIMATIONS & TYPE UTILITIES
       Content stays visible without JS; .js enables the reveal.
       ========================================================= */
    .line-reveal {
      display: block;
      overflow: hidden;
    }
    .line-reveal > span { display: block; }

    .serif { font-family: var(--serif); font-weight: 400; }
    .italic { font-style: italic; }
    .red { color: var(--red); }

    .eyebrow {
      display: flex;
      align-items: center;
      gap: .7rem;
      font-family: var(--sans);
      font-size: .64rem;
      font-weight: 500;
      line-height: 1.4;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .eyebrow .num {
      color: var(--red);
      font-weight: 600;
      letter-spacing: .08em;
    }
    .eyebrow .line {
      display: inline-block;
      width: clamp(22px, 4vw, 56px);
      height: 1px;
      background: var(--line-strong);
      flex: none;
    }

    .text-link {
      display: inline-flex;
      align-items: center;
      gap: .45rem;
      padding-bottom: .2rem;
      border-bottom: 1px solid currentColor;
      font-size: .7rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
      text-decoration: none;
      transition: color .25s, gap .25s var(--ease);
    }
    .text-link:hover { color: var(--red); gap: .7rem; }

    .tag {
      display: inline-flex;
      align-items: center;
      gap: .35rem;
      padding: .35rem .6rem;
      border: 1px solid var(--line-strong);
      border-radius: 999px;
      font-size: .58rem;
      line-height: 1.2;
      letter-spacing: .1em;
      text-transform: uppercase;
      white-space: nowrap;
    }

    /* Buttons */
    .btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: .7rem;
      min-height: 52px;
      padding: .9rem 1.5rem;
      border: 1px solid var(--ink);
      border-radius: 999px;
      background: transparent;
      color: var(--ink);
      font-family: var(--sans);
      font-size: .68rem;
      font-weight: 600;
      letter-spacing: .12em;
      line-height: 1.2;
      text-transform: uppercase;
      text-decoration: none;
      transition: background-color .3s var(--ease-soft), color .3s var(--ease-soft),
                  border-color .3s var(--ease-soft), transform .3s var(--ease);
    }
    .btn .arrow { transition: transform .3s var(--ease); }
    .btn:hover .arrow { transform: translate(3px, -3px); }
    .btn:active { transform: scale(.98); }
    .btn--fill { background: var(--ink); color: var(--paper); }
    .btn--fill:hover { background: var(--red); border-color: var(--red); }
    .btn--red { background: var(--red); border-color: var(--red); color: var(--paper); }
    .btn--red:hover { background: var(--ink); border-color: var(--ink); }
    .btn--light { border-color: var(--paper); color: var(--paper); }
    .btn--light:hover { background: var(--paper); color: var(--ink); }
    .btn--sm { min-height: 44px; padding: .7rem 1.1rem; font-size: .62rem; }
    .btn--wide { width: 100%; }

    /* =========================================================
       4. IMAGE PLACEHOLDERS
       Every .media is a clearly-labelled, swappable image slot.
       ========================================================= */
    .media {
      --media-bg: #ded4c2;
      --media-ink: var(--ink);
      position: relative;
      isolation: isolate;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 100%;
      aspect-ratio: var(--ratio, 4 / 5);
      padding: clamp(.8rem, 2vw, 1.15rem);
      overflow: hidden;
      border: 1px solid var(--line-strong);
      background-color: var(--media-bg);
      background-image:
        linear-gradient(rgba(23, 20, 15, .055) 1px, transparent 1px),
        linear-gradient(90deg, rgba(23, 20, 15, .055) 1px, transparent 1px);
      background-size: 28px 28px;
      color: var(--media-ink);
    }
    .media::before {
      content: "";
      position: absolute;
      inset: 9px;
      border: 1px dashed rgba(23, 20, 15, .26);
      pointer-events: none;
      z-index: 0;
    }
    .media > * { position: relative; z-index: 1; }
    .media--ink {
      --media-bg: var(--ink);
      --media-ink: var(--paper);
      background-image:
        linear-gradient(rgba(244, 239, 229, .07) 1px, transparent 1px),
        linear-gradient(90deg, rgba(244, 239, 229, .07) 1px, transparent 1px);
    }
    .media--ink::before { border-color: rgba(244, 239, 229, .24); }
    .media--red {
      --media-bg: var(--red);
      --media-ink: var(--paper);
    }
    .media--red::before { border-color: rgba(244, 239, 229, .32); }
    .media--butter { --media-bg: var(--butter); }
    .media--clay {
      --media-bg: #d8b9a7;
      background-image:
        radial-gradient(circle at 78% 18%, rgba(178, 58, 38, .22), transparent 38%),
        linear-gradient(rgba(23, 20, 15, .05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(23, 20, 15, .05) 1px, transparent 1px);
      background-size: auto, 28px 28px, 28px 28px;
    }
    .media--olive {
      --media-bg: #b9b9a0;
      background-image:
        radial-gradient(circle at 22% 80%, rgba(244, 239, 229, .42), transparent 45%),
        linear-gradient(rgba(23, 20, 15, .05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(23, 20, 15, .05) 1px, transparent 1px);
      background-size: auto, 28px 28px, 28px 28px;
    }
    .media-top,
    .media-bottom {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      font-family: var(--sans);
      font-size: .54rem;
      font-weight: 500;
      line-height: 1.45;
      letter-spacing: .11em;
      text-transform: uppercase;
    }
    .media-bottom { align-items: flex-end; }
    .media-mark {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      font-family: var(--serif);
      font-size: clamp(4rem, 13cqw, 10rem);
      font-size: clamp(4rem, 22%, 11rem);
      line-height: .8;
      letter-spacing: -.06em;
      opacity: .28;
      pointer-events: none;
      user-select: none;
    }
    .media-note {
      max-width: 16ch;
      text-align: right;
      font-size: .55rem;
      line-height: 1.45;
      letter-spacing: .09em;
    }
    .media-cross {
      position: absolute;
      top: 50%; left: 50%;
      width: 23px; height: 23px;
      transform: translate(-50%, -50%);
      opacity: .34;
      z-index: 1;
    }
    .media-cross::before,
    .media-cross::after {
      content: "";
      position: absolute;
      background: currentColor;
    }
    .media-cross::before { top: 11px; left: 0; width: 23px; height: 1px; }
    .media-cross::after { left: 11px; top: 0; height: 23px; width: 1px; }

    /* =========================================================
       5. HEADER / INSTAGRAM-STORY NAVIGATION
       ========================================================= */
    .masthead {
      position: fixed;
      inset: 0 0 auto 0;
      z-index: 900;
      background: color-mix(in srgb, var(--paper) 91%, transparent);
      -webkit-backdrop-filter: blur(14px);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--line);
    }
    .mast-inner {
      display: grid;
      grid-template-columns: auto 1fr auto;
      grid-template-areas:
        "brand now cta"
        "nav nav nav";
      align-items: center;
      column-gap: .9rem;
      width: 100%;
      max-width: var(--max);
      height: var(--header-h);
      margin-inline: auto;
      padding-inline: var(--edge);
    }
    .brand {
      grid-area: brand;
      display: inline-flex;
      align-items: flex-start;
      gap: 0;
      font-family: var(--serif);
      font-size: clamp(1.25rem, 3vw, 1.55rem);
      line-height: 1;
      letter-spacing: -.02em;
      text-decoration: none;
      white-space: nowrap;
    }
    .brand-dot { color: var(--red); }
    .brand sup {
      font-family: var(--sans);
      font-size: .36rem;
      font-weight: 500;
      letter-spacing: .06em;
      line-height: 1;
      margin-top: .22rem;
      margin-left: .18rem;
    }
    .chapter-now {
      grid-area: now;
      justify-self: end;
      min-width: 0;
      max-width: 20ch;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: .55rem;
      font-weight: 500;
      letter-spacing: .11em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .mast-cta {
      grid-area: cta;
      display: inline-flex;
      align-items: center;
      gap: .35rem;
      min-height: 36px;
      padding: .45rem .8rem;
      border: 1px solid var(--ink);
      border-radius: 999px;
      font-size: .55rem;
      font-weight: 600;
      letter-spacing: .1em;
      text-transform: uppercase;
      text-decoration: none;
      transition: background-color .25s, color .25s;
    }
    .mast-cta:hover { background: var(--ink); color: var(--paper); }
    .storynav {
      grid-area: nav;
      display: flex;
      align-items: center;
      gap: 2px;
      min-width: 0;
      height: 100%;
    }
    .story-link {
      position: relative;
      display: flex;
      flex: 1;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
      min-height: 44px;
      padding: .35rem .2rem;
      color: var(--ink-soft);
      text-decoration: none;
    }
    .story-bar {
      display: block;
      width: 100%;
      height: 3px;
      overflow: hidden;
      border-radius: 99px;
      background: rgba(23, 20, 15, .12);
    }
    .story-fill {
      display: block;
      width: 100%;
      height: 100%;
      background: var(--red);
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform .12s linear;
    }
    .story-label {
      display: none;
      margin-top: .38rem;
      overflow: hidden;
      font-size: .54rem;
      font-weight: 500;
      letter-spacing: .08em;
      line-height: 1.2;
      text-transform: uppercase;
      text-align: center;
      text-overflow: ellipsis;
      white-space: nowrap;
      opacity: .62;
      transition: opacity .2s, color .2s;
    }
    .story-link:hover .story-label,
    .story-link.is-active .story-label { opacity: 1; color: var(--ink); }
    .story-link.is-active .story-bar { background: rgba(23, 20, 15, .22); }
    .story-link:focus-visible { outline-offset: -2px; }

    @media (min-width: 1080px) {
      :root { --header-h: 72px; }
      html { scroll-padding-top: calc(var(--header-h) + 28px); }
      .mast-inner {
        grid-template-columns: auto minmax(0, 1fr) auto;
        grid-template-areas: "brand nav cta";
        column-gap: clamp(1rem, 2.4vw, 2.5rem);
      }
      .chapter-now { display: none; }
      .storynav { min-height: 52px; }
      .story-link { padding: .45rem .4rem; }
      .story-label { display: block; }
      .mast-cta { font-size: .58rem; padding: .55rem 1rem; }
    }

    /* =========================================================
       6. SECTION FRAME & HEADINGS
       ========================================================= */
    .section {
      position: relative;
      padding-block: clamp(4rem, 9vw, 8.5rem);
      border-top: 1px solid var(--line);
    }
    .section--flush { padding-block: 0; }
    .section--butter { background: var(--butter); }
    .section--red { background: var(--red-deep); color: var(--paper); }

    .section--red .eyebrow { color: rgba(244, 239, 229, .64); }
    .section--red .eyebrow .num { color: var(--butter); }
    .section--red .eyebrow .line { background: rgba(244, 239, 229, .3); }
    .section--red .text-link:hover { color: var(--butter); }

    .sec-head {
      display: grid;
      gap: 1.5rem;
      margin-bottom: clamp(2.25rem, 5vw, 4.5rem);
    }
    .sec-title {
      margin-top: clamp(.7rem, 1.4vw, 1.2rem);
      font-family: var(--serif);
      font-size: clamp(2.9rem, 8vw, 7.2rem);
      font-weight: 400;
      line-height: .88;
      letter-spacing: -.035em;
      text-wrap: balance;
    }
    .sec-title em { font-weight: 400; color: var(--red); }
    .section--red .sec-title em { color: var(--butter); }
    .sec-aside {
      max-width: 46ch;
      font-size: clamp(.9rem, 1.1vw, 1rem);
      line-height: 1.65;
      color: var(--ink-soft);
    }
    .sec-aside > * + * { margin-top: .9rem; }
    .section--red .sec-aside { color: rgba(244, 239, 229, .68); }

    @media (min-width: 900px) {
      .sec-head {
        grid-template-columns: minmax(0, 1.3fr) minmax(260px, .55fr);
        align-items: end;
        gap: clamp(2rem, 5vw, 6rem);
      }
      .sec-aside { padding-bottom: .55rem; }
    }

    /* =========================================================
       7. HERO
       ========================================================= */
    .hero {
      position: relative;
      padding-top: clamp(1.1rem, 2.6vw, 2rem);
      overflow: clip;
    }
    .hero-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding-bottom: .85rem;
      border-bottom: 1px solid var(--line);
    }
    .hero-top .edition {
      font-size: .54rem;
      font-weight: 500;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--ink-soft);
      white-space: nowrap;
    }
    .hero-title {
      padding-top: clamp(1.35rem, 3.2vw, 2.8rem);
    }
    .hero-meet {
      display: block;
      padding-left: .1em;
      font-family: var(--serif);
      font-style: italic;
      font-size: clamp(1.7rem, 5.4vw, 4.35rem);
      font-weight: 400;
      line-height: .9;
      letter-spacing: -.02em;
    }
    .hero-name {
      display: block;
      margin-left: -.055em;
      font-family: var(--serif);
      font-size: clamp(5.25rem, 21.5vw, 18.5rem);
      font-weight: 400;
      line-height: .76;
      letter-spacing: -.055em;
    }
    .hero-name .dot { color: var(--red); }
    .hero-tagline {
      display: block;
      max-width: 23ch;
      margin-top: clamp(.7rem, 1.6vw, 1.4rem);
      font-family: var(--serif);
      font-size: clamp(1.85rem, 5.1vw, 4.75rem);
      font-weight: 400;
      line-height: .94;
      letter-spacing: -.025em;
      text-wrap: balance;
    }
    .hero-tagline em { color: var(--red); }
    .hero-stage {
      display: grid;
      gap: clamp(1.6rem, 4vw, 3rem);
      padding-block: clamp(2rem, 5vw, 4.6rem) clamp(2.3rem, 6vw, 5rem);
    }
    .hero-copy { align-self: end; }
    .hero-lede {
      max-width: 43ch;
      font-size: clamp(1rem, 1.35vw, 1.18rem);
      line-height: 1.65;
      color: var(--ink-soft);
    }
    .hero-lede strong { color: var(--ink); font-weight: 500; }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: .65rem;
      margin-top: clamp(1.4rem, 2.5vw, 2rem);
    }
    .hero-actions .btn { flex: 1 1 auto; }
    .hero-facts {
      display: flex;
      flex-wrap: wrap;
      gap: .7rem 1.35rem;
      margin-top: clamp(1.5rem, 3vw, 2.4rem);
      padding-top: .9rem;
      border-top: 1px solid var(--line);
      font-size: .58rem;
      font-weight: 500;
      letter-spacing: .11em;
      line-height: 1.5;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .hero-facts li { display: flex; align-items: center; gap: .45rem; }
    .hero-facts .dot {
      width: 5px; height: 5px;
      border-radius: 50%;
      background: var(--red);
      flex: none;
    }
    .hero-figure {
      position: relative;
      width: 100%;
      max-width: 540px;
      margin: 0;
      justify-self: center;
      align-self: center;
    }
    .hero-frame { position: relative; }
    .hero-frame::before {
      content: "";
      position: absolute;
      inset: 14px -14px -14px 14px;
      z-index: -1;
      background: var(--butter);
      border: 1px solid var(--ink);
    }
    .hero-media { aspect-ratio: 4 / 5; }
    .hero-media .media-mark { font-size: clamp(5rem, 26vw, 12rem); }
    .hero-caption {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      padding-top: .7rem;
      font-size: .54rem;
      font-weight: 500;
      letter-spacing: .1em;
      line-height: 1.5;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .hero-caption span:last-child { text-align: right; }
    .hero-stamp {
      position: absolute;
      top: -30px;
      right: -17px;
      z-index: 3;
      display: grid;
      place-items: center;
      width: clamp(84px, 18vw, 118px);
      aspect-ratio: 1;
      border: 1px solid var(--ink);
      border-radius: 50%;
      background: var(--red);
      color: var(--paper);
    }
    .stamp-ring {
      position: absolute;
      inset: 4px;
      animation: spin 26s linear infinite;
    }
    .stamp-ring text {
      fill: currentColor;
      font-family: var(--sans);
      font-size: 7.1px;
      font-weight: 600;
      letter-spacing: .12em;
    }
    .stamp-core {
      font-family: var(--serif);
      font-size: clamp(1.4rem, 3.5vw, 2rem);
      line-height: 1;
      transform: translateY(-1px);
    }

    @media (min-width: 760px) {
      .hero-actions .btn { flex: 0 0 auto; }
    }
    @media (min-width: 940px) {
      .hero-stage {
        grid-template-columns: minmax(0, .86fr) minmax(370px, .62fr);
        gap: clamp(3rem, 8vw, 9rem);
        align-items: start;
      }
      .hero-figure { justify-self: end; align-self: start; }
      .hero-copy { align-self: start; padding-top: clamp(.6rem, 1.8vw, 1.4rem); }
      .hero-frame::before { inset: 20px -20px -20px 20px; }
    }

    /* =========================================================
       8. MARQUEE TICKER
       ========================================================= */
    .ticker {
      display: flex;
      overflow: hidden;
      border-block: 1px solid var(--ink);
      background: var(--ink);
      color: var(--paper);
      padding-block: .8rem;
    }
    .ticker-track {
      display: flex;
      flex: none;
      width: max-content;
      animation: marquee 34s linear infinite;
    }
    .ticker:hover .ticker-track { animation-play-state: paused; }
    .ticker-group {
      display: flex;
      flex: none;
      align-items: center;
      gap: clamp(1rem, 2.4vw, 2rem);
      padding-right: clamp(1rem, 2.4vw, 2rem);
    }
    .ticker-item {
      font-family: var(--serif);
      font-size: clamp(1.25rem, 2.5vw, 2rem);
      font-weight: 400;
      line-height: 1;
      letter-spacing: .01em;
      white-space: nowrap;
    }
    .ticker-star {
      color: var(--butter);
      font-family: var(--sans);
      font-size: clamp(.85rem, 1.5vw, 1.1rem);
      line-height: 1;
    }

    /* =========================================================
       9. STATS
       ========================================================= */
    .stats-band {
      padding-block: clamp(3.2rem, 7vw, 6.5rem);
      border-top: 0;
      background: var(--paper);
    }
    .stats-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.25rem;
      margin-bottom: clamp(1.8rem, 3.5vw, 3rem);
    }
    .stats-head .note {
      max-width: 31ch;
      font-size: .77rem;
      line-height: 1.6;
      color: var(--ink-soft);
    }
    .stats-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-top: 1px solid var(--line-strong);
      border-left: 1px solid var(--line);
    }
    .stat {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 158px;
      padding: 1rem .9rem 1.25rem;
      border-right: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
    }
    .stat-index {
      font-size: .55rem;
      font-weight: 500;
      letter-spacing: .13em;
      color: var(--red);
    }
    .stat-value {
      margin-top: auto;
      padding-top: 1rem;
      font-family: var(--serif);
      font-size: clamp(2.4rem, 7.2vw, 5.6rem);
      font-weight: 400;
      line-height: .82;
      letter-spacing: -.05em;
      white-space: nowrap;
    }
    .stat-value .br {
      display: inline-block;
      padding-inline: .05em;
      font-family: var(--sans);
      font-size: .43em;
      font-weight: 300;
      vertical-align: .5em;
      letter-spacing: 0;
      color: var(--red);
    }
    .stat-label {
      margin-top: 1rem;
      font-size: .56rem;
      font-weight: 500;
      letter-spacing: .12em;
      line-height: 1.5;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .stats-foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: .8rem 2rem;
      padding-top: 1.1rem;
      font-size: .58rem;
      letter-spacing: .1em;
      line-height: 1.6;
      text-transform: uppercase;
      color: var(--ink-soft);
    }

    @media (min-width: 900px) {
      .stats-grid { grid-template-columns: repeat(4, 1fr); }
      .stat { min-height: 220px; padding: 1.3rem 1.30rem 1.6rem; }
      .stat-value { font-size: clamp(3.4rem, 5.2vw, 5.9rem); }
    }

    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes marquee { to { transform: translateX(-50%); } }

    /* =========================================================
       10. LOOKBOOK + LIGHTBOX
       ========================================================= */
    .look-filters {
      display: flex;
      flex-wrap: wrap;
      gap: .4rem;
      margin-bottom: clamp(1.5rem, 3vw, 2.25rem);
    }
    .filter-btn {
      min-height: 40px;
      padding: .5rem .9rem;
      border: 1px solid var(--line-strong);
      border-radius: 999px;
      background: transparent;
      font-size: .58rem;
      font-weight: 500;
      letter-spacing: .1em;
      line-height: 1.2;
      text-transform: uppercase;
      transition: background-color .25s, color .25s, border-color .25s;
    }
    .filter-btn:hover { border-color: var(--ink); }
    .filter-btn[aria-pressed="true"] {
      background: var(--ink);
      border-color: var(--ink);
      color: var(--paper);
    }

    .look-grid {
      columns: 1;
      column-gap: clamp(.9rem, 2vw, 1.5rem);
    }
    .look-card {
      display: block;
      width: 100%;
      margin: 0 0 clamp(.9rem, 2vw, 1.5rem);
      padding: 0;
      border: 0;
      background: transparent;
      break-inside: avoid;
      text-align: left;
      -webkit-column-break-inside: avoid;
    }
    .look-card[hidden] { display: none; }
    .look-card .media { transition: border-color .3s; }
    .look-card:hover .media { border-color: var(--ink); }
    .look-card .media-mark {
      transition: transform .9s var(--ease), opacity .4s;
    }
    .look-card:hover .media-mark {
      transform: scale(1.06) rotate(-4deg);
      opacity: .42;
    }
    .look-card .look-open {
      position: absolute;
      right: 1rem;
      top: 2.5rem;
      z-index: 2;
      display: grid;
      place-items: center;
      width: 37px; height: 37px;
      border: 1px solid currentColor;
      border-radius: 50%;
      font-size: .82rem;
      line-height: 1;
      background: color-mix(in srgb, var(--paper) 12%, transparent);
      transition: background-color .3s, color .3s, transform .35s var(--ease);
    }
    .look-card:hover .look-open {
      background: var(--ink);
      color: var(--paper);
      transform: rotate(45deg);
    }
    .play-disc {
      position: absolute;
      top: 50%; left: 50%;
      z-index: 1;
      display: grid;
      place-items: center;
      width: 58px; height: 58px;
      border: 1px solid currentColor;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      background: color-mix(in srgb, var(--media-bg) 55%, transparent);
      font-size: .52rem;
      font-weight: 600;
      letter-spacing: .1em;
      text-transform: uppercase;
      -webkit-backdrop-filter: blur(2px);
      backdrop-filter: blur(2px);
    }
    .look-meta {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      padding-top: .65rem;
    }
    .look-title {
      font-family: var(--serif);
      font-size: clamp(1.2rem, 2.1vw, 1.65rem);
      line-height: 1.1;
      letter-spacing: -.015em;
    }
    .look-kind {
      flex: none;
      font-size: .52rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }

    @media (min-width: 620px) {
      .look-grid { columns: 2; }
    }
    @media (min-width: 1040px) {
      .look-grid { columns: 3; }
    }

    /* Native dialog lightbox */
    .look-dialog {
      width: min(1080px, calc(100vw - 2rem));
      max-width: none;
      max-height: calc(100dvh - 2rem);
      margin: auto;
      padding: 0;
      border: 1px solid var(--ink);
      border-radius: 0;
      background: var(--paper);
      color: var(--ink);
      overflow: auto;
    }
    .look-dialog::backdrop {
      background: rgba(23, 20, 15, .72);
      -webkit-backdrop-filter: blur(4px);
      backdrop-filter: blur(4px);
    }
    .look-dialog[open] { animation: dialog-in .35s var(--ease); }
    .dialog-close {
      position: absolute;
      top: .65rem; right: .65rem;
      z-index: 4;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px; height: 42px;
      padding: 0;
      border: 1px solid var(--ink);
      border-radius: 50%;
      background: var(--paper);
      font-size: 1.05rem;
      line-height: 1;
      transition: background-color .25s, color .25s, transform .3s;
    }
    .dialog-close:hover { background: var(--ink); color: var(--paper); transform: rotate(90deg); }
    .dialog-grid {
      display: grid;
      grid-template-columns: 1fr;
    }
    .dialog-visual {
      padding: clamp(1rem, 3vw, 2rem);
      border-bottom: 1px solid var(--line);
      background: var(--paper-2);
    }
    .dialog-visual .media { aspect-ratio: 4 / 5; }
    .dialog-copy {
      display: flex;
      flex-direction: column;
      padding: clamp(1.5rem, 4vw, 3rem);
    }
    .dialog-kind {
      font-size: .58rem;
      font-weight: 500;
      letter-spacing: .13em;
      text-transform: uppercase;
      color: var(--red);
    }
    .dialog-title {
      margin-top: .8rem;
      font-family: var(--serif);
      font-size: clamp(2.3rem, 5vw, 4rem);
      line-height: .95;
      letter-spacing: -.03em;
    }
    .dialog-views {
      margin-top: 1.25rem;
      font-family: var(--serif);
      font-size: clamp(1.3rem, 2.4vw, 1.8rem);
      color: var(--ink-soft);
    }
    .dialog-note {
      margin-top: 1.5rem;
      padding-top: 1.1rem;
      border-top: 1px solid var(--line);
    }
    .dialog-note h3 {
      font-size: .56rem;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--red);
    }
    .dialog-note p {
      margin-top: .55rem;
      font-size: .92rem;
      line-height: 1.65;
      color: var(--ink-soft);
    }
    .dialog-actions {
      display: flex;
      flex-wrap: wrap;
      gap: .6rem;
      margin-top: auto;
      padding-top: 2rem;
    }
    .dialog-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--line);
    }
    .dialog-nav button {
      padding: .3rem 0;
      border: 0;
      border-bottom: 1px solid transparent;
      background: none;
      font-size: .6rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
    }
    .dialog-nav button:hover { border-bottom-color: currentColor; }

    @keyframes dialog-in {
      from { opacity: 0; transform: translateY(18px) scale(.985); }
      to { opacity: 1; transform: none; }
    }
    @media (min-width: 800px) {
      .dialog-grid { grid-template-columns: .92fr 1.08fr; }
      .dialog-visual { border-right: 1px solid var(--line); border-bottom: 0; }
    }

    /* =========================================================
       11. WHAT I POST
       ========================================================= */
    .post-list { border-top: 1px solid var(--line-strong); }
    .post-row {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 1rem;
      padding-block: clamp(1.25rem, 2.6vw, 2rem);
      border-bottom: 1px solid var(--line);
      transition: background-color .3s var(--ease-soft), padding .3s var(--ease-soft);
    }
    .post-row:hover { background: var(--butter); padding-inline: .85rem; }
    .post-num {
      font-family: var(--serif);
      font-size: clamp(1.25rem, 2.2vw, 1.7rem);
      line-height: 1;
      color: var(--red);
    }
    .post-main { min-width: 0; }
    .post-title {
      font-family: var(--serif);
      font-size: clamp(1.85rem, 4vw, 2.9rem);
      font-weight: 400;
      line-height: .98;
      letter-spacing: -.025em;
    }
    .post-desc {
      max-width: 58ch;
      margin-top: .55rem;
      font-size: .86rem;
      line-height: 1.65;
      color: var(--ink-soft);
    }
    .post-tags {
      display: flex;
      flex-wrap: wrap;
      gap: .35rem;
      margin-top: .8rem;
    }
    .post-thumb {
      position: relative;
      display: none;
      width: 100%;
      aspect-ratio: 3 / 4;
      padding: .4rem;
      overflow: hidden;
      border: 1px solid var(--line-strong);
      background-color: var(--butter);
      background-image:
        linear-gradient(rgba(23, 20, 15, .06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(23, 20, 15, .06) 1px, transparent 1px);
      background-size: 16px 16px;
    }
    .post-thumb .media-mark { font-size: 2.6rem; }
    .post-thumb .thumb-label {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: .3rem;
      font-size: .44rem;
      font-weight: 500;
      letter-spacing: .08em;
      text-transform: uppercase;
    }
    @media (min-width: 760px) {
      .post-row {
        grid-template-columns: 42px minmax(0, 1fr) 98px;
        gap: clamp(1rem, 2.4vw, 2rem);
        align-items: start;
      }
      .post-thumb { display: block; }
    }

    /* =========================================================
       12. BRAND COLLABORATIONS
       ========================================================= */
    .case-grid {
      display: grid;
      gap: clamp(.8rem, 1.6vw, 1.25rem);
    }
    .case-card {
      --card-line: var(--line-strong);
      --card-muted: var(--ink-soft);
      display: flex;
      flex-direction: column;
      min-height: 100%;
      padding: clamp(1.15rem, 2.6vw, 1.8rem);
      border: 1px solid var(--line-strong);
      background: var(--paper);
      color: var(--ink);
      transition: transform .4s var(--ease), box-shadow .4s var(--ease);
    }
    .case-card:hover { transform: translateY(-4px); box-shadow: 0 18px 50px rgba(23, 20, 15, .12); }
    .case-card--ink {
      --card-line: rgba(244, 239, 229, .24);
      --card-muted: rgba(244, 239, 229, .58);
      background: var(--ink);
      color: var(--paper);
      border-color: var(--ink);
    }
    .case-card--red {
      --card-line: rgba(244, 239, 229, .3);
      --card-muted: rgba(244, 239, 229, .92);
      background: var(--red);
      color: var(--paper);
      border-color: var(--red);
    }
    .case-card--butter { background: var(--butter); border-color: var(--ink); }
    .case-card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
    }
    .case-industry,
    .case-index {
      font-size: .54rem;
      font-weight: 500;
      letter-spacing: .12em;
      line-height: 1.5;
      text-transform: uppercase;
      color: var(--card-muted);
    }
    .case-brand {
      display: grid;
      place-items: center;
      min-height: 92px;
      margin-block: 1.5rem;
      border: 1px dashed var(--card-line);
      font-family: var(--serif);
      font-size: clamp(1.3rem, 2.2vw, 1.7rem);
      letter-spacing: -.01em;
      text-align: center;
    }
    .case-title {
      font-family: var(--serif);
      font-size: clamp(1.9rem, 3.2vw, 2.75rem);
      font-weight: 400;
      line-height: .98;
      letter-spacing: -.025em;
    }
    .case-made {
      margin-top: .9rem;
      font-size: .76rem;
      line-height: 1.6;
      color: var(--card-muted);
    }
    .case-made strong { color: currentColor; font-weight: 500; }
    .case-results {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: .5rem;
      margin-top: auto;
      padding-top: 2rem;
    }
    .case-result {
      padding-top: .7rem;
      border-top: 1px solid var(--card-line);
    }
    .case-result dt {
      font-size: .49rem;
      font-weight: 500;
      letter-spacing: .1em;
      line-height: 1.4;
      text-transform: uppercase;
      color: var(--card-muted);
    }
    .case-result dd {
      margin-top: .3rem;
      font-family: var(--serif);
      font-size: clamp(1.4rem, 2.5vw, 2rem);
      line-height: .95;
      letter-spacing: -.03em;
    }
    .case-cta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 1.4rem;
      padding-top: .85rem;
      border-top: 1px solid var(--card-line);
      font-size: .56rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
      text-decoration: none;
      transition: opacity .2s;
    }
    .case-cta:hover { opacity: .65; }
    .case-cta .arrow { font-size: .9rem; }

    @media (min-width: 920px) {
      .case-grid { grid-template-columns: repeat(3, 1fr); }
      .case-card:nth-child(2) { transform: translateY(1.8rem); }
      .case-card:nth-child(2):hover { transform: translateY(1.4rem); }
    }

    /* =========================================================
       13. WORK WITH ME / PACKAGES
       ========================================================= */
    .packages {
      display: grid;
      gap: clamp(.9rem, 1.5vw, 1.25rem);
    }
    .package {
      display: flex;
      flex-direction: column;
      padding: clamp(1.25rem, 2.6vw, 1.9rem);
      border: 1px solid var(--line-strong);
      background: var(--paper);
      transition: transform .4s var(--ease), box-shadow .4s var(--ease);
    }
    .package:hover { transform: translateY(-4px); box-shadow: 0 18px 50px rgba(23, 20, 15, .1); }
    .package--feature {
      background: var(--ink);
      border-color: var(--ink);
      color: var(--paper);
    }
    .package-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: .8rem;
    }
    .package-index {
      font-size: .55rem;
      font-weight: 500;
      letter-spacing: .12em;
      color: var(--red);
    }
    .package--feature .package-index { color: var(--butter); }
    .package-badge {
      padding: .28rem .5rem;
      border: 1px solid currentColor;
      border-radius: 999px;
      font-size: .46rem;
      font-weight: 600;
      letter-spacing: .09em;
      text-transform: uppercase;
      opacity: .8;
    }
    .package h3 {
      margin-top: clamp(1.6rem, 3.5vw, 2.5rem);
      font-family: var(--serif);
      font-size: clamp(2.1rem, 4vw, 3.15rem);
      font-weight: 400;
      line-height: .9;
      letter-spacing: -.03em;
    }
    .package-desc {
      min-height: 3.2em;
      margin-top: .65rem;
      font-size: .8rem;
      line-height: 1.6;
      color: var(--ink-soft);
    }
    .package--feature .package-desc { color: rgba(244, 239, 229, .62); }
    .package-price {
      display: flex;
      align-items: baseline;
      gap: .45rem;
      margin-top: 1.4rem;
      padding-top: 1rem;
      border-top: 1px solid var(--line-strong);
      font-family: var(--serif);
      font-size: clamp(1.5rem, 2.8vw, 2rem);
      line-height: 1;
    }
    .package--feature .package-price { border-color: rgba(244, 239, 229, .24); }
    .package-price small {
      font-family: var(--sans);
      font-size: .5rem;
      font-weight: 500;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .package--feature .package-price small { color: rgba(244, 239, 229, .56); }
    .package-list {
      margin-block: 1.1rem 1.5rem;
      border-top: 1px solid var(--line);
      font-size: .74rem;
      line-height: 1.55;
      color: var(--ink-soft);
    }
    .package--feature .package-list { border-color: rgba(244, 239, 229, .16); color: rgba(244, 239, 229, .7); }
    .package-list li {
      display: flex;
      gap: .65rem;
      padding-block: .52rem;
      border-bottom: 1px solid var(--line);
    }
    .package--feature .package-list li { border-color: rgba(244, 239, 229, .14); }
    .package-list li::before {
      content: "✳";
      flex: none;
      font-size: .6rem;
      line-height: 1.8;
      color: var(--red);
    }
    .package--feature .package-list li::before { color: var(--butter); }
    .package .btn { margin-top: auto; }
    .package--feature .btn--fill { background: var(--butter); border-color: var(--butter); color: var(--ink); }
    .package--feature .btn--fill:hover { background: var(--red); border-color: var(--red); color: var(--paper); }

    .work-foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      margin-top: clamp(1.5rem, 3vw, 2.5rem);
      padding: clamp(1.2rem, 3vw, 1.9rem);
      border: 1px solid var(--ink);
      background: var(--butter);
    }
    .work-foot-copy { max-width: 47ch; }
    .work-foot h3 {
      font-family: var(--serif);
      font-size: clamp(1.5rem, 2.6vw, 2.1rem);
      font-weight: 400;
      line-height: 1.05;
      letter-spacing: -.02em;
    }
    .work-foot p {
      margin-top: .4rem;
      font-size: .76rem;
      line-height: 1.6;
      color: var(--ink-soft);
    }
    .work-foot-actions { display: flex; flex-direction: column; align-items: flex-start; gap: .45rem; }
    .work-foot .kit-note { font-size: .55rem; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
    .kit-status { font-size: .65rem; color: var(--red-deep); }

    @media (min-width: 920px) {
      .packages { grid-template-columns: repeat(3, 1fr); align-items: stretch; }
    }

    /* =========================================================
       14. TESTIMONIALS
       ========================================================= */
    .love-grid {
      display: grid;
      border-top: 1px solid var(--line-strong);
    }
    .quote {
      position: relative;
      padding: clamp(1.5rem, 3.2vw, 2.5rem) 0;
      border-bottom: 1px solid var(--line-strong);
    }
    .quote-mark {
      font-family: var(--serif);
      font-size: clamp(2.5rem, 5vw, 4rem);
      line-height: .7;
      color: var(--red);
    }
    .quote blockquote {
      margin-top: 1rem;
      font-family: var(--serif);
      font-size: clamp(1.45rem, 2.7vw, 2.1rem);
      line-height: 1.08;
      letter-spacing: -.02em;
    }
    .quote footer {
      display: flex;
      align-items: baseline;
      gap: .55rem;
      margin-top: 1rem;
      font-size: .56rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .quote footer strong { color: var(--ink); font-weight: 600; }
    @media (min-width: 820px) {
      .love-grid { grid-template-columns: 1fr 1fr; column-gap: clamp(2rem, 5vw, 5rem); }
      .quote { display: flex; flex-direction: column; justify-content: space-between; }
      .quote:first-child {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: clamp(1rem, 3vw, 2rem);
        align-items: start;
      }
      .quote:first-child .quote-mark { font-size: clamp(4rem, 7vw, 6rem); }
      .quote:first-child blockquote {
        max-width: 20ch;
        margin-top: 0;
        font-size: clamp(2.8rem, 5.3vw, 5.3rem);
        line-height: .96;
      }
      .quote:first-child footer { margin-left: 0; }
    }

    /* =========================================================
       15. CONTACT
       ========================================================= */
    .contact {
      background: var(--red-deep);
      color: var(--paper);
      overflow: clip;
    }
    .contact .eyebrow { color: rgba(244, 239, 229, .72); }
    .contact .eyebrow .num { color: var(--butter); }
    .contact .eyebrow .line { background: rgba(244, 239, 229, .32); }
    .contact-grid {
      display: grid;
      gap: clamp(2rem, 5vw, 5rem);
    }
    .contact-kicker {
      display: inline-flex;
      align-items: center;
      gap: .5rem;
      margin-bottom: .9rem;
      font-size: .56rem;
      font-weight: 500;
      letter-spacing: .13em;
      text-transform: uppercase;
      color: rgba(244, 239, 229, .8);
    }
    .contact-kicker .dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--butter);
    }
    .contact-title {
      font-family: var(--serif);
      font-size: clamp(3.4rem, 10.5vw, 9.5rem);
      font-weight: 400;
      line-height: .82;
      letter-spacing: -.045em;
      text-wrap: balance;
    }
    .contact-title em { color: var(--butter); }
    .contact-lede {
      max-width: 38ch;
      margin-top: clamp(1.2rem, 2.5vw, 1.8rem);
      font-size: clamp(.95rem, 1.25vw, 1.1rem);
      line-height: 1.65;
      color: rgba(244, 239, 229, .8);
    }
    .contact-links {
      display: flex;
      flex-direction: column;
      gap: .4rem;
      margin-top: clamp(1.7rem, 3.5vw, 2.6rem);
      align-items: flex-start;
    }
    .contact-link {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: .5rem;
      padding-bottom: .15rem;
      border-bottom: 1px solid rgba(244, 239, 229, .38);
      font-family: var(--serif);
      font-size: clamp(1.25rem, 2.5vw, 1.8rem);
      line-height: 1.3;
      text-decoration: none;
      transition: color .25s, border-color .25s, gap .25s var(--ease);
    }
    .contact-link:hover { color: var(--butter); border-color: var(--butter); gap: .8rem; }
    .contact-meta {
      display: flex;
      flex-wrap: wrap;
      gap: .5rem 1.4rem;
      margin-top: 1.6rem;
      font-size: .56rem;
      font-weight: 500;
      letter-spacing: .1em;
      line-height: 1.6;
      text-transform: uppercase;
      color: rgba(244, 239, 229, .8);
    }
    .contact-meta span { display: inline-flex; align-items: center; gap: .4rem; }
    .contact-meta .dot { width: 4px; height: 4px; border-radius: 50%; background: var(--butter); }

    .contact-form {
      padding: clamp(1.15rem, 3vw, 2rem);
      border: 1px solid var(--ink);
      background: var(--paper);
      color: var(--ink);
      box-shadow: 10px 10px 0 var(--butter);
    }
    .form-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--line-strong);
    }
    .form-head h3 {
      font-family: var(--serif);
      font-size: clamp(1.75rem, 3vw, 2.3rem);
      font-weight: 400;
      line-height: 1;
    }
    .form-head span {
      font-size: .5rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .form-fields {
      display: grid;
      gap: 1rem;
      margin-top: 1.1rem;
    }
    .form-row { display: grid; gap: 1rem; }
    .field { display: grid; gap: .25rem; }
    .field label {
      font-size: .53rem;
      font-weight: 600;
      letter-spacing: .11em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .field label .req { color: var(--red); }
    .field input,
    .field select,
    .field textarea {
      width: 100%;
      padding: .55rem 0 .6rem;
      border: 0;
      border-bottom: 1px solid var(--line-strong);
      border-radius: 0;
      background: transparent;
      font-size: 1rem;
      color: var(--ink);
      transition: border-color .2s;
    }
    .field input::placeholder,
    .field textarea::placeholder { color: #8b8275; opacity: 1; }
    .field textarea { min-height: 94px; resize: vertical; }
    .field input:focus,
    .field select:focus,
    .field textarea:focus { outline: none; border-bottom-color: var(--red); box-shadow: 0 1px 0 var(--red); }
    .field input:focus-visible,
    .field select:focus-visible,
    .field textarea:focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }
    .field select {
      appearance: none;
      padding-right: 1.5rem;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%2317140f' stroke-width='1.4'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right .2rem center;
    }
    .form-note {
      font-size: .59rem;
      line-height: 1.55;
      color: var(--ink-soft);
    }
    .form-status {
      min-height: 1.2em;
      font-size: .65rem;
      line-height: 1.5;
      color: var(--red-deep);
    }
    .contact-form .btn { margin-top: .1rem; }
    @media (min-width: 460px) {
      .form-row--two { grid-template-columns: 1fr 1fr; }
    }
    @media (min-width: 960px) {
      .contact-grid { grid-template-columns: minmax(0, 1.1fr) minmax(370px, .82fr); align-items: start; }
    }

    /* =========================================================
       16. FOOTER
       ========================================================= */
    .footer {
      background: var(--ink);
      color: var(--paper);
      padding-block: clamp(2rem, 4vw, 3rem) 1.2rem;
      border-top: 1px solid rgba(244, 239, 229, .2);
    }
    .footer-top {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1.5rem;
      padding-bottom: clamp(2rem, 5vw, 4rem);
    }
    .footer-wordmark {
      font-family: var(--serif);
      font-size: clamp(4rem, 17vw, 15rem);
      line-height: .72;
      letter-spacing: -.055em;
      color: transparent;
      -webkit-text-stroke: 1px rgba(244, 239, 229, .5);
    }
    .footer-wordmark .dot { -webkit-text-stroke: 0; color: var(--red); }
    .footer-brandline {
      margin-top: .9rem;
      font-size: .54rem;
      font-weight: 500;
      letter-spacing: .13em;
      line-height: 1.6;
      text-transform: uppercase;
      color: rgba(244, 239, 229, .55);
    }
    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: .65rem 1.5rem;
      align-items: center;
      padding-top: .2rem;
      font-size: .58rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
    }
    .footer-links a {
      padding-bottom: .15rem;
      border-bottom: 1px solid transparent;
      text-decoration: none;
      transition: color .2s, border-color .2s;
    }
    .footer-links a:hover { color: var(--butter); border-color: var(--butter); }
    .footer-bottom {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: .6rem 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(244, 239, 229, .18);
      font-size: .52rem;
      font-weight: 500;
      letter-spacing: .08em;
      line-height: 1.6;
      text-transform: uppercase;
      color: rgba(244, 239, 229, .52);
    }
    .footer-bottom a { text-decoration: none; }
    .footer-bottom a:hover { color: var(--butter); }

    /* =========================================================
       17. REDUCED MOTION & SMALL TWEAKS
       ========================================================= */
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      *, *::before, *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
        scroll-behavior: auto !important;
      }
      .ticker-track { animation: none; }
      .stamp-ring { animation: none; }
      .cursor { display: none !important; }
    }

    @media (max-width: 370px) {
      .mast-inner { column-gap: .5rem; }
      .brand sup { display: none; }
      .mast-cta { padding-inline: .6rem; font-size: .5rem; }
      .hero-name { font-size: clamp(4.8rem, 21vw, 6rem); }
      .hero-top .edition { display: none; }
    }

    /* =========================================================
       18. PAYMENTS (UPI)
       PhonePe and Paytm are UPI apps. One UPI ID, three links.
       ========================================================= */
    .pay-box {
      margin-top: 1.7rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--line);
      max-width: 38rem;
    }
    .pay-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .pay-title {
      font-family: var(--sans);
      font-size: .64rem;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .pay-id {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: .55rem;
      margin-top: .7rem;
      font-family: var(--sans);
      font-size: .95rem;
    }
    .pay-id > span {
      font-size: .58rem;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .pay-id strong { font-weight: 500; letter-spacing: .01em; }
    .copy-btn {
      min-height: 32px;
      padding: .35rem .65rem;
      border: 1px solid var(--line-strong);
      border-radius: 999px;
      background: transparent;
      font-size: .55rem;
      font-weight: 600;
      letter-spacing: .1em;
      text-transform: uppercase;
      transition: background-color .25s, color .25s, border-color .25s;
    }
    .copy-btn:hover { background: var(--ink); border-color: var(--ink); color: var(--paper); }
    .pay-actions {
      display: flex;
      flex-wrap: wrap;
      gap: .5rem;
      margin-top: 1rem;
    }
    .pay-note {
      margin-top: .85rem;
      max-width: 46ch;
      font-size: .82rem;
      line-height: 1.55;
      color: var(--ink-soft);
    }
    .pay-qr {
      display: block;
      width: 164px;
      height: 164px;
      margin-top: 1.1rem;
      padding: .5rem;
      border: 1px solid var(--line);
      background: #fff;
      object-fit: contain;
    }
    .pay-qr-fallback {
      display: grid;
      place-items: center;
      width: 164px;
      height: 164px;
      margin-top: 1.1rem;
      padding: .75rem;
      border: 1px dashed var(--line-strong);
      text-align: center;
      font-size: .55rem;
      line-height: 1.5;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .pay-status {
      min-height: 1.2em;
      margin-top: .5rem;
      font-size: .68rem;
      color: var(--red-deep);
    }

    /* Optional real photos inside any media frame. */
    .media-img {
      position: absolute;
      inset: 0;
      z-index: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .media > :not(.media-img) { z-index: 1; }

    @media (max-width: 640px) {
      .pay-qr,
      .pay-qr-fallback { width: 148px; height: 148px; }
    }

    /* Contact sits on deep red, so the UPI block needs light-on-red values. */
    .contact .pay-box { border-top-color: rgba(244, 239, 229, .28); }
    .contact .pay-title,
    .contact .pay-id > span,
    .contact .pay-note { color: rgba(244, 239, 229, .78); }
    .contact .pay-id strong { color: var(--paper); }
    .contact .copy-btn {
      border-color: rgba(244, 239, 229, .42);
      color: var(--paper);
    }
    .contact .copy-btn:hover {
      background: var(--paper);
      border-color: var(--paper);
      color: var(--red-deep);
    }
    .contact .pay-actions .btn--line {
      border-color: rgba(244, 239, 229, .55);
      color: var(--paper);
    }
    .contact .pay-actions .btn--line:hover {
      background: var(--paper);
      border-color: var(--paper);
      color: var(--red-deep);
    }
    .contact .pay-actions .btn--fill {
      background: var(--paper);
      border-color: var(--paper);
      color: var(--red-deep);
    }
    .contact .pay-actions .btn--fill:hover {
      background: var(--butter);
      border-color: var(--butter);
      color: var(--ink);
    }
    .contact .pay-status { color: var(--butter); }
    .contact .pay-qr { border-color: rgba(244, 239, 229, .38); }`;


export default App;
