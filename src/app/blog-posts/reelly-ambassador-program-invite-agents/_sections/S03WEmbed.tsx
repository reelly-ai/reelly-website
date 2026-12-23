const SLUG = "reelly-ambassador-program-invite-agents";
const POST_URL = `https://reelly.ai/blog-posts/${SLUG}`;
const IMAGE = `https://reelly.ai/news/${SLUG}/cover.jpg`;

const faq: [string, string][] = [
  ["Who can join the Reelly Ambassador Program?", "Any agent who uses Reelly in Claude or ChatGPT, or through the Reelly API. Your personal code appears after your first request."],
  ["What does my colleague get?", "500 extra requests on top of the free requests every new user gets. They need to add your code before their first payment."],
  ["Does the code change the price of a plan?", "No. The price is the same with and without a code."],
  ["What happens if I already pay for a higher plan than Start?", "You keep your plan. During the free year you pay only the difference between your plan and Start."],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: "Reelly Ambassador Program: Invite Agents, Earn a Free Year",
    description:
      "Invite agents to Reelly in Claude or ChatGPT. Get +100 requests when they start, +500 when they pay, and a free year of Start after 10 paid colleagues.",
    image: [IMAGE],
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    mainEntityOfPage: POST_URL,
    url: POST_URL,
    author: { "@type": "Organization", name: "Reelly", url: "https://reelly.ai" },
    publisher: { "@type": "Organization", name: "Reelly", url: "https://reelly.ai" },
    keywords: "Reelly Ambassador Program, real estate agent referral program UAE, Reelly referral code, Claude for real estate agents, ChatGPT for real estate agents Dubai",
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
];

export default function S03WEmbed() {
  return (
    <div className="w-embed">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
