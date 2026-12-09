
import React, { useMemo, useState } from "react";
import "./jersey.css";
import JerseyData from "./data/jerseys";
import JerseyModal from "./jersey-modal";
import Credits from "../credits/credit";

const Jersey = () => {
    const [selectedJersey, setSelectedJersey] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Jerseys");

    // Generate categories from jersey data
    const categories = useMemo(() => {
        const uniqueCategories = [
            ...new Set(
                JerseyData
                    .map((jersey) => jersey.category)
                    .filter(Boolean)
            )
        ];

        return ["All Jerseys", ...uniqueCategories];
    }, []);

    // Search and category filtering
    const filteredJerseys = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return JerseyData.filter((jersey) => {
            const matchesSearch = [
                jersey.title,
                jersey.description,
                jersey.category,
                jersey.brand,
                jersey.edition
            ].some((value) =>
                String(value ?? "").toLowerCase().includes(search)
            );

            const matchesCategory =
                activeCategory === "All Jerseys" ||
                jersey.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, activeCategory]);

    // Download first available file
    const handleDownload = (jersey) => {
        const firstFile = jersey.downloadUrl?.find(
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

    const totalDownloads = JerseyData.reduce(
        (total, jersey) =>
            total + (jersey.downloadUrl?.length || 0),
        0
    );

    return (
        <>
            <div className="jersey-page">

                {/* HERO SECTION */}
                <section className="jersey-hero">
                    <div className="jersey-hero-content">

                        <span className="jersey-hero-label">
                            NBA 2K14 MODDING COMMUNITY
                        </span>

                        <h1>
                            Represent Your Team.
                            <span> Fresh Jerseys for Every Season.</span>
                        </h1>

                        <p>
                            Upgrade your NBA 2K14 experience with custom
                            NBA jerseys, City Editions, Classic Editions,
                            Statement Editions, and community designs.
                        </p>

                        <a
                            href="#jersey-library"
                            className="jersey-explore-btn"
                        >
                            Explore Jerseys
                            <i className="bx bx-right-arrow-alt"></i>
                        </a>

                        <div className="jersey-hero-stats">

                            <div className="jersey-stat">
                                <h3>{JerseyData.length}</h3>
                                <span>Jerseys</span>
                            </div>

                            <div className="jersey-stat-divider"></div>

                            <div className="jersey-stat">
                                <h3>{categories.length - 1}</h3>
                                <span>Categories</span>
                            </div>

                            <div className="jersey-stat-divider"></div>

                            <div className="jersey-stat">
                                <h3>{totalDownloads}</h3>
                                <span>Download Files</span>
                            </div>

                        </div>
                    </div>
                </section>

                {/* JERSEY LIBRARY */}
                <section
                    className="jersey-library"
                    id="jersey-library"
                >

                    <div className="jersey-library-header">

                        <div className="jersey-library-heading">

                            <span className="jersey-section-label">
                                NBA UNIFORM COLLECTION
                            </span>

                            <h2>Jersey Library</h2>

                            <p>
                                Explore and download custom NBA 2K14 jerseys
                                to give your favorite teams a fresh look.
                            </p>

                            {/* SEARCH BAR */}
                            <div className="jersey-search">
                                <i className="bx bx-search"></i>

                                <input
                                    type="text"
                                    placeholder="Search jerseys..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                />
                            </div>

                        </div>

                    </div>

                    {/* CATEGORY FILTERS */}
                    <div className="jersey-filters">

                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={`jersey-filter-btn ${
                                    activeCategory === category
                                        ? "active"
                                        : ""
                                }`}
                                onClick={() =>
                                    setActiveCategory(category)
                                }
                            >
                                {category}
                            </button>
                        ))}

                    </div>

                    {/* RESULTS COUNT */}
                    <div className="jersey-results-info">
                        <span>
                            Showing <strong>{filteredJerseys.length}</strong>{" "}
                            of <strong>{JerseyData.length}</strong> jerseys
                        </span>
                    </div>

                    {/* JERSEY GRID */}
                    {filteredJerseys.length > 0 ? (

                        <div className="jersey-grid">

                            {filteredJerseys.map((data) => (

                                <div className="jersey-card" key={data.id}>

                                    <div className="jersey-card-image">

                                        <img
                                            src={data.image}
                                            alt={data.title}
                                            loading="lazy"
                                        />

                                        <span className="jersey-card-label">
                                            NBA 2K14 JERSEY
                                        </span>

                                    </div>

                                    <div className="jersey-card-content">

                                        <div className="jersey-card-tags">

                                            {data.category && (
                                                <span className="jersey-category">
                                                    {data.category}
                                                </span>
                                            )}

                                            {data.edition && (
                                                <span className="jersey-edition">
                                                    {data.edition}
                                                </span>
                                            )}

                                        </div>

                                        <h3>{data.title}</h3>

                                        <p className="jersey-card-description">
                                            {data.description}
                                        </p>

                                        <div className="jersey-card-meta">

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

                                    <div className="jersey-card-footer">

                                        <button
                                            type="button"
                                            className="jersey-download-btn"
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
                                            className="jersey-view-btn"
                                            onClick={() =>
                                                setSelectedJersey(data)
                                            }
                                        >
                                            View Details
                                            <i className="bx bx-right-arrow-alt"></i>
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        /* EMPTY STATE */
                        <div className="jersey-empty-state">

                            <i className="bx bx-search-alt"></i>

                            <h3>No Jerseys Found</h3>

                            <p>
                                We couldn't find any jerseys matching your
                                search. Try another keyword or category.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    setActiveCategory("All Jerseys");
                                }}
                            >
                                Clear Filters
                            </button>

                        </div>

                    )}

                </section>

                {/* MODAL */}
                {selectedJersey && (
                    <JerseyModal
                        closeModal={() => setSelectedJersey(null)}
                        jersey={selectedJersey}
                    />
                )}

                <Credits />

            </div>
        </>
    );
};

export default Jersey;
