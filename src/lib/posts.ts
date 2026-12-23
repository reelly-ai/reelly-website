// Every news post, newest first. Used by the full list on /blog, the sitemap (lastmod) and NewsArticle data.
// Adding a post: add it here as the first item (see docs/NEWS.md). The build fails if a post folder is missing.
export type Post = {
  slug: string;
  title: string;
  description: string;
  /** Publication date, YYYY-MM-DD: the same date that is shown on the post page. */
  date: string;
  /** Set only when the text of the post really changed. */
  updated?: string;
  image: string;
};

export const posts: Post[] = [
  {
    slug: "reelly-ambassador-program-invite-agents",
    title: "Reelly Ambassador Program: Invite Agents, Earn a Free Year",
    description: "Invite agents to Reelly in Claude or ChatGPT. Get +100 requests when they start, +500 when they pay, and a free year of Start after 10 paid colleagues.",
    date: "2026-12-23",
    image: "/news/reelly-ambassador-program-invite-agents/cover.jpg",
  },
  {
    slug: "reelly-chatgpt-plugin-uae-off-plan",
    title: "The Official Reelly Plugin for ChatGPT Is Live: UAE Off-Plan Data",
    description: "The official Reelly plugin is live in ChatGPT. Search UAE off-plan projects, compare payment plans and create branded client PDFs in one chat.",
    date: "2026-12-11",
    image: "/news/reelly-chatgpt-plugin-uae-off-plan/cover.jpg",
  },
  {
    slug: "reelly-6-1-new-off-plan-filters-dubai",
    title: "Reelly 6.1: New Off-Plan Filters and Smarter Sales Offers for Dubai Agents",
    description: "Reelly 6.1 adds off-plan filters for furnishing, branded projects and down payment, seven new Sales Offer currencies and a cleaner project list.",
    date: "2026-11-27",
    image: "/news/reelly-6-1-new-off-plan-filters-dubai/cover.jpg",
  },
  {
    slug: "reelly-mcp-server-dubai-off-plan-claude-chatgpt",
    title: "Reelly MCP Server Is Live: Search Dubai Off-Plan Projects Inside Claude and ChatGPT",
    description: "Connect Reelly to Claude or ChatGPT and search 2,300+ UAE off-plan projects, compare payment plans and generate client PDFs. Start free.",
    date: "2026-11-27",
    image: "/news/reelly-mcp-server-dubai-off-plan-claude-chatgpt/cover.jpg",
  },
  {
    slug: "reelly-brm-is-live-savills-is-in",
    title: "Reelly Launches BRM: A New Tool for Developers",
    description: "Reelly officially launches Reelly BRM, a product built for developers: it helps them identify the agents who generate most of their sales.",
    date: "2026-08-03",
    image: "/cdn/62a47d8c21acef8236283091/6a630961b04755cb676f9cfa_image-229.jpg",
  },
  {
    slug: "a-tool-that-allows",
    title: "We are launching a new technology to the market",
    description: "A tool that allows every user to create their own AI Agent that can think and act.",
    date: "2026-04-13",
    image: "/cdn/62a47d8c21acef8236283091/69ce601144eb47268950c139_3.0-Banner-News.png",
  },
  {
    slug: "reelly-x-easywill-official-partnership",
    title: "Reelly × Easywill: Official Partnership",
    description: "Reelly × Easywill — an official partnership enabling your clients to create legally compliant UAE wills through a fully guided, online process.",
    date: "2026-04-13",
    image: "https://cdn.prod.website-files.com/62a47d8c21acef8236283091/69c3e2856ee29f1a8ce458df_Frame%201618868870%20(2).png",
  },
  {
    slug: "dps-dubais-largest-property-show-is-opening",
    title: "DPS: Dubai’s Largest Property Show is Opening",
    description: "The Dubai real estate market has long been waiting for an offline realization of Reelly’s concept — a space where sales offices of multiple developers are located in one place.",
    date: "2026-03-25",
    image: "https://cdn.prod.website-files.com/62a47d8c21acef8236283091/69c3e1c178e23d6f608b7440_Frame%201618868873%20(2).png",
  },
  {
    slug: "reelly-x-ohana-strategic-partnership",
    title: "Reelly × Ohana: Strategic Partnership",
    description: "This collaboration is about building a structured and scalable sales infrastructure for all shareholders.",
    date: "2026-03-25",
    image: "https://cdn.prod.website-files.com/62a47d8c21acef8236283091/69c3e25bc2606c7911c423c8_Frame%201618868872%20(2).png",
  },
  {
    slug: "reelly-2-5-smarter-faster-more-connected",
    title: "Reelly 2.5 Smarter, Faster, More Connected",
    description: "Enhanced payment logic, flexible sales offers, and direct developer contact for seamless project workflows.",
    date: "2026-02-27",
    image: "/cdn/62a47d8c21acef8236283091/699fbd42bea832bea78ae276_Rectangle-144500.png",
  },
  {
    slug: "founder-of-the-year---middle-east-finalists-announced",
    title: "Founder of the Year – Middle East Finalists Announced",
    description: "Middle East nominations are closed — Regional Finalists for Founder of the Year are announced, kicking off the next phase toward the global stage",
    date: "2026-02-26",
    image: "/cdn/62a47d8c21acef8236283091/699fb5b795bd06dd5bff1c3f_Rectangle-144503.png",
  },
  {
    slug: "reelly-ai-receives-prestigious-property-finder-award",
    title: "Reelly AI Receives Prestigious Property Finder Award",
    description: "Reelly AI has been honored with one of the UAE’s most prestigious awards in the real estate sector — recognition from Property Finder in its category.",
    date: "2026-02-26",
    image: "/cdn/62a47d8c21acef8236283091/699fbb3de27fca046f04f2d3_Rectangle-144506.png",
  },
  {
    slug: "reelly-expands-strategic-partnership-in-abu-dhabi",
    title: "Reelly Expands Strategic Partnership in Abu Dhabi",
    description: "Reelly is expanding in Abu Dhabi, strengthening ties with Ohana Development as part of its strategy to build direct partnerships with leading UAE developers.",
    date: "2026-02-26",
    image: "/cdn/62a47d8c21acef8236283091/699fb70ae7ca50b27cef2a7a_Rectangle-144504.png",
  },
  {
    slug: "reelly-in-top-10-at-proptech-connect",
    title: "Reelly in Top 10 at PropTech Connect",
    description: "Reelly has been officially recognized among the Top 10 Market Makers at PropTech Connect in Dubai — a key milestone in the company’s global proptech growth.",
    date: "2026-02-26",
    image: "/cdn/62a47d8c21acef8236283091/699fb7a9db8a2b2d5f399f6e_Rectangle-144505.png",
  },
];
