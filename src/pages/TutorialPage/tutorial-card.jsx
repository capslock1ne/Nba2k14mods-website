
import React, { useMemo, useState } from "react";
import { tutorials } from "./data/tutorial.js";
import ViewModal from "../TutorialPage/modal.jsx";
import Credits from "../../components/credits/credit.jsx";
import "./tutorial-style/tutorial.css";

const TutorialCard = () => {

    const [showModal, setShowModal] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = useMemo(() => {
        return [
            "All",
            ...new Set(
                tutorials.map(item => item.category).filter(Boolean)
            )
        ];
    }, []);

    const filteredTutorials = useMemo(() => {
        return tutorials.filter(item => {

            const search = searchTerm.toLowerCase();

            const matchesSearch = [
                item.title,
                item.mod,
                item.description,
                item.category,
                ...(item.inclusion || []),
                ...(item.requirements || [])
            ]
                .filter(Boolean)
                .some(value => value.toLowerCase().includes(search));

            const matchesCategory =
                activeCategory === "All" ||
                item.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, activeCategory]);

    return (

        <div className="tutorial">

            <div className="tutorial-container">

                {/* HERO SECTION */}

                <section className="tutorial-hero">

                    <div className="tutorial-hero-content">

                        <span className="tutorial-label">
                            2K14MODS LEARNING CENTER
                        </span>

                        <h1>
                            Master Your Game.
                            <span> One Tutorial at a Time.</span>
                        </h1>

                        <p>
                            Learn how to install, customize, and create
                            NBA 2K14 mods with our collection of video
                            tutorials and step-by-step guides.
                        </p>

                        <a href="#tutorial-library" className="tutorial-explore-btn">
                            Explore Tutorials
                            <i className="bx bx-right-arrow-alt"></i>
                        </a>

                    </div>

                    <div className="tutorial-hero-bottom">

                        <div className="tutorial-hero-stat">
                            <i className="bx bx-play-circle"></i>
                            <div>
                                <h3>{tutorials.length}</h3>
                                <span>Published Guides</span>
                            </div>
                        </div>

                        <div className="tutorial-hero-stat">
                            <i className="bx bx-category"></i>
                            <div>
                                <h3>{categories.length - 1}</h3>
                                <span>Categories</span>
                            </div>
                        </div>

                        <div className="tutorial-hero-stat">
                            <i className="bx bx-game"></i>
                            <div>
                                <h3>NBA 2K14</h3>
                                <span>Modding Guides</span>
                            </div>
                        </div>

                    </div>

                </section>


                {/* TUTORIAL LIBRARY */}

                <section className="tutorial-library" id="tutorial-library">

                    <div className="tutorial-section-header">

                        <div>
                            <span className="tutorial-label">
                                LEARN SOMETHING NEW
                            </span>

                            <h2>Tutorial Library</h2>

                            <p>
                                Discover helpful guides and tutorials
                                to improve your NBA 2K14 experience.
                            </p>
                        </div>

                        <span className="tutorial-results">
                            {filteredTutorials.length} tutorials found
                        </span>

                    </div>


                    {/* SEARCH */}

                    <div className="tutorial-search-wrapper">

                        <div className="tutorial-search">

                            <i className="bx bx-search"></i>

                            <input
                                type="search"
                                placeholder="Search tutorials, mods, or topics..."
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


                    {/* CATEGORY FILTER */}

                    <div className="tutorial-categories">

                        {categories.map(category => (

                            <button
                                key={category}
                                className={
                                    activeCategory === category ? "active" : ""
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>

                        ))}

                    </div>


                    {/* TUTORIAL CARDS */}

                    {filteredTutorials.length > 0 ? (

                        <div className="tutorial-grid">

                            {filteredTutorials.map((item, index) => (

                                <article
                                    className="tutorial-card"
                                    key={item.id || item.title || index}
                                >

                                    <div className="tutorial-image-wrapper">

                                        <img
                                            src={item.image}
                                            alt={`${item.title} tutorial`}
                                            loading="lazy"
                                        />

                                        <span className="tutorial-image-play">
                                            <i className="bx bx-play"></i>
                                        </span>

                                        {item.duration && (
                                            <span className="tutorial-duration">
                                                {item.duration}
                                            </span>
                                        )}

                                    </div>


                                    <div className="tutorial-info">

                                        <div className="tutorial-card-tags">

                                            <span className="tutorial-tag">
                                                {item.category || "General"}
                                            </span>

                                            {item.difficulty && (
                                                <span className="tutorial-level">
                                                    {item.difficulty}
                                                </span>
                                            )}

                                        </div>

                                        <h3 className="tutorial-card-title">
                                            {item.title}
                                        </h3>

                                        <p className="tutorial-description">
                                            {item.description ||
                                                `Learn more about ${item.mod || "NBA 2K14 modding"} with this tutorial.`}
                                        </p>

                                        <div className="tutorial-card-meta">

                                            <span>
                                                <i className="bx bx-package"></i>
                                                {item.mod || "NBA 2K14"}
                                            </span>

                                            {item.date && (
                                                <span>
                                                    <i className="bx bx-calendar"></i>
                                                    {item.date}
                                                </span>
                                            )}

                                        </div>

                                    </div>


                                    <div className="view-btn-footer">

                                        {(item.watchUrl || item.youtube) ? (
                                            <a
                                                href={item.watchUrl || item.youtube}
                                                className="watch-tutorial-btn"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <i className="bx bx-play"></i>
                                                Watch Video
                                            </a>
                                        ) : (
                                            <button
                                                type="button"
                                                className="watch-tutorial-btn"
                                                onClick={() => setShowModal(item)}
                                            >
                                                <i className="bx bx-book-open"></i>
                                                Read Guide
                                            </button>
                                        )}

                                        <button
                                            type="button"
                                            className="view-btn"
                                            onClick={() => setShowModal(item)}
                                        >
                                            View Details
                                            <i className="bx bx-right-arrow-alt"></i>
                                        </button>

                                    </div>

                                </article>

                            ))}

                        </div>

                    ) : (

                        <div className="tutorial-empty">

                            <i className="bx bx-search-alt"></i>

                            <h3>No tutorials found</h3>

                            <p>
                                We couldn't find any tutorials matching
                                your search. Try another keyword or category.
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


                {/* MODAL */}

                {showModal && (
                    <ViewModal
                        tutorial={showModal}
                        closeModal={() => setShowModal(null)}
                    />
                )}

                <Credits />

            </div>

        </div>

    );

};

export default TutorialCard;
