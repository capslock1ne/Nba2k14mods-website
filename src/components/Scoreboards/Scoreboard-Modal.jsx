
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./data/ScoreboardModal.css";

const ScoreBoardModal = ({ scoreboard, closeModal }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    const slides = scoreboard?.slides || [];

    // Reset slider when a different scoreboard is selected
    useEffect(() => {
        setCurrentSlide(0);
        setFullscreenImage(null);
    }, [scoreboard]);

    // Prevent background scrolling
    useEffect(() => {
        if (!scoreboard) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [scoreboard]);

    // Keyboard controls
    useEffect(() => {
        if (!scoreboard) return;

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
    }, [scoreboard, fullscreenImage, closeModal, slides.length]);

    if (!scoreboard) return null;

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const previousSlide = () => {
        setCurrentSlide(
            (prev) => (prev - 1 + slides.length) % slides.length
        );
    };

    return createPortal(
        <div className="scoreboard-modal">

            {/* BACKDROP */}
            <div
                className="modal-backdrop"
                onClick={closeModal}
            />

            {/* MODAL CONTAINER */}
            <div
                className="modal-container-scoreboard"
                role="dialog"
                aria-modal="true"
                aria-labelledby="scoreboard-modal-title"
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
                {slides.length > 0 && (
                    <div className="scoreboard-gallery">

                        <div className="slider-scoreboard">

                            <div
                                className="scoreboard-image-clickable"
                                onClick={() =>
                                    setFullscreenImage(slides[currentSlide])
                                }
                                role="button"
                                tabIndex={0}
                                aria-label="View image fullscreen"
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" ||
                                        event.key === " "
                                    ) {
                                        event.preventDefault();
                                        setFullscreenImage(slides[currentSlide]);
                                    }
                                }}
                            >
                                <img
                                    className="modal-image-scoreboard"
                                    src={slides[currentSlide]}
                                    alt={`${scoreboard.title} preview ${currentSlide + 1}`}
                                />
                            </div>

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
                            <div className="scoreboard-slide-indicators">
                                {slides.map((slide, index) => (
                                    <button
                                        type="button"
                                        key={`${slide}-${index}`}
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
                )}

                {/* SCOREBOARD INFORMATION */}
                <div className="scoreboard-modal-info">

                    <span className="scoreboard-modal-category">
                        {scoreboard.category}
                    </span>

                    <h2
                        className="scoreboard-modal-title"
                        id="scoreboard-modal-title"
                    >
                        {scoreboard.title}
                    </h2>

                    <hr className="scoreboard-modal-divider" />

                    {/* DESCRIPTION */}
                    <section className="scoreboard-detail-section">
                        <h4>Description</h4>

                        <p className="scoreboard-modal-description">
                            {scoreboard.descriptionModal || scoreboard.description}
                        </p>
                    </section>

                    {/* WHAT'S INCLUDED */}
                    <section className="scoreboard-detail-section">
                        <h4>What's Included?</h4>

                        <ul className="scoreboard-content-list">
                            <li>Custom NBA scoreboard designs</li>
                            <li>Updated graphics for the in-game scoreboard</li>
                            <li>Shot clock graphics and interface elements</li>
                            <li>Additional HUD design elements</li>
                            <li>Scoreboard textures for NBA 2K14</li>
                        </ul>
                    </section>

                    {/* REQUIREMENTS */}
                    <section className="scoreboard-detail-section">
                        <h4>Requirements</h4>

                        <ul className="scoreboard-content-list">
                            <li>NBA 2K14 PC installation</li>
                            <li>Backup of your original game files</li>
                        </ul>
                    </section>

                    {/* INSTALLATION GUIDE */}
                    <section className="scoreboard-detail-section">
                        <h4>Installation Guide</h4>

                        <ol className="scoreboard-installation-list">
                            <li>
                                Download the scoreboard pack.
                            </li>

                            <li>
                                Extract the downloaded RAR archive using an
                                archive extraction tool.
                            </li>

                            <li>
                                Back up your original game files before
                                replacing anything.
                            </li>

                            <li>
                                Follow the installation instructions included
                                with the downloaded pack.
                            </li>

                            <li>
                                Launch NBA 2K14 and check the scoreboard
                                in-game.
                            </li>
                        </ol>
                    </section>

                    {/* CREDITS */}
                    <section className="scoreboard-detail-section">
                        <h4>Credits</h4>

                        <div className="scoreboard-credits">
                            {scoreboard.credits && (
                                <div className="scoreboard-credit-item">
                                    <span>Scoreboard Creator</span>
                                    <strong>{scoreboard.credits}</strong>
                                </div>
                            )}

                            {scoreboard.creditsTwo && (
                                <div className="scoreboard-credit-item">
                                    <span>Contributor</span>
                                    <strong>{scoreboard.creditsTwo}</strong>
                                </div>
                            )}

                            {scoreboard.author && (
                                <div className="scoreboard-credit-item">
                                    <span>Uploader</span>
                                    <strong>{scoreboard.author}</strong>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* FILE INFORMATION */}
                    <section className="scoreboard-detail-section">
                        <h4>File Information</h4>

                        <div className="scoreboard-metadata">

                            <div className="scoreboard-metadata-item">
                                <span>Version</span>
                                <strong>{scoreboard.version || "Not specified"}</strong>
                            </div>

                            <div className="scoreboard-metadata-item">
                                <span>Category</span>
                                <strong>{scoreboard.category || "Scoreboard"}</strong>
                            </div>

                            <div className="scoreboard-metadata-item">
                                <span>File Format</span>
                                <strong>{scoreboard.fileFormat || "Not specified"}</strong>
                            </div>

                            <div className="scoreboard-metadata-item">
                                <span>Date Added</span>
                                <strong>{scoreboard.date || "Not specified"}</strong>
                            </div>

                        </div>
                    </section>

                    {/* DOWNLOAD SECTION */}
                    <section className="scoreboard-download-section">
                        <h4>Download Mod</h4>

                        {scoreboard.downloadUrl?.length > 0 ? (
                            <div className="scoreboard-download-list">
                                {scoreboard.downloadUrl.map((file, index) => (
                                    <a
                                        key={`${file.url}-${index}`}
                                        href={file.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="scoreboard-download-btn-modal"
                                    >
                                        <i className="bi bi-download" />
                                        {file.name || `Download File ${index + 1}`}
                                    </a>
                                ))}
                            </div>
                        ) : (
                            <p className="scoreboard-no-download">
                                Download link is currently unavailable.
                            </p>
                        )}

                        <p className="scoreboard-download-disclaimer">
                            Please follow the included installation instructions
                            and back up your original game files before installing.
                        </p>
                    </section>

                </div>

            </div>

            {/* FULLSCREEN IMAGE */}
            {fullscreenImage && createPortal(
                <div
                    className="fullscreen-scoreboard"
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
                        alt="Full-size scoreboard preview"
                        className="fullscreen-scoreboard-image"
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>,
                document.body
            )}

        </div>,
        document.body
    );
};

export default ScoreBoardModal;
