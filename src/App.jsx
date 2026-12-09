
import Navbar from "./components/navbar";
import Home from "./pages/home";
import About from "./pages/About/about";
import Nba2k14 from "./pages/NBA2K14";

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
      behavior: "instant",
    });
  }, [pathname]);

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
