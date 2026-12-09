
import React, { useMemo, useState } from "react";
import "./court.css";
import courtData from "./data/court";
import Courtmodal from "./court-modal";
import Credits from "../credits/credit";

const Court = () => {
    const [selectedCourt, setSelectedCourt] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Courts");

    // Only generate categories from the court data.
    const categories = useMemo(() => [
        "All Courts",
        ...new Set(
            courtData
                .map((court) => court.category)
                .filter(Boolean)
        )
    ], []);

    const filteredCourts = useMemo(() => {
        return courtData.filter((court) => {
            const search = searchTerm.toLowerCase();

            const matchesSearch = [
                court.title,
                court.titleTwo,
                court.description,
                court.category
            ].some((value) =>
                value?.toLowerCase().includes(search)
            );

            const matchesCategory =
                activeCategory === "All Courts" ||
                court.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, activeCategory]);

    const handleDownload = (court) => {
        const firstFile = court.downloadUrl?.find(
            (file) => file.url
        );

        if (firstFile) {
            window.open(
                firstFile.url,
                "_blank",
                "noopener,noreferrer"
            );
        }
    };

    return (
        <main className="court">
            <div className="court-container">

                {/* HERO SECTION */}
                <section className="court-hero">

                    <div className="court-hero-content">
                        <span className="court-label">
                            NBA 2K14 MODDING COMMUNITY
                        </span>

                        <h1>
                            Take the Game to
                            <span> Another Court.</span>
                        </h1>

                        <p>
                            Explore custom NBA arenas, updated team courts,
                            realistic floor designs, and community-created
                            basketball environments for NBA 2K14.
                        </p>

                        <a
                            href="#court-library"
                            className="court-explore-btn"
                        >
                            <i className="bx bx-basketball"></i>
                            Explore Courts
                        </a>
                    </div>

                    <div className="court-hero-bottom">

                        <div className="court-hero-stat">
                            <i className="bx bx-basketball"></i>
                            <div>
                                <h3>{courtData.length.toLocaleString()}</h3>
                                <span>Available Courts</span>
                            </div>
                        </div>

                        <div className="court-hero-stat">
                            <i className="bx bx-category"></i>
                            <div>
                                <h3>{categories.length - 1}</h3>
                                <span>Court Categories</span>
                            </div>
                        </div>

                        <div className="court-hero-stat">
                            <i className="bx bx-game"></i>
                            <div>
                                <h3>NBA 2K14</h3>
                                <span>Supported Game</span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* COURT LIBRARY */}
                <section className="court-library" id="court-library">

                    <div className="court-section-header">
                        <div>
                            <span className="court-label">
                                EXPLORE THE COLLECTION
                            </span>

                            <h2>Court Library</h2>

                            <p>
                                Discover and download custom courts
                                created for NBA 2K14.
                            </p>
                        </div>

                        <span className="court-results">
                            {filteredCourts.length} Courts Found
                        </span>
                    </div>

                    {/* SEARCH */}
                    <div className="court-search-wrapper">
                        <div className="court-search">
                            <i className="bx bx-search"></i>

                            <input
                                type="text"
                                placeholder="Search courts..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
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
                    <div className="court-categories">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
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

                    {/* COURT GRID */}
                    {filteredCourts.length > 0 ? (
                        <div className="court-grid">
                            {filteredCourts.map((data, index) => (
                                <article
                                    className="court-card"
                                    key={data.id ?? index}
                                >
                                    <div className="court-image-wrapper">
                                        <img
                                            src={data.image}
                                            alt={data.titleTwo || data.title || "NBA 2K14 court"}
                                            loading="lazy"
                                        />

                                        <span className="court-image-label">
                                            <i className="bx bx-basketball"></i>
                                            NBA 2K14 Court
                                        </span>
                                    </div>

                                    <div className="court-info">

                                        <div className="court-card-tags">
                                            <span className="court-tag">
                                                {data.category || "Custom Court"}
                                            </span>
                                        </div>

                                        <h3 className="court-title">
                                            {data.titleTwo || data.title}
                                        </h3>

                                        <p className="court-description">
                                            {data.description ||
                                                "Custom court modification for NBA 2K14."}
                                        </p>

                                        <div className="court-meta">
                                            <span>
                                                <i className="bx bx-calendar"></i>
                                                {data.date || "Date unavailable"}
                                            </span>

                                            <span>
                                                <i className="bx bx-download"></i>
                                                {data.downloadUrl?.length || 0} Download Files
                                            </span>
                                        </div>

                                    </div>

                                    <div className="court-card-footer">

                                        <button
                                            type="button"
                                            className="court-download-btn"
                                            onClick={() => handleDownload(data)}
                                            disabled={!data.downloadUrl?.some(file => file.url)}
                                        >
                                            <i className="bx bx-download"></i>
                                            Download
                                        </button>

                                        <button
                                            type="button"
                                            className="view-btn-court"
                                            onClick={() => setSelectedCourt(data)}
                                        >
                                            View Details
                                        </button>

                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="court-empty">
                            <i className="bx bx-search-alt"></i>
                            <h3>No Courts Found</h3>
                            <p>
                                We couldn't find any courts matching your search.
                                Try another keyword or category.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    setActiveCategory("All Courts");
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                </section>

                {/* MODAL */}
                {selectedCourt && (
                    <Courtmodal
                        court={selectedCourt}
                        closeModal={() => setSelectedCourt(null)}
                    />
                )}

            </div>

            <Credits />
        </main>
    );
};

export default Court;
