
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./roster-style/roster-modal.css";

const RosterModal = ({ roster, closeModal }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    const slides = roster?.slides || [];
    const downloads = (roster?.downloadUrl || []).filter(
        (file) => file?.url
    );

    const features = roster?.features || [];
    const requirements = roster?.requirements || [];
    const installation = roster?.installation || [];
    const importantNotes = roster?.importantNotes || [];
    const faqs = roster?.faqs || [];

    const contributors = [
        roster?.credits,
        roster?.creditsTwo
    ].filter(Boolean);

    useEffect(() => {
        setCurrentSlide(0);
        setFullscreenImage(null);
    }, [roster]);

    // Prevent background scrolling while modal is open
    useEffect(() => {
        if (!roster) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [roster]);

    // Keyboard controls
    useEffect(() => {
        if (!roster) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                if (fullscreenImage) {
                    setFullscreenImage(null);
                } else {
                    closeModal();
                }
            }

            if (
                !fullscreenImage &&
                slides.length > 1
            ) {
                if (event.key === "ArrowRight") {
                    setCurrentSlide((prev) =>
                        (prev + 1) % slides.length
                    );
                }

                if (event.key === "ArrowLeft") {
                    setCurrentSlide((prev) =>
                        (prev - 1 + slides.length) % slides.length
                    );
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [roster, fullscreenImage, slides.length, closeModal]);

    if (!roster) return null;

    const nextSlide = () => {
        if (slides.length <= 1) return;

        setCurrentSlide((prev) =>
            (prev + 1) % slides.length
        );
    };

    const previousSlide = () => {
        if (slides.length <= 1) return;

        setCurrentSlide((prev) =>
            (prev - 1 + slides.length) % slides.length
        );
    };

    return createPortal(
        <>
            <div className="roster-modal">

                <div
                    className="modal-backdrop"
                    onClick={closeModal}
                />

                <div
                    className="modal-container"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="roster-modal-title"
                >

                    {/* CLOSE BUTTON */}

                    <button
                        type="button"
                        className="close-btn"
                        onClick={closeModal}
                        aria-label="Close modal"
                    >
                        ✕
                    </button>

                    {/* IMAGE SLIDER */}

                    {slides.length > 0 && (
                        <>
                            <div className="slider-roster">

                                <button
                                    type="button"
                                    className="roster-image-clickable"
                                    onClick={() =>
                                        setFullscreenImage(
                                            slides[currentSlide]
                                        )
                                    }
                                    aria-label="View image fullscreen"
                                >
                                    <img
                                        className="modal-image-roster"
                                        src={slides[currentSlide]}
                                        alt={`${roster.title} preview ${currentSlide + 1}`}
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

                            {/* IMAGE INDICATORS */}

                            {slides.length > 1 && (
                                <div className="slide-indicators">
                                    {slides.map((_, index) => (
                                        <button
                                            type="button"
                                            key={index}
                                            className={
                                                currentSlide === index
                                                    ? "indicator active"
                                                    : "indicator"
                                            }
                                            onClick={() =>
                                                setCurrentSlide(index)
                                            }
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
                        </>
                    )}

                    {/* MAIN INFORMATION */}

                    <div className="modal-info">

                        <div className="roster-modal-heading">

                            <span className="roster-modal-category">
                                <i className="bx bx-basketball"></i>
                                {roster.category || "NBA 2K14 Roster"}
                            </span>

                            <h2
                                className="modal-title"
                                id="roster-modal-title"
                            >
                                {roster.title}
                            </h2>

                            <p className="roster-modal-description">
                                {roster.descriptionModal ||
                                    roster.description ||
                                    "No detailed description is currently available for this roster."}
                            </p>

                        </div>

                        <hr className="modal-divider-roster" />

                        {/* FEATURES */}

                        {features.length > 0 && (
                            <section className="roster-detail-section">

                                <h4>
                                    <i className="bx bx-list-check"></i>
                                    What's Included?
                                </h4>

                                <ul className="inclusion-list">
                                    {features.map((feature, index) => (
                                        <li key={index}>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                            </section>
                        )}

                        {/* COMPATIBILITY */}

                        {roster.compatibility && (
                            <section className="roster-detail-section">

                                <h4>
                                    <i className="bx bx-desktop"></i>
                                    Compatibility
                                </h4>

                                <div className="roster-compatibility">

                                    {roster.compatibility.game && (
                                        <div>
                                            <span>Game</span>
                                            <strong>
                                                {roster.compatibility.game}
                                            </strong>
                                        </div>
                                    )}

                                    {roster.compatibility.platform && (
                                        <div>
                                            <span>Platform</span>
                                            <strong>
                                                {roster.compatibility.platform}
                                            </strong>
                                        </div>
                                    )}

                                    {roster.compatibility.version && (
                                        <div>
                                            <span>Game Version</span>
                                            <strong>
                                                {roster.compatibility.version}
                                            </strong>
                                        </div>
                                    )}

                                </div>

                            </section>
                        )}

                        {/* REQUIREMENTS */}

                        {requirements.length > 0 && (
                            <section className="roster-detail-section">

                                <h4>
                                    <i className="bx bx-check-shield"></i>
                                    Requirements
                                </h4>

                                <ul className="req-list">
                                    {requirements.map((item, index) => (
                                        <li key={index}>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                            </section>
                        )}

                        {/* INSTALLATION */}

                        {installation.length > 0 && (
                            <section className="roster-detail-section">

                                <h4>
                                    <i className="bx bx-wrench"></i>
                                    Installation Guide
                                </h4>

                                <ol className="roster-installation-list">
                                    {installation.map((step, index) => (
                                        <li key={index}>
                                            <span className="installation-number">
                                                {index + 1}
                                            </span>

                                            <span>{step}</span>
                                        </li>
                                    ))}
                                </ol>

                            </section>
                        )}

                        {/* IMPORTANT NOTES */}

                        {importantNotes.length > 0 && (
                            <section className="roster-detail-section roster-notes">

                                <h4>
                                    <i className="bx bx-info-circle"></i>
                                    Important Notes
                                </h4>

                                <ul>
                                    {importantNotes.map((note, index) => (
                                        <li key={index}>
                                            {note}
                                        </li>
                                    ))}
                                </ul>

                            </section>
                        )}

                        {/* FAQ */}

                        {faqs.length > 0 && (
                            <section className="roster-detail-section">

                                <h4>
                                    <i className="bx bx-help-circle"></i>
                                    Frequently Asked Questions
                                </h4>

                                <div className="roster-faq-list">

                                    {faqs.map((faq, index) => (
                                        <details
                                            className="roster-faq-item"
                                            key={index}
                                        >
                                            <summary>
                                                {faq.question}
                                            </summary>

                                            <p>{faq.answer}</p>
                                        </details>
                                    ))}

                                </div>

                            </section>
                        )}

                        {/* CREDITS */}

                        {(roster.author || contributors.length > 0) && (
                            <section className="roster-detail-section">

                                <h4>
                                    <i className="bx bx-user-check"></i>
                                    Credits & Contributors
                                </h4>

                                <div className="roster-credits">

                                    {roster.author && (
                                        <div>
                                            <span>Uploaded / Maintained by</span>
                                            <strong>{roster.author}</strong>
                                        </div>
                                    )}

                                    {contributors.length > 0 && (
                                        <div>
                                            <span>Credits / Contributors</span>
                                            <strong>
                                                {contributors.join(", ")}
                                            </strong>
                                        </div>
                                    )}

                                </div>

                            </section>
                        )}

                        {/* FILE INFORMATION */}

                        <section className="roster-detail-section">

                            <h4>
                                <i className="bx bx-file"></i>
                                File Information
                            </h4>

                            <div className="additional-info">

                                {roster.version && (
                                    <>
                                        <p>Version</p>
                                        <span>{roster.version}</span>
                                    </>
                                )}

                                {roster.date && (
                                    <>
                                        <p>Release Date</p>
                                        <span>{roster.date}</span>
                                    </>
                                )}

                                {roster.category && (
                                    <>
                                        <p>Category</p>
                                        <span>{roster.category}</span>
                                    </>
                                )}

                                {roster.fileFormat && (
                                    <>
                                        <p>File Format</p>
                                        <span>{roster.fileFormat}</span>
                                    </>
                                )}

                            </div>

                        </section>

                        {/* DOWNLOADS */}

                        <section className="roster-detail-section roster-download-section">

                            <h4>
                                <i className="bx bx-download"></i>
                                Download Files
                            </h4>

                            {downloads.length > 0 ? (
                                <div className="roster-download-list">

                                    {downloads.map((file, index) => (
                                        <a
                                            key={index}
                                            href={file.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="roster-download-btn-modal"
                                        >
                                            <i className="bx bx-cloud-download"></i>

                                            {file.name ||
                                                `Download File ${index + 1}`}

                                            <i className="bx bx-link-external"></i>
                                        </a>
                                    ))}

                                </div>
                            ) : (
                                <p className="roster-no-download">
                                    No download files are currently available.
                                </p>
                            )}

                            <p className="roster-download-disclaimer">
                                Check the installation instructions and
                                compatibility details before installing.
                                Back up your existing game files first.
                            </p>

                        </section>

                    </div>

                </div>

            </div>

            {/* FULLSCREEN IMAGE */}

            {fullscreenImage && (
                <div
                    className="fullscreen-roster"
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
                        alt={`${roster.title} fullscreen preview`}
                        className="fullscreen-roster-image"
                        onClick={(event) => event.stopPropagation()}
                    />

                </div>
            )}

        </>,
        document.body
    );
};

export default RosterModal;
