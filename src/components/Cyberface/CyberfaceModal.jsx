
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../Cyberface/style/cyberfacemodal.css";

const CyberfaceModal = ({ cyberface, closeModal }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    const slides = cyberface?.slides || [];
    const downloads = cyberface?.downloadUrl || [];

    useEffect(() => {
        setCurrentSlide(0);
        setFullscreenImage(null);
    }, [cyberface]);

    // Prevent background scrolling while modal is open
    useEffect(() => {
        if (!cyberface) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [cyberface]);

    // Keyboard controls
    useEffect(() => {
        if (!cyberface) return;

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
                    setCurrentSlide((prev) =>
                        prev === slides.length - 1 ? 0 : prev + 1
                    );
                }

                if (event.key === "ArrowLeft") {
                    setCurrentSlide((prev) =>
                        prev === 0 ? slides.length - 1 : prev - 1
                    );
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [cyberface, fullscreenImage, slides.length, closeModal]);

    if (!cyberface) return null;

    const nextSlide = () => {
        if (slides.length <= 1) return;

        setCurrentSlide((prev) =>
            prev === slides.length - 1 ? 0 : prev + 1
        );
    };

    const previousSlide = () => {
        if (slides.length <= 1) return;

        setCurrentSlide((prev) =>
            prev === 0 ? slides.length - 1 : prev - 1
        );
    };

    return createPortal(
        <>
            <div className="cyberface-modal">
                <div
                    className="modal-backdrop"
                    onClick={closeModal}
                />

                <div
                    className="cyberface-modal-container"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="cyberface-modal-title"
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

                    {/* IMAGE GALLERY */}

                    <div className="cyberface-gallery">
                        {slides.length > 0 ? (
                            <>
                                <div className="slider-cyberface">
                                    <button
                                        type="button"
                                        className="cyberface-image-clickable"
                                        onClick={() =>
                                            setFullscreenImage(
                                                slides[currentSlide]
                                            )
                                        }
                                        aria-label="View image fullscreen"
                                    >
                                        <img
                                            className="modal-image-cyberface"
                                            src={slides[currentSlide]}
                                            alt={`${cyberface.title} image ${currentSlide + 1}`}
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
                        ) : (
                            <div className="cyberface-no-image">
                                No preview images available
                            </div>
                        )}
                    </div>

                    {/* MODAL INFORMATION */}

                    <div className="cyberface-modal-info">
                        <span className="cyberface-modal-category">
                            <i className="bi bi-person-bounding-box" />
                            {cyberface.category || "Cyberface"}
                        </span>

                        <h2
                            className="cyberface-modal-title"
                            id="cyberface-modal-title"
                        >
                            {cyberface.title}
                        </h2>

                        <p className="cyberface-modal-description">
                            {cyberface.descriptionModal ||
                                cyberface.description}
                        </p>

                        <hr className="cyberface-modal-divider" />

                        {/* WHAT'S INCLUDED */}

                        {cyberface.inclusion?.length > 0 && (
                            <section className="cyberface-detail-section">
                                <h4>
                                    <i className="bi bi-box-seam" />
                                    What's Included?
                                </h4>

                                <ul className="cyberface-content-list">
                                    {cyberface.inclusion.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* REQUIREMENTS */}

                        <section className="cyberface-detail-section">
                            <h4>
                                <i className="bi bi-pc-display" />
                                Requirements
                            </h4>

                            <ul className="cyberface-content-list">
                                <li>NBA 2K14 PC installation.</li>
                                <li>Backup of original game files before installing.</li>
                            </ul>
                        </section>

                        {/* INSTALLATION GUIDE */}

                        <section className="cyberface-detail-section">
                                        {/* INSTALLATION */}
                                {cyberface.installation?.length > 0 && (
                                    <section className="court-info-section">
                                        <h4>Installation Guide</h4>

                                        <ol className="court-content-list court-steps">
                                            {cyberface.installation.map((step, index) => (
                                                <li key={index}>{step}</li>
                                            ))}
                                        </ol>
                                    </section>
                                )}

                        </section>


                        {/* FREQUENTLY ASKED QUESTIONS */}

                    <section className="cyberface-detail-section cyberface-faq-section">
                        <h4>
                            <i className="bi bi-question-circle" />
                            Frequently Asked Questions
                        </h4>

                        <div className="cyberface-faq-list">

                            <details className="cyberface-faq-item">
                                <summary>
                                    What is a cyberface mod in NBA 2K14?
                                </summary>
                                <p>
                                    A cyberface mod replaces or updates a player's facial
                                    appearance in NBA 2K14, helping improve the visual
                                    accuracy and overall look of players in the game.
                                </p>
                            </details>

                            <details className="cyberface-faq-item">
                                <summary>
                                    Is this cyberface compatible with NBA 2K14 PC?
                                </summary>
                                <p>
                                    This mod is intended for the PC version of NBA 2K14.
                                    Follow the included installation instructions and
                                    check any compatibility notes provided by the creator.
                                </p>
                            </details>

                            <details className="cyberface-faq-item">
                                <summary>
                                    Why is the cyberface not appearing in the game?
                                </summary>
                                <p>
                                    Check whether the downloaded files were extracted into
                                    the correct NBA 2K14 directory. Also verify that the
                                    cyberface files and player assignments are compatible
                                    with your current roster.
                                </p>
                            </details>

                            <details className="cyberface-faq-item">
                                <summary>
                                    Can I use multiple cyberface mods?
                                </summary>
                                <p>
                                    Yes, but be careful when installing multiple mods that
                                    modify the same files. Conflicting files may cause
                                    one cyberface to replace another.
                                </p>
                            </details>

                            <details className="cyberface-faq-item">
                                <summary>
                                    Should I back up my original game files?
                                </summary>
                                <p>
                                    Yes. Always create a backup of your original NBA 2K14
                                    files before installing cyberface modifications.
                                    This makes it easier to restore your game if needed.
                                </p>
                            </details>

                            <details className="cyberface-faq-item">
                                <summary>
                                    Where can I download the cyberface mod?
                                </summary>
                                <p>
                                    Use the download link provided in this modal to access
                                    the file hosted by the respective file-sharing service.
                                </p>
                            </details>

                        </div>
                    </section>

                        {/* CREDITS */}

                        {cyberface.credits && (
                            <section className="cyberface-detail-section">
                                <h4>
                                    <i className="bi bi-award" />
                                    Credits
                                </h4>

                                <div className="cyberface-credits">
                                    <div>
                                        <span>Contributor</span>
                                        <strong>{cyberface.credits}</strong>
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* FILE INFORMATION */}

                        <section className="cyberface-detail-section">
                            <h4>
                                <i className="bi bi-info-circle" />
                                File Information
                            </h4>

                            <div className="cyberface-metadata">
                                <div>
                                    <span className="cyberface-detail-label">
                                        Version
                                    </span>
                                    <strong className="cyberface-detail-value">
                                        {cyberface.version || "Not specified"}
                                    </strong>
                                </div>

                                <div>
                                    <span className="cyberface-detail-label">
                                        Category
                                    </span>
                                    <strong className="cyberface-detail-value">
                                        {cyberface.category || "Cyberface"}
                                    </strong>
                                </div>

                                <div>
                                    <span className="cyberface-detail-label">
                                        File Format
                                    </span>
                                    <strong className="cyberface-detail-value">
                                        {cyberface.fileFormat || "Not specified"}
                                    </strong>
                                </div>

                                <div>
                                    <span className="cyberface-detail-label">
                                        Date Added
                                    </span>
                                    <strong className="cyberface-detail-value">
                                        {cyberface.date || "Not specified"}
                                    </strong>
                                </div>
                            </div>
                        </section>

                        {/* DOWNLOAD SECTION */}

                        <section className="cyberface-download-section">
                            <h4>
                                <i className="bi bi-download" />
                                Download Mod
                            </h4>

                            {downloads.length > 0 ? (
                                <div className="cyberface-download-list">
                                    {downloads.map((file, index) => (
                                        <a
                                            key={index}
                                            href={file.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="cyberface-download-btn-modal"
                                        >
                                            <i className="bi bi-cloud-download" />
                                            {file.name || `Download File ${index + 1}`}
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <p className="cyberface-no-download">
                                    No download link is currently available.
                                </p>
                            )}

                            <p className="cyberface-download-disclaimer">
                                Download links are provided by the respective
                                file hosts. Please follow the included
                                installation instructions.
                            </p>
                        </section>
                    </div>
                </div>
            </div>

            {/* FULLSCREEN IMAGE */}

            {fullscreenImage && (
                <div
                    className="fullscreen-cyberface"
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
                        alt={`${cyberface.title} fullscreen`}
                        className="fullscreen-cyberface-image"
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>
            )}
        </>,
        document.body
    );
};

export default CyberfaceModal;
