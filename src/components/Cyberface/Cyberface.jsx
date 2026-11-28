
import React, { useState } from "react";
import cyberfaceData from "./data/cyberface";
import "./style/cyberface.css";
import CyberfaceModal from "./CyberfaceModal";
import Credits from "../credits/credit";



const Cyberface = () => {

    const [selectedCyberface, setSelectedCyberface] = useState(null);

    return (
        <section className="cyberface">
            <div className="cyberface-container">

                <p className="cyberface-intro">
                    High-quality player cyberfaces with realistic facial details
                    and enhanced likenesses for an authentic NBA experience.
                </p>
                <h2 className="cyberface-subtitle">CYBERFACE</h2>

                <hr className="divider" />

                <div className="cyberface-grid">
                    {cyberfaceData.map((data, index) => (
                        <div className="cyberface-card" key={data.id ?? index}>

                            <div className="cyberface-info">
                                <h2 className="cyberface-title">
                                    {data.title}
                                </h2>

                                <img
                                    src={data.image}
                                    alt={`${data.title} cyberface`}
                                    loading="lazy"
                                />

                                <p className="date">
                                    Date: {data.date}
                                </p>

                                <p className="description">
                                    {data.description}
                                </p>
                            </div>

                            <div className="cyberface-card-footer">

                                 <button
                                    className="cyberface-download-btn"
                                    onClick={() => {
                                        data.downloadUrl?.forEach((file) => {
                                            window.open(
                                                file.url,
                                                "_blank",
                                                "noopener,noreferrer"
                                            );
                                        });
                                    }}
                                    disabled={!data.downloadUrl?.length}
                                >
                                    Download 
                                </button>

                                <button
                                    className="view-btn-cyberface"
                                    onClick={() => setSelectedCyberface(data)}
                                >
                                    View Details
                                </button>
                            </div>

                        </div>
                    ))}
                </div>

                {selectedCyberface && (
                    <CyberfaceModal
                        cyberface={selectedCyberface}
                        closeModal={() => setSelectedCyberface(null)}
                    />
                )}

            </div>
             
             <Credits />
             
        </section>
    );
};

export default Cyberface;
