
import React, { useMemo, useState } from "react";
import "../Scoreboards/data/scoreboard.css";
import ScoreboardData from "./data/scoreboard";
import ScoreBoardModal from "./Scoreboard-Modal";
import Credits from "../credits/credit";

const ScoreBoard = () => {
    const [selectedScoreboard, setSelectedScoreboard] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Scoreboards");

    // Generate categories from scoreboard data
    const categories = useMemo(() => {
        const uniqueCategories = [
            ...new Set(
                ScoreboardData
                    .map((item) => item.category)
                    .filter(Boolean)
            )
        ];

        return ["All Scoreboards", ...uniqueCategories];
    }, []);

    // Search and category filtering
    const filteredScoreboards = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return ScoreboardData.filter((item) => {
            const matchesSearch = [
                item.title,
                item.description,
                item.category,
                item.brand,
                item.version
            ].some((value) =>
                String(value ?? "").toLowerCase().includes(search)
            );

            const matchesCategory =
                activeCategory === "All Scoreboards" ||
                item.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, activeCategory]);

    // Download first available file
    const handleDownload = (scoreboard) => {
        const firstFile = scoreboard.downloadUrl?.find(
            (file) => file?.url
        );

        if (firstFile) {
            window.open(
                firstFile.url,
                "_blank",
                "noopener,noreferrer"
            );
        }
    };

    const totalDownloads = ScoreboardData.reduce(
        (total, item) =>
            total + (item.downloadUrl?.length || 0),
        0
    );

    return (
        <section className="scoreboard-page">

            {/* HERO SECTION */}
            <div className="scoreboard-hero">

                <div className="scoreboard-hero-content">

                    <span className="scoreboard-hero-label">
                        NBA 2K14 MODDING COMMUNITY
                    </span>

                    <h1>
                        Upgrade Your Broadcast.
                        <span> Experience Every Game in Style.</span>
                    </h1>

                    <p>
                        Give your NBA 2K14 experience a fresh look with
                        updated scoreboards, realistic in-game graphics,
                        and custom broadcast designs.
                    </p>

                    <a
                        href="#scoreboard-library"
                        className="scoreboard-explore-btn"
                    >
                        Explore Scoreboards
                        <i className="bx bx-right-arrow-alt"></i>
                    </a>

                    {/* STATISTICS */}
                    <div className="scoreboard-hero-stats">

                        <div className="scoreboard-stat">
                            <h3>{ScoreboardData.length}</h3>
                            <span>Scoreboards</span>
                        </div>

                        <div className="scoreboard-stat-divider"></div>

                        <div className="scoreboard-stat">
                            <h3>{categories.length - 1}</h3>
                            <span>Categories</span>
                        </div>

                        <div className="scoreboard-stat-divider"></div>

                        <div className="scoreboard-stat">
                            <h3>{totalDownloads}</h3>
                            <span>Download Files</span>
                        </div>

                    </div>

                </div>

            </div>

            {/* SCOREBOARD LIBRARY */}
            <div
                className="scoreboard-library"
                id="scoreboard-library"
            >

                <div className="scoreboard-library-header">

                    <div className="scoreboard-library-heading">

                        <span className="scoreboard-section-label">
                            BROADCAST GRAPHICS COLLECTION
                        </span>

                        <h2>Scoreboard Library</h2>

                        <p>
                            Discover and download custom NBA 2K14
                            scoreboards to enhance your in-game
                            presentation and broadcast experience.
                        </p>

                        {/* SEARCH BAR */}
                        <div className="scoreboard-search">

                            <i className="bx bx-search"></i>

                            <input
                                type="text"
                                placeholder="Search scoreboards..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />

                        </div>

                    </div>

                </div>

                {/* CATEGORY FILTERS */}
                <div className="scoreboard-filters">

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={`scoreboard-filter-btn ${
                                activeCategory === category
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>

                {/* RESULTS COUNT */}
                <div className="scoreboard-results-info">
                    <span>
                        Showing <strong>{filteredScoreboards.length}</strong>{" "}
                        of <strong>{ScoreboardData.length}</strong> scoreboards
                    </span>
                </div>

                {/* SCOREBOARD GRID */}
                {filteredScoreboards.length > 0 ? (

                    <div className="scoreboard-grid">

                        {filteredScoreboards.map((data, index) => (

                            <article
                                className="scoreboard-card"
                                key={data.id ?? data.title ?? index}
                            >

                                {/* IMAGE */}
                                <div className="scoreboard-card-image">

                                    <img
                                        src={data.image}
                                        alt={data.title || "Scoreboard preview"}
                                        loading="lazy"
                                    />

                                    <span className="scoreboard-card-label">
                                        NBA 2K14 SCOREBOARD
                                    </span>

                                </div>

                                {/* CONTENT */}
                                <div className="scoreboard-card-content">

                                    <div className="scoreboard-card-tags">

                                        {data.category && (
                                            <span className="scoreboard-category">
                                                {data.category}
                                            </span>
                                        )}

                                        {data.version && (
                                            <span className="scoreboard-version">
                                                {data.version}
                                            </span>
                                        )}

                                    </div>

                                    <h3>{data.title}</h3>

                                    <p className="scoreboard-card-description">
                                        {data.description}
                                    </p>

                                    {/* METADATA */}
                                    <div className="scoreboard-card-meta">

                                        <span>
                                            <i className="bx bx-calendar"></i>
                                            {data.date}
                                        </span>

                                        <span>
                                            <i className="bx bx-download"></i>
                                            {data.downloadUrl?.length || 0} Files
                                        </span>

                                    </div>

                                </div>

                                {/* FOOTER */}
                                <div className="scoreboard-card-footer">

                                    <button
                                        type="button"
                                        className="scoreboard-download-btn"
                                        onClick={() => handleDownload(data)}
                                        disabled={
                                            !data.downloadUrl?.some(
                                                (file) => file?.url
                                            )
                                        }
                                    >
                                        <i className="bx bx-download"></i>
                                        Download
                                    </button>

                                    <button
                                        type="button"
                                        className="scoreboard-view-btn"
                                        onClick={() =>
                                            setSelectedScoreboard(data)
                                        }
                                    >
                                        View Details
                                        <i className="bx bx-right-arrow-alt"></i>
                                    </button>

                                </div>

                            </article>

                        ))}

                    </div>

                ) : (

                    /* EMPTY STATE */
                    <div className="scoreboard-empty-state">

                        <i className="bx bx-search-alt"></i>

                        <h3>No Scoreboards Found</h3>

                        <p>
                            We couldn't find any scoreboards matching
                            your search. Try another keyword or category.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearchTerm("");
                                setActiveCategory("All Scoreboards");
                            }}
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </div>

            <Credits />

            {/* SCOREBOARD MODAL */}
            {selectedScoreboard && (

                <ScoreBoardModal
                    scoreboard={selectedScoreboard}
                    closeModal={() => setSelectedScoreboard(null)}
                />

            )}

        </section>
    );
};

export default ScoreBoard;
