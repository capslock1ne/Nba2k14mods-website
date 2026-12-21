
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../Court-file/court-modal.css";

const Courtmodal = ({ court, closeModal }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    const slides = court?.slides || [];
    const downloadFiles = Array.isArray(court?.downloadUrl)
        ? court.downloadUrl
        : [];

    const features = court?.features ||
        (court?.inclusion ? [court.inclusion] : []);

    useEffect(() => {
        setCurrentSlide(0);
        setFullscreenImage(null);
    }, [court]);

    // Prevent background scrolling
    useEffect(() => {
        if (!court) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [court]);

    // Keyboard controls
    useEffect(() => {
        if (!court) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                if (fullscreenImage) {
                    setFullscreenImage(null);
                } else {
                    closeModal();
                }
            }

            if (!fullscreenImage && slides.length > 1) {
                if (event.key === "ArrowRight") {
                    setCurrentSlide((prev) => (prev + 1) % slides.length);
                }

                if (event.key === "ArrowLeft") {
                    setCurrentSlide(
                        (prev) => (prev - 1 + slides.length) % slides.length
                    );
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [fullscreenImage, closeModal, court, slides.length]);

    if (!court) return null;

    const nextSlide = () => {
        if (slides.length > 1) {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }
    };

    const previousSlide = () => {
        if (slides.length > 1) {
            setCurrentSlide(
                (prev) => (prev - 1 + slides.length) % slides.length
            );
        }
    };

    const hasCredits = court.author || court.credits || court.creditsTwo;

    return createPortal(
        <div className="court-modal">

            {/* BACKDROP */}
            <div
                className="modal-backdrop"
                onClick={closeModal}
                aria-hidden="true"
            />

            {/* MAIN MODAL */}
            <div
                className="modal-container-court"
                role="dialog"
                aria-modal="true"
                aria-labelledby="court-modal-title"
            >
                <button
                    type="button"
                    className="close-btn"
                    onClick={closeModal}
                    aria-label="Close modal"
                >
                    ✕
                </button>

                {/* IMAGE GALLERY */}
                {slides.length > 0 ? (
                    <div className="court-gallery">
                        <div className="slider">
                            <button
                                type="button"
                                className="court-image-clickable"
                                onClick={() =>
                                    setFullscreenImage(slides[currentSlide])
                                }
                                aria-label="View image fullscreen"
                            >
                                <img
                                    className="modal-image-court"
                                    src={slides[currentSlide]}
                                    alt={`${court.title} preview ${currentSlide + 1}`}
                                />
                            </button>

                            {slides.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        className="slide-btn prev"
                                        onClick={previousSlide}
                                        aria-label="Previous image"
                                    >
                                        ❮
                                    </button>

                                    <button
                                        type="button"
                                        className="slide-btn next"
                                        onClick={nextSlide}
                                        aria-label="Next image"
                                    >
                                        ❯
                                    </button>
                                </>
                            )}
                        </div>

                        {slides.length > 1 && (
                            <div className="slide-indicators-court">
                                {slides.map((_, index) => (
                                    <button
                                        type="button"
                                        key={index}
                                        className={
                                            currentSlide === index
                                                ? "indicator active"
                                                : "indicator"
                                        }
                                        onClick={() => setCurrentSlide(index)}
                                        aria-label={`Go to image ${index + 1}`}
                                        aria-current={
                                            currentSlide === index
                                                ? "true"
                                                : undefined
                                        }
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="court-no-image">
                        No preview images available for this court.
                    </div>
                )}

                {/* COURT INFORMATION */}
                <div className="court-modal-info">

                    <h2
                        className="court-modal-title"
                        id="court-modal-title"
                    >
                        {court.title}
                    </h2>

                    <hr className="court-modal-divider" />

                    {/* DESCRIPTION */}
                    {(court.descriptionModal || court.description) && (
                        <section className="court-info-section">
                            <h4>Description</h4>
                            <p className="court-modal-description">
                                {court.descriptionModal || court.description}
                            </p>
                        </section>
                    )}

                    {/* FEATURES */}
                    {features.length > 0 && (
                        <section className="court-info-section">
                            <h4>What's Included?</h4>

                            <ul className="court-content-list">
                                {features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* COMPATIBILITY */}
                    {court.compatibility && (
                        <section className="court-info-section">
                            <h4>Compatibility</h4>

                            <div className="court-detail-grid">
                                {Object.entries(court.compatibility)
                                    .filter(([, value]) =>
                                        value &&
                                        value !== "Not yet specified"
                                    )
                                    .map(([key, value]) => (
                                        <React.Fragment key={key}>
                                            <span className="court-detail-label">
                                                {key.charAt(0).toUpperCase() +
                                                    key.slice(1)}
                                            </span>
                                            <span className="court-detail-value">
                                                {value}
                                            </span>
                                        </React.Fragment>
                                    ))}
                            </div>
                        </section>
                    )}

                    {/* REQUIREMENTS */}
                    {court.requirements?.length > 0 && (
                        <section className="court-info-section">
                            <h4>Requirements</h4>

                            <ul className="court-content-list">
                                {court.requirements.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* INSTALLATION */}
                    {court.installation?.length > 0 && (
                        <section className="court-info-section">
                            <h4>Installation Guide</h4>

                            <ol className="court-content-list court-steps">
                                {court.installation.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>
                        </section>
                    )}

                    {/* IMPORTANT NOTES */}
                    {court.importantNotes?.length > 0 && (
                        <section className="court-info-section court-notes">
                            <h4>Important Notes</h4>

                            <ul className="court-content-list">
                                {court.importantNotes.map((note, index) => (
                                    <li key={index}>{note}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* FAQ */}
                    {court.faqs?.length > 0 && (
                        <section className="court-info-section">
                            <h4>Frequently Asked Questions</h4>

                            <div className="court-faq-list">
                                {court.faqs.map((faq, index) => (
                                    <details
                                        className="court-faq-item"
                                        key={index}
                                    >
                                        <summary>{faq.question}</summary>
                                        <p>{faq.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* CREDITS */}
                    {hasCredits && (
                        <section className="court-info-section">
                            <h4>Credits</h4>

                            <div className="court-credits-list">
                                {court.author && (
                                    <p>
                                        <strong>Uploader:</strong> {court.author}
                                    </p>
                                )}

                                {court.credits && (
                                    <p>
                                        <strong>Creator:</strong> {court.credits}
                                    </p>
                                )}

                                {court.creditsTwo && (
                                    <p>
                                        <strong>Additional Credits:</strong>{" "}
                                        {court.creditsTwo}
                                    </p>
                                )}
                            </div>
                        </section>
                    )}

                    {/* DOWNLOADS */}
                    <section className="court-download-section">
                        <h4>Download Court Mod</h4>

                        {downloadFiles.length > 0 ? (
                            <div className="court-download-list">
                                {downloadFiles.map((file, index) => (
                                    <a
                                        key={index}
                                        className="court-download-btn-modal"
                                        href={file.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {file.name || `Download File ${index + 1}`}
                                    </a>
                                ))}
                            </div>
                        ) : (
                            <p className="court-no-download">
                                No download link is currently available.
                            </p>
                        )}
                    </section>

                    {/* MOD METADATA */}
                    <hr className="court-modal-divider" />

                    <section className="court-metadata">
                        {[
                            ["Version", court.version],
                            ["Category", court.category],
                            ["File Format", court.fileFormat],
                            ["Release Date", court.date],
                        ]
                            .filter(([, value]) => value)
                            .map(([label, value]) => (
                                <React.Fragment key={label}>
                                    <span className="court-detail-label">
                                        {label}
                                    </span>
                                    <span className="court-detail-value">
                                        {value}
                                    </span>
                                </React.Fragment>
                            ))}
                    </section>

                </div>
            </div>

            {/* FULLSCREEN IMAGE */}
            {fullscreenImage && (
                createPortal(
                    <div
                        className="fullscreen-court"
                        onClick={() => setFullscreenImage(null)}
                    >
                        <button
                            type="button"
                            className="fullscreen-close"
                            onClick={() => setFullscreenImage(null)}
                            aria-label="Close fullscreen image"
                        >
                            ✕
                        </button>

                        <img
                            src={fullscreenImage}
                            alt={`${court.title} fullscreen preview`}
                            className="fullscreen-court-image"
                            onClick={(event) => event.stopPropagation()}
                        />
                    </div>,
                    document.body
                )
            )}
        </div>,
        document.body
    );
};

export default Courtmodal;
