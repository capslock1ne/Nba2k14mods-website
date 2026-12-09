import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ShoesData from "./data/shoes";
import "../Shoes/data/Shoes-modal.css";

const modalShoes = ({ shoes, closeModal }) => {

    const [currentSlide, setCurrentSlide] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);
    
    useEffect(() => {
           setCurrentSlide(0);
           setFullscreenImage(null);
       }, [shoes]);
   
      
       useEffect(() => {
           const handleKeyDown = (event) => {
               if (event.key === "Escape") {
                   if (fullscreenImage) {
                       setFullscreenImage(null);
                   } else {
                       closeModal();
                   }
               }
           };
   
           document.addEventListener("keydown", handleKeyDown);
   
           return () => {
               document.removeEventListener("keydown", handleKeyDown);
           };
       }, [fullscreenImage, closeModal]);
   
       if (!shoes) {
           return null;
       }
   
         const slides = shoes.slides || [];
   
         
       const nextSlide = () => {
           if (slides.length === 0) return;
   
           setCurrentSlide((prev) =>
               prev === slides.length - 1 ? 0 : prev + 1
           );
       };
   
       const previousSlide = () => {
           if (slides.length === 0) return;
   
           setCurrentSlide((prev) =>
               prev === 0 ? slides.length - 1 : prev - 1
           );
       };

   return createPortal(
           <div className="shoes-modal">
               {/* Background */}
               <div
                   className="modal-backdrop"
                   onClick={closeModal}
               />
   
               {/* ONLY THE SELECTED SHOES */}
               <div className="modal-container-shoes">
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
                           <div className="slider">
                               {/* Main image */}
                               <div
                                   className="court-image-clickable"
                                   onClick={() =>
                                       setFullscreenImage(slides[currentSlide])
                                   }
                               >
                                  
                                   <img
                                    className="modal-image-shoes"
                                    src={slides[currentSlide]}
                                    alt={`${shoes.title} shoes ${currentSlide + 1}`}
                                    onError={(e) => {
                                        console.error("Failed to load shoe image:", e.currentTarget.src);
                                    }}
                                />

                               </div>
   
                               {/* Previous button */}
                               {slides.length > 1 && (
                                   <button
                                       type="button"
                                       className="slide-btn prev"
                                       onClick={(event) => {
                                           event.stopPropagation();
                                           previousSlide();
                                       }}
                                       aria-label="Previous image"
                                   >
                                       ❮
                                   </button>
                               )}
   
                               {/* Next button */}
                               {slides.length > 1 && (
                                   <button
                                       type="button"
                                       className="slide-btn next"
                                       onClick={(event) => {
                                           event.stopPropagation();
                                           nextSlide();
                                       }}
                                       aria-label="Next image"
                                   >
                                       ❯
                                   </button>
                               )}
                           </div>
   
                           {/* IMAGE INDICATORS */}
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
                                   />
                               ))}
                           </div>
                       </>
                   )}
   
                   {/* COURT INFORMATION */}
                   <div className="modal-info">
                       <h2 className="modal-title">
                           {shoes.title}
                       </h2>
   
                       <hr className="shoes-modal-divider" />
   
                       <h4 className="description">
                           Description
                       </h4>
   
                       <p className="shoes-modal-description">
                           {shoes.descriptionModal}
                       </p>

                        <div className="inclusion-shoes">

                         <h4 >  What's Included? </h4>

                            <ul className="inclusion-list-shoes">
                                <li> Kobe 4 protro 'Mambacita' </li>
                                <li>Nike KD 19 Blood</li>
                                <li>Nike Zoom Gt hustle 2</li>
                                <li>Nike KD 19 Candy Apple.</li>
                            </ul>

                        </div>
                        
                        <div className="requirements-shoes">
                            <h4>
                                Requirements:
                            </h4>

                            <ul className="req-list-shoes">
                                <li>
                                    NBA 2K14 PC installation
                                </li>
                                <li>
                                    Backup of original game files
                                </li>

                            </ul>
                        </div>
   
                       <h4 className="installation-shoes">
                           Installation Guide:
                       </h4>
   
                       <ul className="shoes-installation-list">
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

                       <button
                          className="shoes-download-btn-modal"
                                    onClick={() => {
                                        shoes.downloadUrl?.forEach((file) => {
                                            window.open(
                                                file.url,
                                                "_blank",
                                                "noopener,noreferrer"
                                            );
                                        });
                                    }}
                                    disabled={!shoes.downloadUrl?.length}
                                >
                                    Download 
                                </button>
  
                        
                         <hr className="shoes-modal-divider-second" />
   
                       
                   </div>
   
                   

                     <div className="additional-info-shoes">

                         <p>Version:</p> 
                         <span>{shoes.version}</span>

                         <p>Category:</p> 
                         <span>{shoes.category}</span>

                         <p>File Format:</p> 
                         <span>{shoes.fileFormat}</span>
                    </div>
               </div>



              
   
               {/* FULLSCREEN IMAGE */}
               {fullscreenImage &&
                   createPortal(
                       <div
                           className="fullscreen-shoes"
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
                               alt={`${shoes.title} fullscreen`}
                               className="fullscreen-shoes-image"
                               onClick={(event) => event.stopPropagation()}
                           />
                       </div>,
                       document.body
                   )}
           </div>,
           document.body
       );
};

export default modalShoes;