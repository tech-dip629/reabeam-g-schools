import { useEffect, useRef, useState } from "react";
import "./FounderCarousel.css";

const SLIDE_INTERVAL = 7000;

const founders = [
  {
    name: "Pastor Banwo Adeboye",
    title: "Founder",
    image: "/IMAGES/CO-FOUNDER/Warm%20Office%20Portrait%20with%20Awards.webp",
    alt: "Pastor Banwo Adeboye",
  },
  {
    name: 'Mrs. Racheal O. Adeboye ("Aunty Ray")',
    title: "Proprietress",
    image: "/IMAGES/CO-FOUNDER/PHOTO-2026-11-18-12-34-22%202.jpg",
    alt: "Mrs. Racheal O. Adeboye",
  },
];

function FounderCarousel({ variant }) {
  const carouselRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return undefined;

    if (!("IntersectionObserver" in window)) {
      const fallbackTimer = window.setTimeout(
        () => setHasEnteredViewport(true),
        0,
      );

      return () => window.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(carousel);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!hasEnteredViewport || prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % founders.length);
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [hasEnteredViewport]);

  const currentFounder = founders[activeSlide];

  return (
    <div
      ref={carouselRef}
      className={`founder-carousel founder-carousel--${variant}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Reabeam-G School founders"
    >
      <div className="founder-carousel-frame">
        {founders.map((founder, index) => (
          <img
            className={`founder-carousel-image${activeSlide === index ? " is-active" : ""}`}
            key={founder.name}
            src={founder.image}
            alt={founder.alt}
            aria-hidden={activeSlide !== index}
            loading={index === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      <div className="founder-carousel-caption" aria-live="polite">
        <strong>{currentFounder.name}</strong>
        <span>{currentFounder.title}</span>
      </div>
    </div>
  );
}

export default FounderCarousel;
