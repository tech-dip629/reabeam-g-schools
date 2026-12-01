import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { schoolInfo } from "../data/schoolData";
import schoolLogo from "../assets/school-logo.jpeg";
import FounderCarousel from "../components/FounderCarousel";
import "./Home.css";

const admissionFeatures = [
    "Quality Academic Excellence",
    "Character and Moral Building",
    "ICT and Modern Learning",
    "Sports and Talent Development",
];

function HeroImageCarousel() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [hasFocus, setHasFocus] = useState(false);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (isHovered || hasFocus || prefersReducedMotion) return undefined;

        const intervalId = window.setInterval(() => {
            setActiveSlide((currentSlide) => (currentSlide + 1) % 2);
        }, 7000);

        return () => window.clearInterval(intervalId);
    }, [isHovered, hasFocus]);

    function showPreviousSlide() {
        setActiveSlide((currentSlide) => (currentSlide + 1) % 2);
    }

    function showNextSlide() {
        setActiveSlide((currentSlide) => (currentSlide + 1) % 2);
    }

    return (
        <div
            className="hero-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Reabeam-G School photos and admission information"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setHasFocus(true)}
            onBlurCapture={(event) => {
                setHasFocus(event.currentTarget.contains(event.relatedTarget));
            }}
        >
            <div className="hero-carousel-viewport">
                <div
                    className={`hero-carousel-slide hero-carousel-building${activeSlide === 0 ? " is-active" : ""}`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label="1 of 2: Reabeam-G School building"
                    aria-hidden={activeSlide !== 0}
                >
                    <img
                        src="/IMAGES/HOMEPAGE/PHOTO-2026-11-18-13-59-41.jpg"
                        alt="Reabeam-G School building"
                        fetchPriority="high"
                    />
                </div>

                <div
                    className={`hero-carousel-slide hero-carousel-admission${activeSlide === 1 ? " is-active" : ""}`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label="2 of 2: Reabeam-G School admissions"
                    aria-hidden={activeSlide !== 1}
                >
                    <div className="admission-campaign-card">
                        <div className="admission-campaign-masthead">
                            <img src={schoolLogo} alt="" />
                            <div>
                                <p className="admission-campaign-school-name">REABEAM-G SCHOOL</p>
                                <p className="admission-campaign-motto">Passion for Excellence</p>
                            </div>
                        </div>

                        <div className="admission-campaign-main">
                            <div className="admission-campaign-copy">
                                <p className="admission-campaign-kicker">ENROLMENT FOR EVERY STAGE</p>
                                <h2 className="admission-campaign-title">
                                    ADMISSION <span>OPEN</span>
                                </h2>
                                <p className="admission-campaign-levels">
                                    Creche <span>/</span> Nursery <span>/</span> Primary <span>/</span> College
                                </p>
                            </div>
                            <img
                                className="admission-campaign-students"
                                src="/IMAGES/HOMEPAGE/admission-uniform-photo.png"
                                alt="Pupils wearing Reabeam-G's light-blue and plaid school uniform"
                                loading="lazy"
                            />
                        </div>

                        <ul className="admission-campaign-features">
                            {admissionFeatures.map((feature) => (
                                <li key={feature}>{feature}</li>
                            ))}
                        </ul>

                        <div className="admission-campaign-footer">
                            <p className="admission-campaign-location">Apete, Awotan GRA, Ibadan</p>
                            <p className="admission-campaign-social">@reabeamgschool</p>
                            <p className="admission-campaign-contacts">
                                0803 386 1216 <span>/</span> 0706 227 4160 <span>/</span> 0703 023 0322
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            <button
                className="hero-carousel-arrow hero-carousel-previous"
                type="button"
                aria-label="Show previous slide"
                onClick={showPreviousSlide}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                </svg>
            </button>
            <button
                className="hero-carousel-arrow hero-carousel-next"
                type="button"
                aria-label="Show next slide"
                onClick={showNextSlide}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                </svg>
            </button>

            <div className="hero-carousel-pagination" aria-label="Choose a slide">
                {[0, 1].map((slideIndex) => (
                    <button
                        className={`hero-carousel-dot${activeSlide === slideIndex ? " is-active" : ""}`}
                        key={slideIndex}
                        type="button"
                        aria-label={`Show slide ${slideIndex + 1}`}
                        aria-current={activeSlide === slideIndex ? "true" : undefined}
                        onClick={() => setActiveSlide(slideIndex)}
                    />
                ))}
            </div>
        </div>
    );
}

