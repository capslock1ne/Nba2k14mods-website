
import {
    FiUsers,
    FiEye,
    FiGlobe,
    FiShield,
    FiAward,
    FiZap,
    FiBookOpen,
    FiArrowRight,
    FiGrid,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import './categories-style/categories.css';

const categories = [
    {
        icon: <FiUsers />,
        title: "Rosters",
        mods: "Team and player updates",
        link: "/Roster",
    },
    
     {
        icon: <FiEye />,
        title: "Cyberfaces",
        mods: "Player face collections",
        link: "/Cyberface",
    },
    {
        icon: <FiGlobe />,
        title: "Courts",
        mods: "Arena and floor updates",
        link: "/Court",
    },
    {
        icon: <FiShield />,
        title: "Jerseys",
        mods: "Uniform collections",
        link: "/Jersey",
    },
    {
        icon: <FiAward />,
        title: "Scoreboards",
        mods: "Broadcast-style graphics",
        link: "/ScoreBoard",
    },
    {
        icon: <FiZap />,
        title: "Shoes",
        mods: "Basketball footwear",
        link: "/Shoes",
    },
    {
        icon: <FiEye />,
        title: "Player Look-up",
        mods: "Search player cyberface IDs",
        link: "/cyberfaceLookup",
    },
    {
        icon: <FiBookOpen />,
        title: "Tutorials",
        mods: "Installation and troubleshooting",
        link: "/Tutorials",
    },
  
];

const Categories = () => {

    return (
        <section className="categories" id="categories">

            <div className="categories-content">

                {/* SECTION HEADER */}
                <div className="categories-header">

                    <p className="section-subtitle">
                        BROWSE BY TYPE
                    </p>

                    <h2 className="section-title">
                        MOD CATEGORIES
                    </h2>

                </div>

                {/* CATEGORY GRID */}
                <div className="categories-grid">

                    {categories.map((item) => (

                        <Link
                            to={item.link}
                            className="category-card"
                            key={item.title}
                        >

                            <div className="category-card-top">

                                <div className="category-icon">
                                    {item.icon}
                                </div>

                                <div className="category-icon-arrow">
                                    <FiArrowRight />
                                </div>

                            </div>

                            <div className="category-card-info">

                                <h3>{item.title}</h3>

                                <span>{item.mods}</span>

                            </div>

                        </Link>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Categories;
