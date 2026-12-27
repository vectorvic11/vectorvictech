import './Contact.css';

export default function Contact() {
  // Update emailAddress to "hello@vectorvictech.com" once your domain + Zoho are ready
  const emailAddress = "victorosita@vectorvictech.com";
  const whatsappNumber = "2349081341624"; // Format: country code + number (no + or spaces)
  const linkedinProfile = "victor-osita-egbe";

  const whatsappMessage = encodeURIComponent(
    "Hi VectorVic Tech! I'd like to discuss a website/app project for my business."
  );
  const emailSubject = encodeURIComponent(
    "Website / Project Inquiry — VectorVic Tech"
  );

  return (
    <section id="contact" className="contact">
      <div className="contact-container">

        {/* HEADER */}
        <div className="section-header">
          <span className="contact-tag">CONTACT</span>
          <h2 className="contact-main-title">
            Let’s build something <span className="highlight">great.</span>
          </h2>
          <p className="contact-subtext">
            Ready to launch a high-speed website, boost your Google ranking, or
            request a free preview? Reach out directly—we reply within a few hours.
          </p>
        </div>

        {/* CONTACT CARDS */}
        <div className="contact-cards">

          {/* Email Card */}
          <a
            href={`mailto:${emailAddress}?subject=${emailSubject}`}
            className="card"
          >
            <p className="card-label">EMAIL</p>
            <h3 className="card-value">{emailAddress}</h3>
          </a>

          {/* WhatsApp Card */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
          >
            <p className="card-label">WHATSAPP</p>
            <h3 className="card-value">+234 908 134 1624</h3>
          </a>

          {/* LinkedIn Card */}
          <a
            href={`https://www.linkedin.com/in/${linkedinProfile}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
          >
            <p className="card-label">LINKEDIN</p>
            <h3 className="card-value">/in/{linkedinProfile}</h3>
          </a>

        </div>

        {/* ACTION BUTTON */}
        <div className="contact-action">
          <a
            href={`mailto:${emailAddress}?subject=${emailSubject}`}
            className="send-message-btn"
          >
            Start a Project &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}