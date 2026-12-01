import { useEffect, useState } from "react";
import { schoolInfo } from "../data/schoolData";
import "./Gallery.css";

const galleryPhotos = [
  {
    id: "graduation-feature",
    label: "Graduation day",
    alt: "Reabeam-G pupils in graduation gowns during a school ceremony",
    src: "/IMAGES/EVENTS-AND-GALLERY/PHOTO-2026-11-18-14-01-02%202.jpg",
    category: "events",
    layout: "feature",
  },
  {
    id: "playground-one",
    label: "Playtime at school",
    alt: "Pupils playing together in the school playground",
    src: "/IMAGES/EVENTS-AND-GALLERY/playground.webp",
    category: "facilities",
    layout: "top-facility",
  },
  {
    id: "primary-pupils",
    label: "Learning and growing together",
    alt: "Primary pupils in their Reabeam-G uniforms",
    src: "/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-31.jpg",
    category: "students",
    layout: "top-students",
  },
  {
    id: "pupils-with-teacher",
    label: "Our pupils and teacher",
    alt: "Pupils and their teacher together at school",
    src: "/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-28%203.jpg",
    category: "students",
    layout: "second-classroom",
  },
  {
    id: "prize-giving",
    label: "Prize-giving celebration",
    alt: "A pupil receiving a certificate at a school event",
    src: "/IMAGES/EVENTS-AND-GALLERY/PHOTO-2026-11-18-14-01-03%203.jpg",
    category: "events",
    layout: "second-students",
  },
  {
    id: "play-area",
    label: "Fun in the play area",
    alt: "A young pupil playing in the school play area",
    src: "/IMAGES/EVENTS-AND-GALLERY/Toddler%E2%80%99s%20Colourful%20Playground%20Drive.webp",
    category: "facilities",
    layout: "third-facility",
  },
  {
    id: "school-building",
    label: "Reabeam-G School",
    alt: "Reabeam-G School building",
    src: "/IMAGES/HOMEPAGE/PHOTO-2026-11-18-13-59-41.jpg",
    category: "facilities",
    layout: "school-building-wide",
  },
  {
    id: "nursery-pupils",
    label: "Our youngest learners",
    alt: "Creche and nursery pupils in their school uniforms",
    src: "/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-36.jpg",
    category: "students",
    layout: "third-students",
  },
  {
    id: "school-entrance",
    label: "Together at the school entrance",
    alt: "Pupils and their teacher at a school building entrance",
    src: "/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-01-02.jpg",
    category: "students",
    layout: "fourth-facility",
  },
  {
    id: "graduation-celebration",
    label: "Celebrating graduation",
    alt: "Pupils celebrating their graduation",
    src: "/IMAGES/EVENTS-AND-GALLERY/PHOTO-2026-11-17-17-13-20%203.jpg",
    category: "events",
    layout: "fourth-students",
  },
  {
    id: "diversity-week",
    label: "Diversity Week",
    alt: "Pupils displaying their colourful socks for Diversity Week",
    src: "/IMAGES/EVENTS-AND-GALLERY/PHOTO-2026-11-18-14-32-29%202.jpg",
    category: "events",
    layout: "fourth-event",
  },
  {
    id: "pupils-in-sweaters",
    label: "Pupils in school sweaters",
    alt: "Pupils wearing Reabeam-G school sweaters",
    src: "/IMAGES/STUDENTS-AND-LEARNING/PHOTO-2026-11-18-14-32-28%204.jpg",
    category: "students",
    layout: "empty",
  },
];

const galleryFilters = [
  { label: "All", value: "all" },
  { label: "Students", value: "students" },
  { label: "Facilities", value: "facilities" },
  { label: "Events", value: "events" },
];

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const visiblePhotos =
    activeFilter === "all"
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === activeFilter);
  const selectedPhotoIndex = visiblePhotos.findIndex(
    (photo) => photo.id === selectedPhotoId,
  );
  const selectedPhoto = visiblePhotos[selectedPhotoIndex];

  useEffect(() => {
    if (!selectedPhoto) return undefined;

    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event) {
      if (event.key === "Escape") setSelectedPhotoId(null);
      if (event.key === "ArrowRight") {
        setSelectedPhotoId(
          visiblePhotos[(selectedPhotoIndex + 1) % visiblePhotos.length].id,
        );
      }
      if (event.key === "ArrowLeft") {
        const previousIndex =
          (selectedPhotoIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
        setSelectedPhotoId(visiblePhotos[previousIndex].id);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto, selectedPhotoIndex, visiblePhotos]);

  function moveLightboxPhoto(direction) {
    const nextIndex =
      (selectedPhotoIndex + direction + visiblePhotos.length) % visiblePhotos.length;
    setSelectedPhotoId(visiblePhotos[nextIndex].id);
  }

  return (
    <main>
      <section className="gallery-hero-section">
        <div className="gallery-hero-container">
          <p className="gallery-hero-eyebrow">GALLERY</p>
          <h1 className="gallery-hero-title">Life at Reabeam-G</h1>
          <p className="gallery-hero-description">
            A look at our pupils, our facilities and the moments that make our
            school family special.
          </p>
        </div>
      </section>

      <section className="gallery-photos-section" aria-label="School photo gallery">
        <div className="gallery-photos-container">
          <div
            className="gallery-filter-list"
            role="group"
            aria-label="Filter gallery photos"
            data-aos="fade-up"
          >
            {galleryFilters.map((filter) => (
              <button
                className={`gallery-filter-button${activeFilter === filter.value ? " is-active" : ""}`}
                key={filter.value}
                type="button"
                aria-pressed={activeFilter === filter.value}
                onClick={() => {
                  setActiveFilter(filter.value);
                  setSelectedPhotoId(null);
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div
            className={`gallery-photo-grid ${activeFilter === "all" ? "is-all-photos" : "is-filtered-photos"}`}
          >
            {visiblePhotos.map((photo, index) => (
              <button
                className={`gallery-photo-card gallery-photo-card--${photo.layout}`}
                key={photo.id}
                type="button"
                aria-label={`Open photo: ${photo.label}`}
                onClick={() => setSelectedPhotoId(photo.id)}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 100}
              >
                <img className="gallery-photo-image" src={photo.src} alt={photo.alt} loading="lazy" />
                <span className="gallery-photo-caption">{photo.label}</span>
              </button>
            ))}
          </div>

        </div>
      </section>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhoto.label} photo viewer`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedPhotoId(null);
          }}
        >
          <button
            className="gallery-lightbox-close"
            type="button"
            aria-label="Close photo viewer"
            onClick={() => setSelectedPhotoId(null)}
          >
            &times;
          </button>
          <button
            className="gallery-lightbox-arrow gallery-lightbox-previous"
            type="button"
            aria-label="Previous photo"
            onClick={() => moveLightboxPhoto(-1)}
          >
            &#8249;
          </button>
          <div className="gallery-lightbox-content">
            <img className="gallery-lightbox-image" src={selectedPhoto.src} alt={selectedPhoto.alt} />
            <p>{selectedPhoto.label}</p>
          </div>
          <button
            className="gallery-lightbox-arrow gallery-lightbox-next"
            type="button"
            aria-label="Next photo"
            onClick={() => moveLightboxPhoto(1)}
          >
            &#8250;
          </button>
        </div>
      )}

      <a
        href={schoolInfo.whatsappLink}
        className="gallery-floating-whatsapp"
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

export default Gallery;
