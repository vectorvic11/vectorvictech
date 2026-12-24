import "./Pricing.css";

const plans = [
  {
    name: "Express Launch",
    badge: "Starter",
    price: "$550",
    tagline:
      "Best for solo tradesmen, cleaners, and local businesses launching fast.",
    features: [
      "1-Page High-Converting Landing Page (React + Tailwind)",
      "95–100 Google PageSpeed Optimization",
      "Click-to-Call, WhatsApp & Quote Form Integration",
      "Google Maps Embed & Basic On-Page SEO",
      "2 Rounds of Revisions",
      "Delivered in 5–7 Days",
    ],
    cta: "Start Express Build",
    popular: false,
  },
  {
    name: "Growth Business",
    badge: "Most Popular",
    price: "$850",
    tagline:
      "Best for HVAC, roofing, plumbing, dental, and established service brands.",
    features: [
      "Everything in Express Launch",
      "Up to 5 Custom Pages (Home, Services, About, Reviews, Contact)",
      "Optional Bilingual Toggle (e.g., English + Spanish)",
      "Local SEO Schema Markup for Google Ranking",
      "Multi-Step Booking / Quote Form + Analytics",
      "30 Days Free Post-Launch Support",
    ],
    cta: "Book Growth Package",
    popular: true,
  },
  {
    name: "Custom Platform / CMS",
    badge: "Scale",
    price: "$2,600",
    tagline:
      "Best for real estate portals, e-commerce, and businesses needing admin control.",
    features: [
      "Everything in Growth Business",
      "Up to 12 Pages + Custom UI/UX Architecture",
      "Admin Dashboard / CMS (Edit listings & prices yourself)",
      "Database, Client Logins & Booking Management",
      "Online Payments (Stripe / PayPal / Paystack)",
      "60 Days Priority Support & Video Walkthrough",
    ],
    cta: "Request Platform Scope",
    popular: false,
  },
  {
    name: "Web & Mobile App Suite",
    badge: "Enterprise",
    price: "$4,800+",
    tagline:
      "Best for startups and enterprises needing a web platform plus mobile apps.",
    features: [
      "Full Architecture & Custom UI/UX Prototyping",
      "Custom Web App + iOS & Android Mobile App",
      "Scalable Cloud Backend & API Integrations",
      "Role-Based Accounts, Push Alerts & Analytics",
      "App Store & Google Play Launch Assistance",
      "90 Days Dedicated Technical Support",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="pricing-container">
        <div className="pricing-header">
          <span className="pricing-label">TRANSPARENT PRICING</span>
          <h2 className="pricing-title">
            Simple packages built for <span>ROI.</span>
          </h2>
          <p className="pricing-subtitle">
            Fixed-scope pricing in USD with clear timelines—no agency bloat or
            hidden fees.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card ${plan.popular ? "popular" : ""}`}
            >
              <div className="pricing-card-top">
                <span
                  className={`pricing-badge ${plan.popular ? "popular-badge" : ""}`}
                >
                  {plan.badge}
                </span>
                <h3 className="pricing-name">{plan.name}</h3>
                <div className="pricing-price">{plan.price}</div>
                <p className="pricing-tagline">{plan.tagline}</p>
              </div>

              <ul className="pricing-features">
                {plan.features.map((item, i) => (
                  <li key={i}>
                    <span className="check">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`pricing-btn ${plan.popular ? "pricing-btn-primary" : ""}`}
              >
                {plan.cta} →
              </a>
            </div>
          ))}
        </div>

<div className="pricing-notes">
          <p>
            <strong>Payment Terms:</strong> 50% deposit to begin, 50% on final
            approval before launch.
          </p>
          <p style={{ marginTop: "8px" }}>
            <span>Optional Care &amp; Hosting: $49/mo</span> (uptime, backups
            &amp; minor edits) &nbsp;|&nbsp;{" "}
            <span>SEO &amp; Growth Retainer: $150/mo</span> (monthly Local SEO,
            Google Profile updates &amp; priority code/media changes).
          </p>
        </div>
      </div>
    </section>
  );
}