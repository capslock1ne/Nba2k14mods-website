
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "./modal-style/modal.css";

const ViewModal = ({ tutorial, closeModal }) => {

    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    const slides = tutorial?.slides || [];
    const inclusion = tutorial?.inclusion || [];
    const requirements = tutorial?.requirements || [];
    const steps = tutorial?.steps || [];
    const importantNotes = tutorial?.importantNotes || [];
    const faqs = tutorial?.faqs || [];

    const contributors = [
        tutorial?.credits,
        tutorial?.creditsTwo,
    ].filter(Boolean);

    const watchUrl = tutorial?.watchUrl || tutorial?.youtube;

    // Reset modal when a different tutorial is selected
    useEffect(() => {
        setCurrentSlide(0);
        setFullscreenImage(null);
    }, [tutorial]);

    // Prevent background scrolling
    useEffect(() => {
        if (!tutorial) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [tutorial]);

    // Keyboard controls
    useEffect(() => {
        if (!tutorial) return;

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
                    setCurrentSlide(
                        (prev) => (prev + 1) % slides.length
                    );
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

    }, [tutorial, fullscreenImage, closeModal, slides.length]);

    if (!tutorial) return null;

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const previousSlide = () => {
        setCurrentSlide(
            (prev) => (prev - 1 + slides.length) % slides.length
        );
    };

    return createPortal(

        <div className="tutorial-modal">

            {/* BACKDROP */}
            <div
                className="modal-backdrop"
                onClick={closeModal}
            />

            {/* MODAL CONTENT */}
            <div
                className="modal-container-tutorial"
                role="dialog"
                aria-modal="true"
                aria-labelledby="tutorial-modal-title"
            >

                {/* CLOSE BUTTON */}
                <button
                    type="button"
                    className="close-btn"
                    onClick={closeModal}
                    aria-label="Close tutorial details"
                >
                    <i className="bx bx-x"></i>
                </button>


                {/* IMAGE SLIDER */}
                {slides.length > 0 && (

                    <div className="tutorial-gallery">

                        <div className="slider">

                            <div
                                className="tutorial-image-clickable"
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

                                        setFullscreenImage(
                                            slides[currentSlide]
                                        );
                                    }

                                }}
                            >

                                <img
                                    className="modal-image-tutorial"
                                    src={slides[currentSlide]}
                                    alt={`${tutorial.title} tutorial ${currentSlide + 1}`}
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


                        {/* SLIDER INDICATORS */}
                        {slides.length > 1 && (

                            <div className="slide-indicators-tutorial">

                                {slides.map((slide, index) => (

                                    <button
                                        type="button"
                                        key={`${index}`}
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


                {/* TUTORIAL DETAILS */}
                <div className="tutorial-modal-info">

                    {/* CATEGORY AND DIFFICULTY */}
                    <div className="tutorial-modal-tags">

                        <span className="tutorial-modal-category">
                            {tutorial.category || "General"}
                        </span>

                        {tutorial.difficulty && (
                            <span className="tutorial-modal-difficulty">
                                {tutorial.difficulty}
                            </span>
                        )}

                    </div>


                    {/* TITLE */}
                    <h2
                        className="tutorial-modal-title"
                        id="tutorial-modal-title"
                    >
                        {tutorial.title}
                    </h2>

                    <hr className="tutorial-modal-divider" />


                    {/* DESCRIPTION */}
                    <section className="tutorial-detail-section">

                        <h4>
                            <i className="bx bx-info-circle"></i>
                            Tutorial Overview
                        </h4>

                        <p className="tutorial-modal-description">
                            {tutorial.description ||
                                "Explore this NBA 2K14 modding tutorial to learn more about the featured content."}
                        </p>

                        {tutorial.mod && (
                            <p className="tutorial-mod-info">
                                <strong>Related Mod:</strong> {tutorial.mod}
                            </p>
                        )}

                    </section>


                    {/* WHAT'S INCLUDED */}
                    {inclusion.length > 0 && (

                        <section className="inclusion-tutorial">

                            <h4>
                                <i className="bx bx-list-check"></i>
                                What's Included / What You'll Learn
                            </h4>

                            <ul className="inclusion-list-tutorial">

                                {inclusion.map((data, index) => (

                                    <li key={index}>
                                        {data}
                                    </li>

                                ))}

                            </ul>

                        </section>

                    )}


                    {/* REQUIREMENTS */}
                    {requirements.length > 0 && (

                        <section className="tutorial-requirements">

                            <h4>
                                <i className="bx bx-desktop"></i>
                                Requirements
                            </h4>

                            <ul className="tutorial-requirements-list">

                                {requirements.map((requirement, index) => (

                                    <li key={index}>
                                        {requirement}
                                    </li>

                                ))}

                            </ul>

                        </section>

                    )}


                    {/* STEP-BY-STEP INSTALLATION / GUIDE */}
                    {steps.length > 0 && (

                        <section className="installation">

                            <h4>
                                <i className="bx bx-book-open"></i>
                                Step-by-Step Guide
                            </h4>

                            <ol className="tutorial-installation-list">

                                {steps.map((step, index) => (

                                    <li key={index}>

                                        <div className="tutorial-step-content">

                                            <strong>
                                                {step.title || `Step ${index + 1}`}
                                            </strong>

                                            {step.description && (
                                                <p>
                                                    {step.description}
                                                </p>
                                            )}

                                        </div>

                                    </li>

                                ))}

                            </ol>

                        </section>

                    )}


                    {/* IMPORTANT NOTES */}
                    {importantNotes.length > 0 && (

                        <section className="tutorial-important-notes">

                            <h4>
                                <i className="bx bx-error-circle"></i>
                                Important Notes
                            </h4>

                            <ul className="tutorial-notes-list">

                                {importantNotes.map((note, index) => (

                                    <li key={index}>
                                        {note}
                                    </li>

                                ))}

                            </ul>

                        </section>

                    )}


                    {/* FREQUENTLY ASKED QUESTIONS */}
                    {faqs.length > 0 && (

                        <section className="tutorial-faq">

                            <h4>
                                <i className="bx bx-help-circle"></i>
                                Frequently Asked Questions
                            </h4>

                            <div className="tutorial-faq-list">

                                {faqs.map((faq, index) => (

                                    <details
                                        className="tutorial-faq-item"
                                        key={index}
                                    >

                                        <summary>

                                            <span>
                                                {faq.question}
                                            </span>

                                            <i className="bx bx-chevron-down"></i>

                                        </summary>

                                        <p>
                                            {faq.answer}
                                        </p>

                                    </details>

                                ))}

                            </div>

                        </section>

                    )}


                    {/* CREDITS */}
                    {contributors.length > 0 && (

                        <section className="tutorial-credits">

                            <h4>
                                <i className="bx bx-user-check"></i>
                                Credits & Contributors
                            </h4>

                            <div className="tutorial-credits-list">

                                {contributors.map((person, index) => (

                                    <span key={index}>
                                        <i className="bx bx-user"></i>
                                        {person}
                                    </span>

                                ))}

                            </div>

                        </section>

                    )}


                    {/* TUTORIAL INFORMATION */}
                    <section className="tutorial-additional-info">

                        <h4>
                            <i className="bx bx-detail"></i>
                            Tutorial Information
                        </h4>

                        <div className="tutorial-metadata">

                            {tutorial.mod && (
                                <div className="tutorial-metadata-item">
                                    <span>Related Content</span>
                                    <strong>{tutorial.mod}</strong>
                                </div>
                            )}

                            {tutorial.category && (
                                <div className="tutorial-metadata-item">
                                    <span>Category</span>
                                    <strong>{tutorial.category}</strong>
                                </div>
                            )}

                            {tutorial.difficulty && (
                                <div className="tutorial-metadata-item">
                                    <span>Difficulty</span>
                                    <strong>{tutorial.difficulty}</strong>
                                </div>
                            )}

                            {tutorial.date && (
                                <div className="tutorial-metadata-item">
                                    <span>Published</span>
                                    <strong>{tutorial.date}</strong>
                                </div>
                            )}

                            {tutorial.duration && (
                                <div className="tutorial-metadata-item">
                                    <span>Duration</span>
                                    <strong>{tutorial.duration}</strong>
                                </div>
                            )}

                        </div>

                    </section>

                </div>


                {/* WATCH / DOWNLOAD BUTTON */}
                {(watchUrl || tutorial.downloadUrl) && (

                    <div className="watch-btn-modal">

                        {tutorial.buttonType === "download" ? (

                            <a
                                href={tutorial.downloadUrl}
                                className="watch-tutorial-btn-modal"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bx bx-download"></i>
                                {tutorial.buttonLabel || "Download"}
                            </a>

                        ) : watchUrl ? (

                            <a
                                href={watchUrl}
                                className="watch-tutorial-btn-modal"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bx bx-play-circle"></i>
                                {tutorial.buttonLabel || "Watch Tutorial"}
                            </a>

                        ) : null}

                        {watchUrl && tutorial.buttonType !== "download" && (
                            <p className="tutorial-watch-disclaimer">
                                This video is hosted on YouTube. Selecting
                                the button above will open the video in a
                                new tab.
                            </p>
                        )}

                    </div>

                )}


            </div>


            {/* FULLSCREEN IMAGE PORTAL */}
            {fullscreenImage && createPortal(

                <div
                    className="fullscreen-tutorial"
                    onClick={() => setFullscreenImage(null)}
                >

                    <button
                        type="button"
                        className="fullscreen-close"
                        onClick={() => setFullscreenImage(null)}
                        aria-label="Close fullscreen image"
                    >
                        <i className="bx bx-x"></i>
                    </button>

                    <img
                        src={fullscreenImage}
                        alt={`${tutorial.title} full-size tutorial image`}
                        className="fullscreen-tutorial-image"
                        onClick={(event) => event.stopPropagation()}
                    />

                </div>,

                document.body

            )}

        </div>,

        document.body

    );

};

export default ViewModal;
