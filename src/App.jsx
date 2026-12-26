
import Navbar from "./components/navbar";
import Home from "./pages/home";
import About from "./pages/About/about";

import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import CyberfaceLookUp from "./cyberface-lookup/cyberface-look-up";
import Cyberface from "./components/Cyberface/Cyberface";
import Roster from "./components/Roster/Roster";
import Categories from "./components/mod-categories";
import Court from "./components/Court-file/Court";
import ScoreBoard from "./components/Scoreboards/Scoreboard";
import Shoes from "./components/Shoes/Shoes";
import Jersey from "./components/Jerseys/jersey";
import Footer from "./components/footer";
import TutorialsGuide from "./pages/TutorialPage/tutorials";
import Community from "./pages/Community/community";
import Download2K14 from "./components/DownloadNba2k14/download";

import "./main.css";

// Scroll to the top when navigating between pages.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, [pathname]);

  return null;
}

// Update the page title and meta description based on the current route.
function PageMetadata() {
  const { pathname } = useLocation();

  const pageData = {
    "/": {
      title: "NBA 2K14 Mods | 2K14MODS Community",
      description:
        "Explore NBA 2K14 PC mods, including rosters, cyberfaces, courts, jerseys, shoes, scoreboards, and modding tutorials.",
    },

    "/download": {
      title: "NBA 2K14 Setup | 2K14MODS",
      description:
        "Learn how to prepare your NBA 2K14 PC game before installing community modifications.",
    },

    "/roster": {
      title: "NBA 2K14 Rosters | 2K14MODS",
      description:
        "Browse community-created NBA 2K14 roster updates and player collections.",
    },

    "/cyberface": {
      title: "NBA 2K14 Cyberfaces | 2K14MODS",
      description:
        "Explore NBA 2K14 player cyberfaces and community-created appearance modifications.",
    },

    "/court": {
      title: "NBA 2K14 Courts | 2K14MODS",
      description:
        "Browse NBA 2K14 custom courts and arena graphics modifications.",
    },

    "/jersey": {
      title: "NBA 2K14 Jerseys | 2K14MODS",
      description:
        "Explore community-created NBA 2K14 jersey and uniform modifications.",
    },

    "/shoes": {
      title: "NBA 2K14 Shoes | 2K14MODS",
      description:
        "Browse custom basketball footwear modifications for NBA 2K14.",
    },

    "/scoreboard": {
      title: "NBA 2K14 Scoreboards | 2K14MODS",
      description:
        "Explore custom NBA 2K14 scoreboard and broadcast graphics modifications.",
    },

    "/tutorials": {
      title: "NBA 2K14 Modding Tutorials | 2K14MODS",
      description:
        "Find NBA 2K14 mod installation guides, tutorials, and troubleshooting resources.",
    },

    "/about": {
      title: "About 2K14MODS",
      description:
        "Learn about the 2K14MODS community and its NBA 2K14 modding resources.",
    },

    "/community": {
      title: "NBA 2K14 Modding Community | 2K14MODS",
      description:
        "Discover the 2K14MODS community and connect with NBA 2K14 modding enthusiasts.",
    },

    "/cyberfacelookup": {
      title: "NBA 2K14 Cyberface Lookup | 2K14MODS",
      description:
        "Search NBA 2K14 player cyberface IDs using the player lookup resource.",
    },

    "/categories": {
      title: "NBA 2K14 Mod Categories | 2K14MODS",
      description:
        "Browse NBA 2K14 mod categories, including rosters, cyberfaces, courts, jerseys, shoes, and more.",
    },
  };

  const currentPage = pageData[pathname.toLowerCase()] || {
    title: "Page Not Found | 2K14MODS",
    description:
      "The requested page could not be found. Explore NBA 2K14 mods and tutorials.",
  };

  useEffect(() => {
    document.title = currentPage.title;

    let description = document.querySelector(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.setAttribute("content", currentPage.description);
  }, [currentPage.title, currentPage.description]);

  return null;
}

// Fallback page for invalid routes.
function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist or may have been moved.
          Explore our NBA 2K14 mods and tutorials instead.
        </p>

        <a href="/" className="not-found-home">
          Back to Homepage
        </a>
      </div>
    </main>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <PageMetadata />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/download" element={<Download2K14 />} />

        <Route path="/Tutorials" element={<TutorialsGuide />} />

        <Route path="/Roster" element={<Roster />} />

        <Route path="/Court" element={<Court />} />

        <Route path="/Jersey" element={<Jersey />} />

        <Route path="/Shoes" element={<Shoes />} />

        <Route path="/ScoreBoard" element={<ScoreBoard />} />

        <Route path="/categories" element={<Categories />} />

        <Route
          path="/cyberfaceLookup"
          element={<CyberfaceLookUp />}
        />

        <Route path="/cyberface" element={<Cyberface />} />

        <Route path="/community" element={<Community />} />

        <Route path="/about" element={<About />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
