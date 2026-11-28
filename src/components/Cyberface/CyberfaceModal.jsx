
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../Cyberface/style/cyberfacemodal.css";
import { Link } from "react-router-dom";
import CyberfaceData from "./data/cyberface";

const cyberfaceModal = ({ cyberface, closeModal }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    const slides = cyberface?.slides || [];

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
    }, [fullscreenImage, slides.length, closeModal]);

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
                    className="modal-container"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="cyberface-modal-title"
                >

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
                            <div className="slider-cyberface">

                                <div
                                    className="cyberface-image-clickable"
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
                                        className="modal-image-cyberface"
                                        src={slides[currentSlide]}
                                        alt={`${cyberface.title} image ${currentSlide + 1}`}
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
                        </>
                    )}

                    {/* ROSTER INFORMATION */}

                    <div className="modal-info">

                        <h2
                            className="cyberface-modal-title"
                            id="roster-modal-title"
                        >
                            {cyberface.title}
                        </h2>


                        <hr className="modal-divider-cyberface" />

                        <h4 className="modal-description">
                            Description
                        </h4>

                        <p>
                            {cyberface.descriptionModal}
                        </p>

                        <div className="inclusion-cyberface">

                         <h4 >  What's Included? </h4>

                            <ul className="inclusion-list-cyberface">
                                {cyberface.inclusion.map((data, index) => (
                                        
                                        <li key={index}>
                                            {data}
                                        </li>
                                         

                                ))}
                            </ul>

                        </div>
                        
                        <div className="requirements-cyberface">
                            <h4>
                                Requirements:
                            </h4>

                            <ul className="req-list-cyberface">
                                <li>
                                    NBA 2K14 PC installation
                                </li>
                                <li>
                                    Backup of original game files
                                </li>

                            </ul>
                        </div>

                        <h4 className="installation-cyberface">
                            Installation Guide:
                        </h4>

                        <ul className="cyberface-installation-list">
                            <li>
                                Download and extract the ZIP file.
                            </li>

                            <li>
                                Back up your original roster files.
                            </li>

                            <li>
                                Follow the included installation instructions.
                            </li>

                            <li>
                                Launch NBA 2K14 and check the roster.
                            </li>
                        </ul>

                    

                    </div>

                    <button
                        className="cyberface-download-btn-modal"
                                onClick={() => {
                                    cyberface.downloadUrl?.forEach((file) => {
                                        window.open(
                                            file.url,
                                            "_blank",
                                            "noopener,noreferrer"
                                        );
                                    });
                                }}
                                disabled={!cyberface.downloadUrl?.length}
                            >
                                Download 
                     </button>

                    
                            

                    

                    <div className="additional-info-cyberface">

                         <p>Version:</p> 
                         <span>{cyberface.version}</span>

                         <p>Category:</p> 
                         <span>{cyberface.category}</span>

                         <p>File Format:</p> 
                         <span>{cyberface.fileFormat}</span>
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
                        alt={`${roster.title} fullscreen`}
                        className="fullscreen-roster-image"
                        onClick={(event) => event.stopPropagation()}
                    />

                </div>
            )}

        </>,
        document.body
    );
};

export default cyberfaceModal;
