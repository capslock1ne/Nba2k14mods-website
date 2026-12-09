
import React, { useMemo, useState } from "react";
import "../Shoes/data/Shoes.css";
import ShoesData from "../Shoes/data/shoes";
import ShoesModal from "../Shoes/Shoes-modal";
import Credits from "../credits/credit";

const Shoes = () => {
    const [selectedShoes, setSelectedShoes] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Shoes");

    // Generate categories exclusively from ShoesData
    const categories = useMemo(() => {
        const uniqueCategories = [
            ...new Set(
                ShoesData
                    .map((shoe) => shoe.category)
                    .filter(Boolean)
            )
        ];

        return ["All Shoes", ...uniqueCategories];
    }, []);

    // Search and filter shoes
    const filteredShoes = useMemo(() => {
        return ShoesData.filter((shoe) => {
            const search = searchTerm.toLowerCase();

            const matchesSearch = [
                shoe.title,
                shoe.description,
                shoe.category,
                shoe.brand
            ].some((value) =>
                String(value ?? "").toLowerCase().includes(search)
            );

            const matchesCategory =
                activeCategory === "All Shoes" ||
                shoe.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, activeCategory]);

    // Open the first available download link
    const handleDownload = (shoe) => {
        const firstFile = shoe.downloadUrl?.find(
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

    return (
        <div className="shoes-page">

            {/* HERO SECTION */}
            <section className="shoes-hero">

                <div className="shoes-hero-content">

                    <span className="shoes-hero-label">
                        NBA 2K14 MODDING COMMUNITY
                    </span>

                    <h1>
                        Step Up Your Game.
                        <span> Fresh Kicks for Every Player.</span>
                    </h1>

                    <p>
                        Upgrade your players' appearance with custom
                        sneakers, classic basketball shoes, and exclusive
                        footwear collections for NBA 2K14.
                    </p>

                    <a href="#shoes-library" className="shoes-explore-btn">
                        Explore Shoes
                        <i className="bx bx-right-arrow-alt"></i>
                    </a>

                </div>

                <div className="shoes-hero-stats">

                    <div className="shoes-stat">
                        <h2>{ShoesData.length}</h2>
                        <p>Available Shoes</p>
                    </div>

                    <div className="shoes-stat">
                        <h2>{categories.length - 1}</h2>
                        <p>Categories</p>
                    </div>

                    <div className="shoes-stat">
                        <h2>NBA 2K14</h2>
                        <p>Compatible Game</p>
                    </div>

                </div>

            </section>

            {/* SHOES LIBRARY */}
            <section className="shoes-library" id="shoes-library">

                <div className="shoes-library-header">

                    <div>
                        <span className="shoes-section-label">
                            CUSTOM FOOTWEAR COLLECTION
                        </span>

                        <h2>Shoes Library</h2>

                        <p>
                            Discover and download custom basketball shoes
                            for your NBA 2K14 experience.
                        </p>
                    </div>

                    <div className="shoes-search">

                        <i className="bx bx-search"></i>

                        <input
                            type="text"
                            placeholder="Search shoes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                    </div>

                </div>

                {/* CATEGORY FILTERS */}
                <div className="shoes-category-filter">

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

                <div className="shoes-results-info">
                    <p>
                        Showing <strong>{filteredShoes.length}</strong>{" "}
                        {filteredShoes.length === 1 ? "shoe" : "shoes"}
                    </p>
                </div>

                {/* SHOES GRID */}
                {filteredShoes.length > 0 ? (

                    <div className="shoes-grid">

                        {filteredShoes.map((data, index) => (

                            <article
                                className="shoes-card"
                                key={data.id || index}
                            >

                                <div className="shoes-image-wrapper">

                                    <img
                                        src={data.image}
                                        alt={data.title || "NBA 2K14 custom shoes"}
                                        loading="lazy"
                                    />

                                    <span className="shoes-image-label">
                                        NBA 2K14 SHOES
                                    </span>

                                </div>

                                <div className="shoes-info">

                                    <div className="shoes-card-tags">
                                        <span>
                                            {data.category || "Custom Shoes"}
                                        </span>

                                        {data.brand && (
                                            <span>{data.brand}</span>
                                        )}
                                    </div>

                                    <h3 className="shoes-title">
                                        {data.title}
                                    </h3>

                                    <p className="shoes-description">
                                        {data.description ||
                                            "Custom footwear for NBA 2K14."}
                                    </p>

                                    <div className="shoes-card-meta">
                                        <span>
                                            <i className="bx bx-calendar"></i>
                                            {data.date || "Recently Added"}
                                        </span>

                                        <span>
                                            <i className="bx bx-download"></i>
                                            {data.downloadUrl?.length || 0} Files
                                        </span>
                                    </div>

                                </div>

                                <div className="shoes-card-footer">

                                    <button
                                        type="button"
                                        className="shoes-download-btn"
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
                                        className="shoes-view-btn"
                                        onClick={() => setSelectedShoes(data)}
                                    >
                                        View Details
                                    </button>

                                </div>

                            </article>

                        ))}

                    </div>

                ) : (

                    <div className="shoes-empty-state">

                        <i className="bx bx-search-alt"></i>

                        <h3>No Shoes Found</h3>

                        <p>
                            We couldn't find any shoes matching your search.
                            Try another keyword or category.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearchTerm("");
                                setActiveCategory("All Shoes");
                            }}
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </section>

            <Credits />

            {/* SHOES MODAL */}
            {selectedShoes && (
                <ShoesModal
                    shoes={selectedShoes}
                    closeModal={() => setSelectedShoes(null)}
                />
            )}

        </div>
    );
};

export default Shoes;
