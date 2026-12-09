
import React, { useMemo, useState } from "react";
import cyberfaceData from "./data/cyberface";
import "./style/cyberface.css";
import CyberfaceModal from "./CyberfaceModal";
import Credits from "../credits/credit";

const Cyberface = () => {

    const [selectedCyberface, setSelectedCyberface] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    
                const categories = [
                    "All",
                    "Cyberface"
                ];

                    
    const filteredCyberfaces = useMemo(() => {

        return cyberfaceData.filter(data => {

            const search = searchTerm.toLowerCase();

            const matchesSearch = [
                data.title,
                data.description,
                data.category
            ]
                .filter(Boolean)
                .some(value =>
                    value.toLowerCase().includes(search)
                );

            const matchesCategory =
                activeCategory === "All" ||
                data.category === activeCategory;

            return matchesSearch && matchesCategory;

        });

    }, [searchTerm, activeCategory]);


    const handleDownload = (data) => {

        const firstDownload = data.downloadUrl?.find(file => file.url);

        if (!firstDownload) return;

        window.open(
            firstDownload.url,
            "_blank",
            "noopener,noreferrer"
        );

    };


    return (

        <section className="cyberface">

            <div className="cyberface-container">

                {/* HERO SECTION */}

                <section className="cyberface-hero">

                    <div className="cyberface-hero-content">

                        <span className="cyberface-label">
                            2K14MODS MODDING COLLECTION
                        </span>

                        <h1>
                            Bring Your Players
                            <span> to Life.</span>
                        </h1>

                        <p>
                            Discover high-quality NBA 2K14 cyberfaces
                            featuring realistic player likenesses,
                            detailed facial textures, and community-created
                            modifications.
                        </p>

                        <a
                            href="#cyberface-library"
                            className="cyberface-explore-btn"
                        >
                            Explore Cyberfaces
                            <i className="bx bx-right-arrow-alt"></i>
                        </a>

                    </div>


                    {/* HERO STATISTICS */}

                    <div className="cyberface-hero-bottom">

                        <div className="cyberface-hero-stat">

                            <i className="bx bx-user-circle"></i>

                            <div>
                                <h3>{cyberfaceData.length}</h3>
                                <span>Cyberfaces</span>
                            </div>

                        </div>


                        <div className="cyberface-hero-stat">

                            <i className="bx bx-category"></i>

                            <div>
                                <h3>{categories.length - 1}</h3>
                                <span>Categories</span>
                            </div>

                        </div>


                        <div className="cyberface-hero-stat">

                            <i className="bx bx-game"></i>

                            <div>
                                <h3>NBA 2K14</h3>
                                <span>Player Mods</span>
                            </div>

                        </div>

                    </div>

                </section>


                {/* CYBERFACE LIBRARY */}

                <section
                    className="cyberface-library"
                    id="cyberface-library"
                >

                    <div className="cyberface-section-header">

                        <div>

                            <span className="cyberface-label">
                                PLAYER COLLECTION
                            </span>

                            <h2>Cyberface Library</h2>

                            <p>
                                Browse and download custom player cyberfaces
                                to enhance your NBA 2K14 experience.
                            </p>

                        </div>

                        <span className="cyberface-results">
                            {filteredCyberfaces.length} cyberfaces found
                        </span>

                    </div>


                    {/* SEARCH BAR */}

                    <div className="cyberface-search-wrapper">

                        <div className="cyberface-search">

                            <i className="bx bx-search"></i>

                            <input
                                type="search"
                                placeholder="Search players or cyberfaces..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />

                            {searchTerm && (

                                <button
                                    type="button"
                                    onClick={() => setSearchTerm("")}
                                    aria-label="Clear search"
                                >
                                    <i className="bx bx-x"></i>
                                </button>

                            )}

                        </div>

                    </div>


                    {/* CATEGORY FILTERS */}

                    <div className="cyberface-categories">

                        {categories.map(category => (

                            <button
                                key={category}
                                className={
                                    activeCategory === category
                                        ? "active"
                                        : ""
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>

                        ))}

                    </div>


                    {/* CYBERFACE GRID */}

                    {filteredCyberfaces.length > 0 ? (

                        <div className="cyberface-grid">

                            {filteredCyberfaces.map((data, index) => (

                                <article
                                    className="cyberface-card"
                                    key={data.id ?? data.title ?? index}
                                >

                                    {/* IMAGE */}

                                    <div className="cyberface-image-wrapper">

                                        <img
                                            src={data.image}
                                            alt={`${data.title} cyberface`}
                                            loading="lazy"
                                        />

                                        <span className="cyberface-image-label">
                                            <i className="bx bx-user"></i>
                                            Player Cyberface
                                        </span>

                                    </div>


                                    {/* INFORMATION */}

                                    <div className="cyberface-info">

                                        <div className="cyberface-card-tags">

                                            <span className="cyberface-tag">
                                                {data.category || "Cyberface"}
                                            </span>

                                            {data.version && (
                                                <span className="cyberface-version">
                                                    {data.version}
                                                </span>
                                            )}

                                        </div>


                                        <h3 className="cyberface-title">
                                            {data.title}
                                        </h3>


                                        <p className="cyberface-description">
                                            {data.description ||
                                                `Enhance your NBA 2K14 experience with this custom player cyberface.`}
                                        </p>


                                        <div className="cyberface-meta">

                                            {data.date && (
                                                <span>
                                                    <i className="bx bx-calendar"></i>
                                                    {data.date}
                                                </span>
                                            )}

                                            <span>
                                                <i className="bx bx-download"></i>
                                                {data.downloadUrl?.length || 0} Download Files
                                            </span>

                                        </div>

                                    </div>


                                    {/* ACTIONS */}

                                    <div className="cyberface-card-footer">

                                        <button
                                            className="cyberface-download-btn"
                                            onClick={() => handleDownload(data)}
                                            disabled={!data.downloadUrl?.some(file => file.url)}
                                        >
                                            <i className="bx bx-download"></i>
                                            Download
                                        </button>


                                        <button
                                            className="view-btn-cyberface"
                                            onClick={() => setSelectedCyberface(data)}
                                        >
                                            View Details
                                            <i className="bx bx-right-arrow-alt"></i>
                                        </button>

                                    </div>

                                </article>

                            ))}

                        </div>

                    ) : (

                       

                        <div className="cyberface-empty">

                            <i className="bx bx-search-alt"></i>

                            <h3>No cyberfaces found</h3>

                            <p>
                                We couldn't find any cyberfaces matching
                                your search. Try another player name or category.
                            </p>

                            <button
                                onClick={() => {
                                    setSearchTerm("");
                                    setActiveCategory("All");
                                }}
                            >
                                Clear Filters
                            </button>

                        </div>

                    )}

                </section>


                {/* CYBERFACE MODAL */}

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