function Home() {
    return (
        <main>
            <section className="hero-section">
                <div className="hero">
                    <div className="hero-content">
                        <p className="hero-eyebrow">
                            CRÈCHE · NURSERY · PRIMARY · SECONDARY
                        </p>

                        <h1>
                            Raising Great
                            <br />
                            Minds, Building
                            <br />
                            <span className="hero-heading-accent">Future Leaders</span>
                        </h1>

                        <p className="hero-description">
                            Since 2016, Reabeam-G Schools has provided quality
                            education to children in Awotan-Apete, Ibadan, from
                            Crèche through Senior Secondary. Every child here is
                            cared for as one of our own.
                        </p>

                        <div className="hero-buttons">
                            <a
                                href={schoolInfo.whatsappLink}
                                className="hero-button hero-button-primary"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <svg
                                    className="whatsapp-icon"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.98L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.78 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.18-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
                                    />
                                </svg>
                                Enquire on WhatsApp
                            </a>
                            <Link
                                to="/about"
                                className="hero-button hero-button-secondary"
                            >
                                About our school
                            </Link>
                        </div>
                    </div>

                    <div className="hero-image-area">
                        <HeroImageCarousel />

                        <div className="hero-image-caption">
                            <strong>Since 2016</strong>
                            <span>Serving Awotan-Apete, Ibadan</span>
                        </div>

                        <a
                            href={schoolInfo.whatsappLink}
                            className="floating-whatsapp"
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
                    </div>

                </div>
            </section>

            {/* SCHOOL FACTS SECTION */}
            <section className="school-facts">
                <div className="fact-item" data-aos="fade-up">
                    <h2>2016</h2>
                    <p>Year founded</p>
                </div>

                <div className="fact-item" data-aos="fade-up" data-aos-delay="100">
                    <h2>Crèche – SSS 3</h2>
                    <p>Five levels of learning</p>
                </div>

                <div className="fact-item" data-aos="fade-up" data-aos-delay="200">
                    <h2>Registered</h2>
                    <p>Oyo State Ministry of Education</p>
                </div>

                <div className="fact-item" data-aos="fade-up" data-aos-delay="300">
                    <h2>Apete, Ibadan</h2>
                    <p>Awotan GRA</p>
                </div>
            </section>
            <div className="facts-divider"></div>
            {/* FOUNDER INTRODUCTION SECTION */}
            <section className="founder-section">
                <div className="founder-container">

                    {/* FOUNDERS' PHOTO CAROUSEL */}
                    <div className="founder-photo" data-aos="fade-right">
                        <FounderCarousel variant="home" />
                    </div>

                    {/* FOUNDER WELCOME MESSAGE */}
                    <div className="founder-content" data-aos="fade-left">

                        <p className="founder-eyebrow">
                            WELCOME FROM OUR FOUNDER
                        </p>

                        <h2>You are welcome to Reabeam-G Schools</h2>

                        <p className="founder-message">
                            What began in 2016 as a vision to meet the educational
                            needs of children in Awotan-Apete has, by God's grace,
                            grown into a school running from Crèche to Senior
                            Secondary. From the very beginning, our dream has been
                            simple: to raise children we love, the way we would
                            raise our own.
                        </p>

                        <div className="founder-signature">
                            <strong>Pastor Banwo Adeboye</strong>
                            <span>Founder, Reabeam-G Schools</span>
                        </div>

                        <Link to="/about" className="founder-button">
                            Read the full message
                            <svg
                                className="founder-arrow"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </Link>

                    </div>
                </div>

            </section>

            {/* SCHOOL LEVELS SECTION */}
            <section className="school-levels-section">
                <div className="school-levels-container">

                    <div className="school-levels-heading" data-aos="fade-up">
                        <p className="school-levels-eyebrow">
                            OUR LEVELS
                        </p>

                        <h2>
                            From Crèche to Senior Secondary
                        </h2>

                        <p className="school-levels-description">
                            One school family, caring for your child at
                            every stage of their education.
                        </p>
                    </div>

                    <div className="school-levels-grid">

                        <div className="level-card" data-aos="fade-up" data-aos-delay="0">
                            <span className="level-number">01</span>
                            <h3>Crèche</h3>
                        </div>

                        <div className="level-card" data-aos="fade-up" data-aos-delay="100">
                            <span className="level-number">02</span>
                            <h3>Nursery</h3>
                        </div>

                        <div className="level-card" data-aos="fade-up" data-aos-delay="200">
                            <span className="level-number">03</span>
                            <h3>Primary</h3>
                        </div>

                        <div className="level-card" data-aos="fade-up" data-aos-delay="300">
                            <span className="level-number">04</span>
                            <h3>Junior Secondary</h3>
                            <p>JSS 1–3</p>
                        </div>

                        <div className="level-card" data-aos="fade-up" data-aos-delay="400">
                            <span className="level-number">05</span>
                            <h3>Senior Secondary</h3>
                            <p>SSS 1–3</p>
                        </div>

                    </div>
                </div>
            </section>
            {/* OUR MISSION SECTION */}
            <section className="mission-section">
                <div className="mission-container" data-aos="fade-up">
                    <h2>OUR MISSION</h2>

                    <p className="mission-statements">
                        <span>Inspiring Excellence</span>
                        <span>·</span>
                        <span>Nurturing Character</span>
                        <span>·</span>
                        <span>Empowering Every Child</span>
                        
                    </p>
                </div>
            </section>

{/* GALLERY PREVIEW SECTION */}
<section className="gallery-preview-section">
    <div className="gallery-preview-container">

        <div className="gallery-preview-header">
            <div className="gallery-preview-heading" data-aos="fade-up">
                <p>LIFE AT REABEAM-G</p>
                <h2>Our school in pictures</h2>
            </div>

            <Link to="/gallery" className="gallery-preview-button">
                View full gallery
            </Link>
        </div>

        <div className="gallery-preview-grid">
            <div className="gallery-photo-placeholder" data-aos="fade-up" data-aos-delay="0">
                <img
                    src="/IMAGES/HOMEPAGE/PHOTO-2026-11-18-13-59-41.jpg"
                    alt="Reabeam-G School building"
                    loading="lazy"
                />
            </div>

            <div className="gallery-photo-placeholder" data-aos="fade-up" data-aos-delay="100">
                <img
                    src="/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-28%203.jpg"
                    alt="Reabeam-G pupils and their teacher together at the school entrance"
                    loading="lazy"
                />
            </div>

            <div className="gallery-photo-placeholder" data-aos="fade-up" data-aos-delay="200">
                <img
                    src="/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-31.jpg"
                    alt="Primary pupils in Reabeam-G uniforms"
                    loading="lazy"
                />
            </div>

            <div className="gallery-photo-placeholder" data-aos="fade-up" data-aos-delay="300">
                <img
                    src="/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-36.jpg"
                    alt="Creche and nursery pupils in their school uniforms"
                    loading="lazy"
                />
            </div>

            <div className="gallery-photo-placeholder" data-aos="fade-up" data-aos-delay="400">
                <img
                    src="/IMAGES/EVENTS-AND-GALLERY/Toddler%E2%80%99s%20Colourful%20Playground%20Drive.webp"
                    alt="A young pupil playing in the school play area"
                    loading="lazy"
                />
            </div>

            <div className="gallery-photo-placeholder" data-aos="fade-up" data-aos-delay="500">
                <img
                    src="/IMAGES/EVENTS-AND-GALLERY/playground.webp"
                    alt="Pupils playing together in the school playground"
                    loading="lazy"
                />
            </div>
        </div>

    </div>
</section>

{/* HOMEPAGE CONTACT CALL-TO-ACTION */}
<section className="home-cta-section">
    <div className="home-cta-container">
        <div className="home-cta-content" data-aos="fade-right">
            <h2>Want to know more about Reabeam-G?</h2>
            <p>
                Send us a message on WhatsApp or give us a call. We'd love to
                hear from you and welcome you for a visit.
            </p>
        </div>

        <div className="home-cta-actions" data-aos="fade-left">
            <a
                href={schoolInfo.whatsappLink}
                className="home-cta-button home-cta-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
            >
                Chat on WhatsApp
            </a>
            <a
                href={`tel:${schoolInfo.phone.replace(/\D/g, "")}`}
                className="home-cta-button home-cta-call"
            >
                Call {schoolInfo.phone}
            </a>
        </div>
    </div>
</section>

        </main>


    );
}

export default Home;
