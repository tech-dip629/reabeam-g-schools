import { schoolInfo } from "../data/schoolData";
import "./Staff.css";

const staffMembers = [
  {
    name: "Oluwasola Oluwakemi",
    position: "Principal",
    photo: "/IMAGES/STAFF/Natural-Lit%20Close-Up%20Portrait.webp",
  },
  {
    name: "Omoboye Christiana",
    position: "Vice Principal",
    photo: "/IMAGES/STAFF/PHOTO-2026-11-25-12-44-42%203.jpg",
  },
  {
    name: "Ruth Temitope Ola",
    position: "Head Teacher",
    photo: "/IMAGES/STAFF/PHOTO-2026-11-25-13-40-56.jpg",
  },
  {
    name: "Akintayo Dorcas Oluwadamilola",
    position: "Assistant Head Teacher",
    photo: "/IMAGES/STAFF/PHOTO-2026-11-25-14-19-45.jpg",
  },
  {
    name: "Joel Oluwagbemileke Babalola",
    position: "",
    photo: "/IMAGES/STAFF/PHOTO-2026-11-25-12-44-42%202.jpg",
  },
  {
    name: "Popoola Elizabeth",
    position: "",
    photo: "/IMAGES/STAFF/PHOTO-2026-11-25-12-44-43.jpg",
  },
  {
    name: "Oluwaferanmi Adeyemo",
    position: "",
    photo: "/IMAGES/STAFF/feranmi.jpg",
  },
];

function Staff() {
  return (
    <main>
      <section className="staff-hero-section">
        <div className="staff-hero-container">
          <p className="staff-hero-eyebrow">OUR STAFF</p>
          <h1 className="staff-hero-title">
            Meet the people who care
            <br className="staff-hero-desktop-break" /> for our children
          </h1>
          <p className="staff-hero-description">
            Dedicated teachers and staff working hand in hand with parents to help
            <br className="staff-hero-desktop-break" /> every child learn and grow.
          </p>
        </div>
      </section>

      <section className="staff-leadership-section">
        <div className="staff-leadership-container">
          <h2 className="staff-leadership-heading" data-aos="fade-up">
            Leadership
          </h2>

          <div className="staff-leadership-grid">
            <article
              className="staff-leader-card"
              data-aos="fade-up"
              data-aos-delay="0"
            >
              <div
                className="staff-leader-photo"
              >
                <img
                  src="/IMAGES/CO-FOUNDER/Warm%20Office%20Portrait%20with%20Awards.webp"
                  alt="Pastor Banwo Adeboye, Founder"
                  loading="lazy"
                />
              </div>
              <div className="staff-leader-info">
                <h3>Pastor Banwo Adeboye</h3>
                <p className="staff-leader-role">Founder</p>
              </div>
            </article>

            <article
              className="staff-leader-card"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div
                className="staff-leader-photo"
              >
                <img
                  src="/IMAGES/CO-FOUNDER/PHOTO-2026-11-18-12-34-22%202.jpg"
                  alt="Mrs. Racheal O. Adeboye, Proprietress"
                  loading="lazy"
                />
              </div>
              <div className="staff-leader-info">
                <h3>Mrs. Racheal O. Adeboye</h3>
                <p className="staff-leader-role">Proprietress</p>
                <p className="staff-leader-note">Known to the pupils as "Aunty Ray"</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="staff-team-section">
        <div className="staff-team-container">
          <h2 className="staff-team-heading" data-aos="fade-up">
            Management &amp; Teachers
          </h2>
          <p className="staff-team-description" data-aos="fade-up">
            Meet the people who guide, teach and support our students each day.
          </p>

          <div className="staff-team-grid">
            {staffMembers.map((member, index) => (
              <article
                className="staff-team-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                key={member.name}
              >
                <div
                  className="staff-team-photo"
                  role="img"
                  aria-label="Reabeam-G staff member"
                >
                  <img
                    src={member.photo}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.nextElementSibling.style.display = "block";
                    }}
                  />
                  <span>STAFF PHOTO</span>
                </div>
                <div className="staff-team-info">
                  <h3>{member.name}</h3>
                  {member.position && <p>{member.position}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <a
        href={schoolInfo.whatsappLink}
        className="staff-floating-whatsapp"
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

export default Staff;
