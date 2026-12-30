import type { Metadata } from "next";
import LegacyWebflow, { type LegacyPage } from "@/components/LegacyWebflow";
import Navbar from "@/components/webflow/Navbar";
import About from "./_sections/About";
import AboutJsonLd from "./_sections/AboutJsonLd";
import Footer from "@/components/webflow/Footer";

const TITLE = "About Reelly | Off-Plan Property Platform in Dubai, UAE";
const DESCRIPTION =
  "Reelly is a Dubai property technology company. Agents find UAE off-plan projects and prepare offers. Developers show projects to agents. Meet the company.";
const IMAGE = { url: "/about/share.jpg", width: 1200, height: 630, alt: "Reelly connects UAE developers and real estate agents" };

export const metadata: Metadata = {
  alternates: { canonical: "/about-company" },
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", url: "/about-company", siteName: "Reelly", locale: "en_US", images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

const page: LegacyPage = {
  "wfPage": "676e6d8551d226ebea2d2b4b",
  "bodyClass": "body-11",
  "styles": [
    "/legacy/webflow.css"
  ],
  "scripts": [
    {
      "src": "https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js"
    },
    {
      "src": "/legacy/js/inline-0c879ecfc1.js",
      "inline": true
    },
    {
      "src": "/legacy/js/inline-0e9e3ad57a.js",
      "inline": true
    },
    {
      "src": "/legacy/js/inline-0d60ae357c.js",
      "inline": true
    },
    {
      "src": "/legacy/js/inline-1d5f1d33e9.js",
      "inline": true
    },
    {
      "src": "/legacy/js/inline-b7f9d639cb.js",
      "inline": true
    },
    {
      "async": true,
      "src": "https://embed.wized.com/lnBEpfzj3X7t3rCHAY3j.js"
    },
    {
      "type": "module",
      "async": true,
      "attrs": {
        "data-wized-id": "lnBEpfzj3X7t3rCHAY3j"
      },
      "src": "https://embed.wized.com/v2/index.js"
    },
    {
      "src": "/legacy/js/inline-eb8a3b0624.js",
      "inline": true
    },
    {
      "type": "module",
      "async": true,
      "attrs": {
        "siteid": "6297c98631a984c162542adb"
      },
      "src": "/legacy/js/finsweetcomponentsconfig-1.0.103.js"
    },
    {
      "src": "https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=6297c98631a984c162542adb"
    },
    {
      "src": "/legacy/js/webflow.schunk.36b8fb49256177c8.js"
    },
    {
      "src": "/legacy/js/webflow.schunk.e6244fc23ea72279.js"
    },
    {
      "src": "/legacy/js/webflow.29649b96.88d82429db7fc9d9.js"
    },
    {
      "src": "/legacy/js/inline-a37b2cb214.js",
      "inline": true
    }
  ]
};

// webflow.css loads Inter as six .otf files (about 900 KB). This page replaces them with one 49 KB file (Inter, OFL),
// so the text appears faster. The rules must come after webflow.css, that is why they are not in About.css.
const FONT = "/about/inter-latin.woff2";
const fontCss = [300, 400, 500, 600, 700]
  .map((w) => `@font-face{font-family:Inter;src:url(${FONT}) format("woff2");font-weight:${w};font-style:normal;font-display:swap}`)
  .join("");

export default function Page() {
  return (
    <div className={page.bodyClass}>
      <link rel="preload" href={FONT} as="font" type="font/woff2" crossOrigin="anonymous" />
      <Navbar />
      <About />
      <AboutJsonLd name={TITLE} description={DESCRIPTION} />
      <Footer />
      <LegacyWebflow {...page} />
      <style href="about-inter" precedence="default">
        {fontCss}
      </style>
    </div>
  );
}
