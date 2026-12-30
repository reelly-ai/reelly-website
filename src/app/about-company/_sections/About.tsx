import { BrandMark } from "@/app/_sections/McpInstallModal";
import "./About.css";

const WHATSAPP = "https://wa.me/971585930745";
const CDN = "/cdn/6297c98631a984c162542adb/";

// Every number needs a source and a date (see the note under the numbers). Re-check before editing.
const numbers = [
  { value: "81,000+", label: "registered users, most of them agents" },
  { value: "2,200+", label: "off-plan projects in the UAE" },
  { value: "500+", label: "developers in our database" },
  { value: "6,500+", label: "real estate companies, counted by company email domain" },
];

// The row stays centred with two or three people.
const founders = [
  { name: "Vitalii Ryzhak", role: "Co-founder and CEO", photo: "66d77314275ebf326d39a6e7_Ellipse-955.avif" },
  { name: "Vitalii Shevchuk", role: "Co-founder and CPO", photo: "66d77314a10aa108c5c0a06b_Ellipse-955-2.avif" },
];

const agentSteps = [
  { title: "Search", text: "Off-plan projects in one database" },
  { title: "Compare", text: "Prices, units and payment plans" },
  { title: "Offer", text: "Ready to send to your client" },
];

const developerSteps = [
  { title: "Your project", text: "Listed on Reelly" },
  { title: "Agents", text: "Open it and prepare offers" },
  { title: "Their response", text: "Shown to you in Reelly BRM" },
];

const Path = ({ steps, look }: { steps: { title: string; text: string }[]; look: string }) => (
  <div className={`rab-path ${look}`}>
    <ol>
      {steps.map((s) => (
        <li key={s.title}>
          <strong>{s.title}</strong>
          <span>{s.text}</span>
        </li>
      ))}
    </ol>
  </div>
);

const WhatsAppButton = ({ place }: { place: string }) => (
  <a href={WHATSAPP} target="_blank" rel="noopener" className="rab-btn" data-mixpanel={`about-whatsapp-${place}`}>
    Message us on WhatsApp
  </a>
);

