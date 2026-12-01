import { schoolInfo } from "../data/schoolData";
import "./Contact.css";

function Contact() {
  return (
    <main>
      <section className="contact-hero-section">
        <div className="contact-hero-container">
          <p className="contact-hero-eyebrow">CONTACT US</p>
          <h1 className="contact-hero-title">We'd love to hear from you</h1>
          <p className="contact-hero-description">
            For enquiries, the quickest way to reach us is on WhatsApp. You are
            also welcome to call, email or visit the school.
          </p>
        </div>
      </section>

      <section className="contact-details-section">
        <div className="contact-details-container">
          <div className="contact-methods-column">
            <div className="contact-whatsapp-card" data-aos="fade-right">
              <h2>Chat with us on WhatsApp</h2>
              <p>Send us a message and we'll reply as soon as possible.</p>
              <a
                className="contact-whatsapp-link"
                href={schoolInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span>{schoolInfo.whatsapp}</span>
              </a>
            </div>

            <article className="contact-info-card" data-aos="fade-up" data-aos-delay="100">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
              <div className="contact-info-copy">
                <h3>Address</h3>
                <p>{schoolInfo.address}</p>
              </div>
            </article>

            <article className="contact-info-card" data-aos="fade-up" data-aos-delay="200">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-7-7l3-2-2-5Z"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <div className="contact-info-copy">
                <h3>Phone</h3>
                <div className="contact-info-links">
                  <a href="tel:+2348060355540">{schoolInfo.whatsapp}</a>
                  <a href="tel:+2348033861216">{schoolInfo.phone}</a>
                </div>
              </div>
            </article>

            <article className="contact-info-card" data-aos="fade-up" data-aos-delay="300">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="m4 7 8 6 8-6"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <div className="contact-info-copy">
                <h3>Email</h3>
                <a className="contact-email-link" href={`mailto:${schoolInfo.email}`}>
                  {schoolInfo.email}
                </a>
              </div>
            </article>
          </div>

          <div className="contact-map-column" data-aos="fade-left">
            <iframe
              className="contact-map-embed"
              title={`Google Map showing ${schoolInfo.name} at ${schoolInfo.address}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(schoolInfo.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="contact-directions-link"
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(schoolInfo.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions on Google Maps
            </a>
          </div>
        </div>
      </section>

      <a
        href={schoolInfo.whatsappLink}
        className="contact-floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.98L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.78 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.18-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Z"
          />
        </svg>
      </a>
    </main>
  );
}

export default Contact;
