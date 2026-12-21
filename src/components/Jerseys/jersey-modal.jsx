
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../Jerseys/jersey-modal.css";

const ModalJersey = ({ jersey, closeModal }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    const slides = jersey?.slides || [];

    // Reset modal states when a different jersey is selected
    useEffect(() => {
        setCurrentSlide(0);
        setFullscreenImage(null);
    }, [jersey]);

    // Prevent background scrolling
    useEffect(() => {
        if (!jersey) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [jersey]);

    // Keyboard controls
    useEffect(() => {
        if (!jersey) return;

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
    }, [jersey, fullscreenImage, closeModal, slides.length]);

    if (!jersey) return null;

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const previousSlide = () => {
        setCurrentSlide(
            (prev) => (prev - 1 + slides.length) % slides.length
        );
    };

    return createPortal(
        <div className="jersey-modal">

            {/* BACKDROP */}
            <div
                className="modal-backdrop"
                onClick={closeModal}
            />

            {/* MODAL CONTAINER */}
            <div
                className="modal-container-jersey"
                role="dialog"
                aria-modal="true"
                aria-labelledby="jersey-modal-title"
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
                    <div className="jersey-gallery">

                        <div className="slider-jersey">

                            <div
                                className="jersey-image-clickable"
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
                                    className="modal-image-jersey"
                                    src={slides[currentSlide]}
                                    alt={`${jersey.title} preview ${currentSlide + 1}`}
                                />
                            </div>

                            {/* SLIDER BUTTONS */}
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
                            <div className="jersey-slide-indicators">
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

                {/* JERSEY INFORMATION */}
                <div className="jersey-modal-info">

                    <span className="jersey-modal-category">
                        {jersey.category}
                    </span>

                    <h2
                        className="jersey-modal-title"
                        id="jersey-modal-title"
                    >
                        {jersey.title}
                    </h2>

                    <hr className="jersey-modal-divider" />

                    {/* DESCRIPTION */}
                    <section className="jersey-detail-section">
                        <h4>Description</h4>

                        <p className="jersey-modal-description">
                            {jersey.descriptionModal || jersey.description}
                        </p>
                    </section>

                    {/* WHAT'S INCLUDED */}
                    <section className="jersey-detail-section">
                        <h4>What's Included?</h4>

                        {jersey.inclusion?.length > 0 ? (
                            <ul className="jersey-content-list">
                                {jersey.inclusion.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="jersey-empty-info">
                                No inclusion details provided.
                            </p>
                        )}
                    </section>

                    {/* REQUIREMENTS */}
                    <section className="jersey-detail-section">
                        <h4>Requirements</h4>

                        <ul className="jersey-content-list">
                            <li>NBA 2K14 PC installation</li>
                            <li>Backup of original game files</li>
                        </ul>
                    </section>

                    {/* INSTALLATION GUIDE */}
                    <section className="jersey-detail-section">
                        <h4>Installation Guide</h4>

                        <ol className="jersey-installation-list">
                            <li>
                                Download the jersey pack.
                            </li>

                            <li>
                                Extract the downloaded archive using an
                                archive extraction tool.
                            </li>

                            <li>
                                Back up your original game files before
                                installing.
                            </li>

                            <li>
                                Follow the installation instructions
                                included with the downloaded pack.
                            </li>

                            <li>
                                Launch NBA 2K14 and check the jerseys
                                in-game.
                            </li>
                        </ol>
                    </section>

                                    {/* Frequently Asked Questions */}
                <div className="jersey-modal-section">
                    <h3 className="jersey-modal-section-title">
                        Frequently Asked Questions
                    </h3>

                    <div className="jersey-faq-list">
                        <details className="jersey-faq-item">
                            <summary>Is this jersey pack compatible with NBA 2K14?</summary>
                            <p>
                                Yes. This pack is intended for NBA 2K14 PC. Make sure to
                                follow the installation instructions provided with the mod.
                            </p>
                        </details>

                        <details className="jersey-faq-item">
                            <summary>Can I use this pack with other jersey mods?</summary>
                            <p>
                                Compatibility may depend on the files included in each mod.
                                Check for overlapping files before installing multiple
                                jersey packs.
                            </p>
                        </details>

                        <details className="jersey-faq-item">
                            <summary>What should I do if the jerseys don't appear in-game?</summary>
                            <p>
                                Double-check that the files were extracted into the correct
                                NBA 2K14 directory. Also verify that you followed any
                                additional instructions included with the download.
                            </p>
                        </details>

                        <details className="jersey-faq-item">
                            <summary>Should I back up my original game files?</summary>
                            <p>
                                Yes. Always keep a backup of your original files before
                                replacing or modifying anything in your NBA 2K14 folder.
                            </p>
                        </details>

                        <details className="jersey-faq-item">
                            <summary>How do I download the jersey pack?</summary>
                            <p>
                                Click the download link in this modal to access the
                                MediaFire download page.
                            </p>
                        </details>
                    </div>
                </div>

                    {/* CREDITS */}
                    <section className="jersey-detail-section">
                        <h4>Credits</h4>

                        <div className="jersey-credits">

                            {jersey.credits && (
                                <div className="jersey-credit-item">
                                    <span>Creator</span>
                                    <strong>{jersey.credits}</strong>
                                </div>
                            )}

                            {jersey.creditsTwo && (
                                <div className="jersey-credit-item">
                                    <span>Contributor</span>
                                    <strong>{jersey.creditsTwo}</strong>
                                </div>
                            )}

                            {jersey.author && (
                                <div className="jersey-credit-item">
                                    <span>Uploader</span>
                                    <strong>{jersey.author}</strong>
                                </div>
                            )}

                        </div>
                    </section>

                    {/* FILE INFORMATION */}
                    <section className="jersey-detail-section">
                        <h4>File Information</h4>

                        <div className="jersey-metadata">

                            <div className="jersey-metadata-item">
                                <span>Version</span>
                                <strong>{jersey.version || "Not specified"}</strong>
                            </div>

                            <div className="jersey-metadata-item">
                                <span>Category</span>
                                <strong>{jersey.category || "Jersey"}</strong>
                            </div>

                            <div className="jersey-metadata-item">
                                <span>File Format</span>
                                <strong>{jersey.fileFormat || "Not specified"}</strong>
                            </div>

                            <div className="jersey-metadata-item">
                                <span>Date Added</span>
                                <strong>{jersey.date || "Not specified"}</strong>
                            </div>

                        </div>
                    </section>

                    {/* DOWNLOAD SECTION */}
                    <section className="jersey-download-section">
                        <h4>Download Mod</h4>

                        {jersey.downloadUrl?.length > 0 ? (
                            <div className="jersey-download-list">

                                {jersey.downloadUrl.map((file, index) => (
                                    <a
                                        key={`${file.url}-${index}`}
                                        href={file.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="jersey-download-btn-modal"
                                    >
                                        <i className="bi bi-download" />
                                        {file.name || `Download File ${index + 1}`}
                                    </a>
                                ))}

                            </div>
                        ) : (
                            <p className="jersey-no-download">
                                Download link is currently unavailable.
                            </p>
                        )}

                        <p className="jersey-download-disclaimer">
                            Back up your original game files before installing
                            any modifications.
                        </p>
                    </section>

                </div>

            </div>

            {/* FULLSCREEN IMAGE */}
            {fullscreenImage && createPortal(
                <div
                    className="fullscreen-jersey"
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
                        alt={`${jersey.title} fullscreen preview`}
                        className="fullscreen-jersey-image"
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>,
                document.body
            )}

        </div>,
        document.body
    );
};

export default ModalJersey;
