import "./About.css";
import FounderCarousel from "../components/FounderCarousel";
import { schoolInfo } from "../data/schoolData";

function About() {
  return (
    <main>
      <section className="about-hero-section">
        <div className="about-hero-container">
          <p className="about-hero-eyebrow">ABOUT US</p>
          <h1 className="about-hero-title">
            <span className="about-hero-title-line">A school built on love</span>{" "}
            <span className="about-hero-title-line">and a passion for excellence</span>
          </h1>
        </div>
      </section>

      <section className="about-story-section">
        <div className="about-story-container">
          <div className="about-story-copy" data-aos="fade-right">
            <p className="about-story-eyebrow">OUR STORY</p>
            <h2 className="about-story-title">
              From Herald International School
              <br className="about-story-title-break" /> to Reabeam-G
            </h2>

            <p>
              Reabeam-G Schools was founded in 2016 as Herald International
              School and registered with the Oyo State Ministry of Education,
              Science and Technology.
            </p>

            <p>
              The school was the vision of Pastor Banwo Adeboye, born out of a
              desire to meet the educational needs of children in the
              fast-growing community of Awotan-Apete and its environs. That
              vision has been brought to life by the Proprietress, Mrs. Racheal
              O. Adeboye, fondly known to the pupils as "Aunty Ray."
            </p>

            <p>
              In 2020, the school expanded to include a secondary school in a
              new facility near the primary school. During registration with
              the Corporate Affairs Commission, the name "Herald" was
              unavailable because it had been trademarked by another school.
              The school was therefore renamed Reabeam-G Schools, a name formed
              from the initials of the founders' children.
            </p>

            <p className="about-story-highlight">
              The name reflects the heart of the school: every student is cared
              for as one of our own children.
            </p>
          </div>

          <div className="about-story-visual" data-aos="fade-left">
            <div className="about-story-photo-placeholder">
              <img
                src="/IMAGES/HOMEPAGE/PHOTO-2026-11-18-13-59-41.jpg"
                alt="Reabeam-G School building"
                loading="lazy"
              />
            </div>

            <div className="about-story-milestones">
              <article className="about-story-milestone about-story-milestone-blue">
                <h3>2016</h3>
                <p>Founded as Herald Int'l School</p>
              </article>
              <article className="about-story-milestone about-story-milestone-red">
                <h3>2020</h3>
                <p>Secondary school opened</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values-section">
        <div className="about-values-container">
          <article className="about-values-card about-vision-card" data-aos="fade-up">
            <p className="about-values-eyebrow">OUR VISION</p>
            <h2>
              <span>Raising Great Minds, Building Future</span>
              <br className="about-desktop-title-break" />{" "}
              <span>Leaders</span>
            </h2>
            <p className="about-vision-description">
              To be a leading centre of academic excellence and holistic
              development, nurturing a generation of intelligent, disciplined,
              creative and morally upright individuals who are equipped with
              the knowledge, skills, values and confidence to become responsible
              leaders, innovative thinkers and positive contributors to society.
            </p>
          </article>

          <article className="about-values-card about-mission-card" data-aos="fade-up" data-aos-delay="100">
            <p className="about-values-eyebrow">OUR MISSION</p>
            <h2>
              <span>Inspiring Excellence, Nurturing Character,</span>
              <br className="about-desktop-title-break" />{" "}
              <span>Empowering Every Child</span>
            </h2>
            <ul className="about-mission-points">
              <li>Inspiring Excellence</li>
              <li>Nurturing Character</li>
              <li>Empowering Every Child</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="about-founder-section">
        <div className="about-founder-container">
          <div className="about-founder-visual" data-aos="fade-right">
            <FounderCarousel variant="about" />
          </div>

          <div className="about-founder-content" data-aos="fade-left">
            <p className="about-founder-eyebrow">WELCOME FROM OUR FOUNDER</p>
            <h2>
              You are welcome to <span className="about-founder-school-name">Reabeam-G</span>
              <br className="about-founder-title-break" />{" "}Schools
            </h2>

            <p>
              What began in 2016 as a vision to meet the educational needs of
              children in Awotan-Apete has, by God's grace, grown into a school
              running from Crèche to Senior Secondary. From the very beginning,
              our dream has been simple: to raise children we love, the way we
              would raise our own.
            </p>

            <p>
              At Reabeam-G, we believe every child is unique and full of
              potential. Our motto, <em>Passion for Excellence</em>, drives
              everything we do. We do not only teach our pupils to pass
              examinations; we nurture their character, discipline, creativity
              and confidence, so they can grow into responsible leaders and
              positive contributors to society.
            </p>

            <p>
              Our dedicated teachers and staff work hand in hand with parents to
              give every child a safe, caring and stimulating environment to
              learn and grow.
            </p>

            <p>
              We invite you to visit us, see our facilities and meet our team.
              We look forward to partnering with you in raising great minds and
              building future leaders.
            </p>

            <div className="about-founder-signature">
              <strong>Pastor Banwo Adeboye</strong>
              <span>Founder, Reabeam-G Schools</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-levels-section">
        <div className="about-levels-container">
          <div data-aos="fade-up">
            <p className="about-levels-eyebrow">LEVELS OFFERED</p>
            <h2>Crèche to Senior Secondary</h2>
          </div>

          <div className="about-levels-grid">
            <article className="about-level-card" data-aos="fade-up" data-aos-delay="0">
              <h3>Crèche</h3>
            </article>
            <article className="about-level-card" data-aos="fade-up" data-aos-delay="100">
              <h3>Nursery</h3>
            </article>
            <article className="about-level-card" data-aos="fade-up" data-aos-delay="200">
              <h3>Primary</h3>
            </article>
            <article className="about-level-card" data-aos="fade-up" data-aos-delay="300">
              <h3>Junior Secondary</h3>
              <p>JSS 1 – 3</p>
            </article>
            <article className="about-level-card" data-aos="fade-up" data-aos-delay="400">
              <h3>Senior Secondary</h3>
              <p>SSS 1 – 3</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-facilities-section">
        <div className="about-facilities-container">
          <div data-aos="fade-up">
            <p className="about-facilities-eyebrow">OUR FACILITIES</p>
            <h2>
              <span className="about-facilities-title-line">
                A safe, caring place
              </span>{" "}
              <span>to learn</span>
            </h2>
            <p className="about-facilities-description">
              Explore the spaces where our pupils learn, play and grow.
            </p>
          </div>

          <div className="about-facilities-grid">
            <article className="about-facility-card" data-aos="fade-up" data-aos-delay="0">
              <div className="about-facility-photo">
                <img src="/IMAGES/HOMEPAGE/PHOTO-2026-11-18-13-59-41.jpg" alt="Reabeam-G School building" loading="lazy" />
              </div>
              <h3>School building</h3>
            </article>
            <article className="about-facility-card" data-aos="fade-up" data-aos-delay="100">
              <div className="about-facility-photo">
                <img src="/IMAGES/EVENTS-AND-GALLERY/playground.webp" alt="Pupils playing in the school playground" loading="lazy" />
              </div>
              <h3>Playground</h3>
            </article>
            <article className="about-facility-card" data-aos="fade-up" data-aos-delay="200">
              <div className="about-facility-photo">
                <img src="/IMAGES/EVENTS-AND-GALLERY/Toddler%E2%80%99s%20Colourful%20Playground%20Drive.webp" alt="A young pupil playing in the school play area" loading="lazy" />
              </div>
              <h3>Play area</h3>
            </article>
            <article className="about-facility-card" data-aos="fade-up" data-aos-delay="300">
              <div className="about-facility-photo">
                <img src="/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-28%203.jpg" alt="Pupils and their teacher at the school entrance" loading="lazy" />
              </div>
              <h3>School environment</h3>
            </article>
          </div>
        </div>
      </section>

      <a
        href={schoolInfo.whatsappLink}
        className="about-floating-whatsapp"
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

export default About;
