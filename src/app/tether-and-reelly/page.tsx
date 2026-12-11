import type { Metadata } from "next";
import LegacyWebflow, { type LegacyPage } from "@/components/LegacyWebflow";
import Navbar2 from "@/components/webflow/Navbar2";
import S01TetherSection from "./_sections/S01TetherSection";
import S02TetherSection from "./_sections/S02TetherSection";
import S03TetherSection from "./_sections/S03TetherSection";
import S04TetherSection from "./_sections/S04TetherSection";
import Footer from "@/components/webflow/Footer";

export const metadata: Metadata = {
  "alternates": { "canonical": "/tether-and-reelly" },
  "title": "Reelly and Tether: Stablecoins in Real Estate",
  "description": "Reelly and Tether have joined forces to educate real estate agents on the benefits of stablecoins in real estate.",
  "openGraph": {
    "title": "Reelly and Tether: Stablecoins in Real Estate",
    "description": "Reelly and Tether have joined forces to educate real estate agents on the benefits of stablecoins in real estate.",
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Reelly and Tether: Stablecoins in Real Estate",
    "description": "Reelly and Tether have joined forces to educate real estate agents on the benefits of stablecoins in real estate."
  }
};

const page: LegacyPage = {
  "wfPage": "67880abd87f995e548448338",
  "bodyClass": "body-13",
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
      "src": "/legacy/js/inline-2218413ac1.js",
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

export default function Page() {
  return (
    <div className={page.bodyClass}>
      <Navbar2 />
      <S01TetherSection />
      <S02TetherSection />
      <S03TetherSection />
      <S04TetherSection />
      <Footer />
      <LegacyWebflow {...page} />
    </div>
  );
}