export default function About() {
  return (
    <main className="rab">
      <section className="rab-hero" aria-labelledby="about-title">
        <div className="rab-w rab-hero-grid">
          <div>
            <p className="rab-label">About Reelly</p>
            <h1 id="about-title">
              We connect UAE developers and <span className="rab-grad-dark">real estate agents</span>
            </h1>
            <p className="rab-lead">
              Reelly is a property technology company in Dubai. Agents use our platform to find off-plan projects for
              their clients. Developers use it to show their projects to agents.
            </p>
            <WhatsAppButton place="hero" />
          </div>
          <img src="/about/reelly-icon-3d-silver.webp" width={972} height={902} alt="" className="rab-icon" />
        </div>
      </section>

      <section className="rab-sec" aria-labelledby="why-title">
        <div className="rab-w rab-why">
          <div>
            <h2 id="why-title">A large market needs one shared place</h2>
            <p className="rab-lead">
              Off-plan projects come from hundreds of developers. Each one has its own prices, units and payment plans.
              Agents need to compare them. Developers need agents to know about them.
            </p>
            <p className="rab-lead">We built Reelly so both sides can work in one place.</p>
          </div>
          <div>
            <dl className="rab-market">
              <div>
                <dt>property sales in Dubai in 2025</dt>
                <dd>AED 682.5 billion</dd>
              </div>
              <div>
                <dt>property deals in Dubai in 2025</dt>
                <dd>214,912</dd>
              </div>
            </dl>
            <p className="rab-note">
              Source: Dubai Land Department, full year 2025. All property sales, not only{" "}
              <span className="rab-nb">off-plan.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="rab-sec rab-surface" aria-labelledby="what-title">
        <div className="rab-w">
          <h2 id="what-title">One platform, two sides</h2>
          <div className="rab-two">
            <article className="rab-card">
              <div className="rab-card-text">
                <h3>For agents</h3>
                <p>
                  Search off-plan projects in all seven emirates. Compare prices, units and payment plans. Prepare an
                  offer for your client. Reelly is free for agents.
                </p>
                <a href="https://app.reelly.ai/auth/signup" className="rab-link">
                  Create a free account
                </a>
              </div>
              <Path steps={agentSteps} look="rab-path-light" />
            </article>
            <article className="rab-card">
              <div className="rab-card-text">
                <h3>For developers</h3>
                <p>
                  List your projects for free. Pay for promotion if you want more agents to see them. Reelly BRM shows
                  how agents respond to your projects.
                </p>
                <a href="/for-developer" className="rab-link">
                  See Reelly for developers
                </a>
              </div>
              <Path steps={developerSteps} look="rab-path-bright" />
            </article>
          </div>
          <p className="rab-under">
            Reelly also offers a paid data API for websites and software.{" "}
            <a href="/api-extended" className="rab-link">
              See the API
            </a>
          </p>
        </div>
      </section>

      <section className="rab-sec" aria-labelledby="chat-title">
        <div className="rab-w rab-chat">
          <div>
            <h2 id="chat-title">Reelly also works in Claude and ChatGPT</h2>
            <p className="rab-lead">
              Many people now start their work in an AI assistant. So we connected Reelly to Claude and ChatGPT. Agents
              can ask about UAE off-plan projects in plain words and get answers from the Reelly database.
            </p>
            <p className="rab-lead">You can start for free. Extended plans are paid.</p>
            <a href="/blog-posts/reelly-mcp-server-dubai-off-plan-claude-chatgpt" className="rab-link">
              How to connect
            </a>
          </div>
          <figure className="rab-ask">
            <figcaption>Example question</figcaption>
            <blockquote>Show me 2-bedroom projects in Dubai Marina under{" "}
              <span className="rab-nb">AED 3 million.</span>
            </blockquote>
            <div className="rab-apps">
              <span>
                <BrandMark which="claude" size={20} /> Claude
              </span>
              <span>
                <BrandMark which="chatgpt" size={20} /> ChatGPT
              </span>
            </div>
          </figure>
        </div>
      </section>

      <section className="rab-sec rab-tint" aria-labelledby="numbers-title">
        <div className="rab-w">
          <h2 id="numbers-title">Reelly in numbers</h2>
          <dl className="rab-numbers">
            {numbers.map((n) => (
              <div key={n.value}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
          <p className="rab-note">
            Users, projects and developers: December 2026. Developers include all countries on Reelly. Companies:
            November 2026.
          </p>
        </div>
      </section>

      <section className="rab-sec" aria-labelledby="founders-title">
        <div className="rab-w rab-people">
          <div>
            <h2 id="founders-title">The founders</h2>
            <p className="rab-lead">
              Reelly is led by its founders. They are responsible for the company and the product.
            </p>
            <ul className="rab-founders">
              {founders.map((f) => (
                <li key={f.name}>
                  <img src={CDN + f.photo} width={781} height={780} loading="lazy" alt={f.name} />
                  <strong>{f.name}</strong>
                  <span>{f.role}</span>
                </li>
              ))}
            </ul>
            <a href="/careers" className="rab-link">
              Work with us
            </a>
          </div>
          <figure className="rab-photo">
            <img
              src="/cdn/62a47d8c21acef8236283091/6a630961b04755cb676f9cfa_image-229.jpg"
              width={992}
              height={580}
              loading="lazy"
              alt="Group photo in front of the Savills sign"
            />
            <figcaption>
              From our news, August 2026.{" "}
              <a href="/blog-posts/reelly-brm-is-live-savills-is-in" className="rab-link">
                Reelly BRM is live, Savills is in
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="rab-sec rab-surface" aria-labelledby="contact-title">
        <div className="rab-w rab-contact">
          <div>
            <h2 id="contact-title">Talk to us</h2>
            <p className="rab-lead">
              Are you a developer, an agency, a partner or a journalist? Send us a message.
            </p>
            <div className="rab-actions">
              <WhatsAppButton place="contact" />
              <a href="mailto:info@reelly.ai" className="rab-link">
                info@reelly.ai
              </a>
            </div>
          </div>
          <dl className="rab-facts">
            <div>
              <dt>Registered company</dt>
              <dd>
                Reelly Tech Ltd
                <br />
                DIFC, Gate Avenue, South Zone, Level 1, Dubai, UAE
              </dd>
            </div>
            <div>
              <dt>Recognition</dt>
              <dd>
                Proptech Company of the Year 2025, <span className="rab-nb">1st Runner-Up</span>{" "}
                <a href="https://awards.propertyfinder.ae/?p=6251" target="_blank" rel="noopener" className="rab-link">
                  Property Finder Awards
                </a>
              </dd>
            </div>
            <div>
              <dt>News</dt>
              <dd>
                <a href="/blog" className="rab-link">
                  Read our news
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
