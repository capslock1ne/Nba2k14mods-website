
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
import { ModLinks, ModPage } from "./pages/Mods/mods";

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

import { SITE, setTag } from "./seo";
import { pageData } from "./page-data";

// Update the page title and meta description based on the current route.
function PageMetadata() {
  const { pathname } = useLocation();


  const currentPage = pageData[pathname.toLowerCase().replace(/(.)\/$/, "$1")] || {
    title: "Page Not Found | 2K14MODS",
    description:
      "The requested page could not be found. Explore NBA 2K14 mods and tutorials.",
  };

  useEffect(() => {
    const path = pathname.toLowerCase().replace(/(.)\/$/, "$1");
    setTag("link", "rel", "canonical", "href", `${SITE}${path}`);
    // Mod pages set their own title and description.
    if (path.startsWith("/mods/")) return;
    setTag("meta", "name", "robots", "content", pageData[path] ? "index, follow" : "noindex");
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
  }, [pathname, currentPage.title, currentPage.description]);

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

        <Route path="/Roster" element={<><Roster /><ModLinks category="rosters" /></>} />

        <Route path="/Court" element={<><Court /><ModLinks category="courts" /></>} />

        <Route path="/Jersey" element={<><Jersey /><ModLinks category="jerseys" /></>} />

        <Route path="/Shoes" element={<><Shoes /><ModLinks category="shoes" /></>} />

        <Route path="/ScoreBoard" element={<><ScoreBoard /><ModLinks category="scoreboards" /></>} />

        <Route path="/categories" element={<Categories />} />

        <Route
          path="/cyberfaceLookup"
          element={<CyberfaceLookUp />}
        />

        <Route path="/cyberface" element={<><Cyberface /><ModLinks category="cyberfaces" /></>} />

        <Route path="/community" element={<Community />} />

        <Route path="/about" element={<About />} />

        <Route path="/mods/:category/:id" element={<ModPage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
