// Product screens for the About page, redrawn from the Reelly interface so that they stay sharp and readable
// on a phone. All data is an example: the project, the companies and the people are fictional (the same
// example project as on /for-developer). Never put real prices, agents or clients here: they go out of date.
import { BrandMark } from "@/app/_sections/McpInstallModal";
import "./Screens.css";

const IMG = "/about/example-";

const Tick = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <circle cx="8" cy="8" r="8" fill="currentColor" />
    <path d="m4.6 8.2 2.2 2.2 4.6-4.8" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Verified = () => (
  <span className="rsc-verified">
    <Tick /> Verified
  </span>
);

const Chips = ({ items, on = [] }: { items: string[]; on?: string[] }) => (
  <div className="rsc-chips">
    {items.map((x) => (
      <span key={x} className={on.includes(x) ? "rsc-chip rsc-on" : "rsc-chip"}>
        {x}
      </span>
    ))}
  </div>
);

const Bars = ({ title, rows }: { title: string; rows: [string, number][] }) => (
  <div className="rsc-bars">
    <b>{title}</b>
    {rows.map(([name, n]) => (
      <div key={name} className="rsc-bar">
        <i style={{ width: `${Math.min(100, n * 1.6)}%` }} />
        <span>{name}</span>
        <span>{n}%</span>
      </div>
    ))}
  </div>
);

const results = [
  { name: "Verrane Residences", place: "Palm Jumeirah", by: "Calder & Rowe", price: "4,900,000", plan: "60/40", tag: "Q4 2028", img: "exterior" },
  { name: "Solenne Tower", place: "Dubai Marina", by: "Calder & Rowe", price: "3,200,000", plan: "50/50", tag: "Q2 2028", img: "tower" },
  { name: "Aurelia Bay Residences", place: "Dubai Islands", by: "Calder & Rowe", price: "2,650,000", plan: "40/60", tag: "Q1 2029", img: "pool" },
];

