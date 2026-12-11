const SLUG = "reelly-chatgpt-plugin-uae-off-plan";
const POST_URL = `https://reelly.ai/blog-posts/${SLUG}`;
const IMAGE = `https://reelly.ai/news/${SLUG}/cover.jpg`;

const faq: [string, string][] = [
  ["What is the Reelly plugin for ChatGPT?", "It is the official Reelly plugin in the ChatGPT plugin directory, listed as Reelly AI. It lets you search and compare UAE off-plan projects from the Reelly database inside ChatGPT."],
  ["What do I need to use it?", "A ChatGPT account and a Reelly account. You sign in to Reelly when you connect the plugin. No API key is needed."],
  ["Is it free for agents?", "You can start free with your Reelly account."],
  ["Can it make a client presentation?", "Yes. It creates a PDF presentation of a project with your own branding."],
  ["Can it book a unit or message a client?", "No. Booking, payments and sending messages are not supported."],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: "The Official Reelly Plugin for ChatGPT Is Live: UAE Off-Plan Data",
    description:
      "The official Reelly plugin is live in ChatGPT. Search UAE off-plan projects, compare payment plans and create branded client PDFs in one chat.",
    image: [IMAGE],
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    mainEntityOfPage: POST_URL,
    url: POST_URL,
    author: { "@type": "Organization", name: "Reelly", url: "https://reelly.ai" },
    publisher: { "@type": "Organization", name: "Reelly", url: "https://reelly.ai" },
    keywords: "Reelly plugin ChatGPT, ChatGPT for real estate agents Dubai, UAE off-plan search, off-plan projects Dubai, ChatGPT plugin real estate",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "The official Reelly plugin for ChatGPT",
    description: "How real estate agents in the UAE use the Reelly plugin in ChatGPT.",
    thumbnailUrl: [`https://reelly.ai/news/${SLUG}/reel-poster.jpg`],
    contentUrl: `https://reelly.ai/news/${SLUG}/reel.mp4`,
    uploadDate: "2026-12-11T09:00:00+04:00",
    duration: "PT1M18S",
  },
];

export default function S03WEmbed() {
  return (
    <div className="w-embed">
      <meta property="og:title" content="Reelly Plugin for ChatGPT: UAE Off-Plan Search for Agents" />
      {" "}
      <meta property="og:description" content="The official Reelly plugin is live in ChatGPT. Search UAE off-plan projects, compare payment plans and create branded client PDFs in one chat." />
      {" "}
      <meta property="og:image" content={`/news/${SLUG}/cover.jpg`} />
      {" "}
      <meta property="og:url" content={SLUG} />
      {" "}
      <meta property="og:type" content="article" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
