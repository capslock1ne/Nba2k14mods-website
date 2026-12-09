
import React, { useMemo, useState } from "react";
import rosterData from "./data/roster";
import "./roster-style/roster.css";
import RosterModal from "./roster-modal";
import Credits from "../credits/credit";

const Roster = () => {
    const [selectedRoster, setSelectedRoster] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Rosters");

    // Categories are generated exclusively from rosterData.
    const categories = useMemo(() => [
        "All Rosters",
        ...new Set(
            rosterData
                .map((roster) => roster.category)
                .filter(Boolean)
        )
    ], []);

    // Search and category filtering.
    const filteredRosters = useMemo(() => {
        return rosterData.filter((roster) => {
            const search = searchTerm.toLowerCase();

            const matchesSearch = [
                roster.title,
                roster.description,
                roster.category
            ].some((value) =>
                value?.toLowerCase().includes(search)
            );

            const matchesCategory =
                activeCategory === "All Rosters" ||
                roster.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, activeCategory]);

    // Open the first valid download link.
    const handleDownload = (roster) => {
        const firstFile = roster.downloadUrl?.find(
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
        <section className="roster">
            <div className="roster-container">

                {/* HERO SECTION */}
                <section className="roster-hero">

                    <div className="roster-hero-content">
                        <span className="roster-label">
                            NBA 2K14 MODDING COMMUNITY
                        </span>

                        <h1>
                            Build Your Ultimate
                            <span> NBA Experience.</span>
                        </h1>

                        <p>
                            Discover updated NBA team rosters, realistic
                            player ratings, accurate lineups, and custom
                            roster updates created for NBA 2K14.
                        </p>

                        <a
                            href="#roster-library"
                            className="roster-explore-btn"
                        >
                            <i className="bx bx-basketball"></i>
                            Explore Rosters
                        </a>
                    </div>

                    <div className="roster-hero-bottom">

                        <div className="roster-hero-stat">
                            <i className="bx bx-group"></i>
                            <div>
                                <h3>{rosterData.length.toLocaleString()}</h3>
                                <span>Available Rosters</span>
                            </div>
                        </div>

                        <div className="roster-hero-stat">
                            <i className="bx bx-category"></i>
                            <div>
                                <h3>{categories.length - 1}</h3>
                                <span>Roster Categories</span>
                            </div>
                        </div>

                        <div className="roster-hero-stat">
                            <i className="bx bx-game"></i>
                            <div>
                                <h3>NBA 2K14</h3>
                                <span>Supported Game</span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* ROSTER LIBRARY */}
                <section className="roster-library" id="roster-library">

                    <div className="roster-section-header">
                        <div>
                            <span className="roster-label">
                                EXPLORE THE COLLECTION
                            </span>

                            <h2>Roster Library</h2>

                            <p>
                                Find and download roster updates
                                for your NBA 2K14 experience.
                            </p>
                        </div>

                        <span className="roster-results">
                            {filteredRosters.length} Rosters Found
                        </span>
                    </div>

                    {/* SEARCH */}
                    <div className="roster-search-wrapper">
                        <div className="roster-search">
                            <i className="bx bx-search"></i>

                            <input
                                type="text"
                                placeholder="Search rosters..."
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
                    <div className="roster-categories">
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

                    {/* ROSTER GRID */}
                    {filteredRosters.length > 0 ? (
                        <div className="roster-grid">

                            {filteredRosters.map((data, index) => (
                                <article
                                    className="roster-card"
                                    key={data.id ?? index}
                                >

                                    <div className="roster-image-wrapper">
                                        <img
                                            src={data.image}
                                            alt={`${data.title} roster`}
                                            loading="lazy"
                                        />

                                        <span className="roster-image-label">
                                            <i className="bx bx-game"></i>
                                            NBA 2K14 Roster
                                        </span>
                                    </div>

                                    <div className="roster-info">

                                        <div className="roster-card-tags">
                                            <span className="roster-tag">
                                                {data.category || "Custom Roster"}
                                            </span>
                                        </div>

                                        <h3 className="roster-title">
                                            {data.title}
                                        </h3>

                                        <p className="roster-description">
                                            {data.description ||
                                                "Custom roster update for NBA 2K14."}
                                        </p>

                                        <div className="roster-meta">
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

                                    <div className="roster-card-footer">

                                        <button
                                            type="button"
                                            className="roster-download-btn"
                                            onClick={() => handleDownload(data)}
                                            disabled={!data.downloadUrl?.some(file => file.url)}
                                        >
                                            <i className="bx bx-download"></i>
                                            Download
                                        </button>

                                        <button
                                            type="button"
                                            className="view-btn-roster"
                                            onClick={() => setSelectedRoster(data)}
                                        >
                                            View Details
                                        </button>

                                    </div>

                                </article>
                            ))}

                        </div>
                    ) : (
                        <div className="roster-empty">
                            <i className="bx bx-search-alt"></i>

                            <h3>No Rosters Found</h3>

                            <p>
                                We couldn't find any rosters matching your
                                search. Try another keyword or category.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    setActiveCategory("All Rosters");
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                </section>

                {/* MODAL */}
                {selectedRoster && (
                    <RosterModal
                        roster={selectedRoster}
                        closeModal={() => setSelectedRoster(null)}
                    />
                )}

            </div>

            <Credits />
        </section>
    );
};

export default Roster;