export const FiltersScreen = () => (
  <div className="rsc rsc-search" role="img" aria-label="Reelly project search with filters by price, status, unit type, furnishing and down payment, and three matching projects">
    <div className="rsc-filters">
      <b className="rsc-h">Search &amp; filters</b>
      <b>Property price</b>
      <div className="rsc-pair">
        <span className="rsc-field"><small>Minimum price</small>2,000,000 AED</span>
        <span className="rsc-field"><small>Maximum price</small>5,000,000 AED</span>
      </div>
      <b>Development status</b>
      <Chips items={["Presale", "Under Construction", "Completed"]} on={["Presale"]} />
      <b>Unit type</b>
      <Chips items={["Apartments", "Villa", "Townhouse", "Penthouse"]} on={["Apartments"]} />
      <b>Furnishing</b>
      <Chips items={["Furnished", "Unfurnished"]} on={["Furnished"]} />
      <div className="rsc-row"><b>Branded project</b><span className="rsc-switch" /></div>
      <div className="rsc-row"><b>Down payment</b><span>up to 20%</span></div>
      <span className="rsc-btn">Show 3 projects</span>
    </div>
    <div className="rsc-results">
      <div className="rsc-bar-top">
        <Chips items={["List", "Map"]} on={["List"]} />
        <span>AED · ft²</span>
      </div>
      <div className="rsc-cards">
        {results.map((p) => (
          <div key={p.name} className="rsc-card">
            <div className="rsc-pic">
              <img src={`${IMG}${p.img}.webp`} alt="" loading="lazy" width={540} height={360} />
              <span className="rsc-tags"><em>Presale</em><em>{p.tag}</em></span>
            </div>
            <div className="rsc-card-text">
              <b>{p.name}</b>
              <span>{p.place} · {p.by}</span>
              <dl>
                <div><dt>Price from</dt><dd>{p.price} AED</dd></div>
                <div><dt>Payment plan</dt><dd>{p.plan}</dd></div>
              </dl>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const units = [
  ["2 Bedrooms", "14 units", "1,420 sqft", "4,900,000 AED"],
  ["3 Bedrooms", "8 units", "2,050 sqft", "7,300,000 AED"],
  ["4 Bedrooms", "3 units", "3,180 sqft", "12,400,000 AED"],
];

export const ProjectScreen = () => (
  <div className="rsc rsc-project" role="img" aria-label="Project profile in Reelly with photos, price, payment plan, handover and available units">
    <div className="rsc-gallery">
      <img src={`${IMG}exterior.webp`} alt="" loading="lazy" width={793} height={346} />
      <img src={`${IMG}interior.webp`} alt="" loading="lazy" width={533} height={450} />
      <img src={`${IMG}pool.webp`} alt="" loading="lazy" width={533} height={450} />
    </div>
    <div className="rsc-body">
      <span>Palm Jumeirah, Dubai</span>
      <b className="rsc-title">Verrane Residences</b>
      <dl className="rsc-facts">
        <div><dt>Price from</dt><dd>4,900,000 AED</dd></div>
        <div><dt>Payment plan</dt><dd>60/40</dd></div>
        <div><dt>Handover</dt><dd>Q4 2028</dd></div>
        <div><dt>Developer</dt><dd>Calder &amp; Rowe</dd></div>
      </dl>
      <b>Units &amp; Availability</b>
      <div className="rsc-units">
        {units.map((u) => (
          <div key={u[0]}>
            {u.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="rsc-foot">
        <Chips items={["Brochure PDF", "Floor Plan PDF"]} />
        <span className="rsc-btn">Generate Sales Offer</span>
      </div>
    </div>
  </div>
);

export const OfferScreen = () => (
  <div className="rsc-offer" role="img" aria-label="Sales offer PDF with the project on the cover and the agent's own contact card">
    <div className="rsc-sheet rsc-sheet-back">
      <span>Verrane Residences / Typical units</span>
    </div>
    <div className="rsc-sheet rsc-cover">
      <img src={`${IMG}tower.webp`} alt="" loading="lazy" width={594} height={556} />
      <span className="rsc-by">Presentation prepared by Crestline Realty</span>
      <div className="rsc-agent">
        <span className="rsc-ava">OH</span>
        <b>Omar Al Haddad</b>
        <span>Crestline Realty</span>
        <Verified />
        <span>English, Arabic</span>
      </div>
      <b className="rsc-cover-title">Verrane Residences</b>
    </div>
    <div className="rsc rsc-setup">
      <b>Presentation setup</b>
      <Chips items={["Developer", "Unit prices", "Unit availability", "Location map"]} on={["Developer", "Unit prices", "Location map"]} />
      <div className="rsc-row"><span>Language</span><b>English</b></div>
      <div className="rsc-row"><span>Currency</span><b>AED</b></div>
    </div>
  </div>
);

const live = [
  ["OH", "Omar Al Haddad", "Crestline Realty", "Created a PDF offer", "Live"],
  ["EV", "Elena Volkova", "Bluewater Realty", "Opened units", "4m ago"],
  ["PR", "Priya Raman", "Harbor & Key Properties", "Clicked sales contact", "11m ago"],
  ["JW", "James Whitford", "Meridian Prime Realty", "Visited project", "26m ago"],
];

export const BrmScreen = () => (
  <div className="rsc rsc-brm" role="img" aria-label="Reelly BRM dashboard with project visits, PDF offers, sales contacts and the latest agent actions">
    <div className="rsc-bar-top">
      <b className="rsc-h">Verrane Residences</b>
      <Chips items={["7D", "30D", "3M", "12M"]} on={["30D"]} />
    </div>
    <dl className="rsc-kpi">
      <div><dt>Visits</dt><dd>2,100</dd></div>
      <div><dt>PDF offers created</dt><dd>200</dd></div>
      <div><dt>Sales contacts</dt><dd>64</dd></div>
    </dl>
    <div className="rsc-chart">
      <b>Visits, day by day</b>
      <svg viewBox="0 0 600 130" preserveAspectRatio="none" aria-hidden="true">
        <path className="rsc-area" d="M0 74 40 98 80 92 120 40 160 50 200 46 240 34 280 62 320 100 360 92 400 30 440 42 480 36 520 24 560 50 600 58V130H0Z" />
        <path className="rsc-line" d="M0 74 40 98 80 92 120 40 160 50 200 46 240 34 280 62 320 100 360 92 400 30 440 42 480 36 520 24 560 50 600 58" />
      </svg>
    </div>
    <div className="rsc-live">
      <b>Agents on your project</b>
      {live.map(([i, name, company, act, when]) => (
        <div key={i}>
          <span className="rsc-ava">{i}</span>
          <span><b>{name}</b><small>{company}</small></span>
          <span>{act}</span>
          <span className={when === "Live" ? "rsc-now" : undefined}>{when}</span>
        </div>
      ))}
    </div>
  </div>
);

export const AgentScreen = () => (
  <div className="rsc rsc-profile" role="img" aria-label="Agent profile in Reelly BRM with stage, priority, districts of interest and unit types">
    <div className="rsc-who">
      <span className="rsc-ava">OH</span>
      <span>
        <b className="rsc-h">Omar Al Haddad</b>
        <small>Crestline Realty</small>
      </span>
      <Verified />
    </div>
    <div className="rsc-tabs"><span>Overview</span><span className="rsc-tab-on">Behaviour</span><span>Activity</span><span>Transactions</span></div>
    <div className="rsc-row"><span>Stage</span><b>Briefing</b></div>
    <div className="rsc-steps"><i /><i /><i /><i /><i /><i /></div>
    <div className="rsc-row"><span>Priority</span><b>High</b></div>
    <div className="rsc-row"><span>Offers for your projects</span><b>37</b></div>
    <Bars title="Districts of interest" rows={[["Palm Jumeirah", 41], ["Dubai Marina", 24], ["Dubai Islands", 17]]} />
    <Bars title="Unit type" rows={[["Apartments", 59], ["Penthouse", 26], ["Villa", 15]]} />
  </div>
);

export const ChatScreen = () => (
  <div className="rsc-chat" role="img" aria-label="Example chat: an agent asks for a two-bedroom apartment and gets a project card from Reelly">
    <div className="rsc-apps">
      <span><BrandMark which="claude" size={18} /> Claude</span>
      <span><BrandMark which="chatgpt" size={18} /> ChatGPT</span>
    </div>
    <p className="rsc-ask">Find a 2-bedroom on Palm Jumeirah under AED 5 million, handover in 2028.</p>
    <div className="rsc-reply">
      <span>Reelly found a project that fits:</span>
      <div className="rsc rsc-hit">
        <img src={`${IMG}exterior.webp`} alt="" loading="lazy" width={793} height={346} />
        <div>
          <b>Verrane Residences</b>
          <span>Palm Jumeirah · Calder &amp; Rowe</span>
          <dl>
            <div><dt>From</dt><dd>4,900,000 AED</dd></div>
            <div><dt>Plan</dt><dd>60/40</dd></div>
            <div><dt>Handover</dt><dd>Q4 2028</dd></div>
          </dl>
        </div>
      </div>
      <Chips items={["Show units", "Compare projects", "Create a PDF"]} />
    </div>
  </div>
);
