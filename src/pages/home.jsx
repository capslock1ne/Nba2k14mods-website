
import React from "react";
import { FiDownload, FiEye } from "react-icons/fi";
import Categories from "../components/mod-categories";
import LatestUpload from "../components/latest-upload";
import Download2K14 from "../components/DownloadNba2k14/download";

const Home = () => {
  return (
    <>
      <section className="home">
        <div className="home-container">

          <h1>
            NBA 2K14 <span className="gradient-text">MODDING</span> COMMUNITY
          </h1>

          <p>
            Explore community-made NBA 2K14 PC modifications, including roster
            updates, player cyberfaces, courts, jerseys, shoes, scoreboards,
            and practical modding guides.
          </p>

          <div className="center-buttons">

            <a href="#categories" className="browse-btn">
              <FiEye className="btn-icon" />
              Browse Mod
            </a>

            <a href="/community" className="community-btn">
              <FiDownload className="btn-icon" />
              Join Community
            </a>

          </div>
        </div>
      </section>

      <Download2K14 />

      <Categories />

      <section className="home-editorial" aria-labelledby="home-editorial-title">
        <div className="home-editorial-inner">
          <div className="home-editorial-heading">
            <span className="home-editorial-kicker">THE 2K14 MODDING GUIDE</span>
            <h2 id="home-editorial-title">Make NBA 2K14 Your Own</h2>
            <p>
              NBA 2K14 modding lets PC players customize the game beyond its
              original presentation. Community-made files can update player
              appearances, team rosters, uniforms, arenas, footwear, and
              broadcast graphics. Each type of mod changes a different part
              of the game, so checking the file details before installing is
              an important first step.
            </p>
          </div>

          <div className="home-editorial-grid">
            <article className="home-editorial-card">
              <span className="home-editorial-number">01</span>
              <h3>Choose the right mod</h3>
              <p>
                Start with the category you want to customize. Rosters change
                player and team data, cyberfaces change player appearances,
                while courts and jerseys focus on the game's visual details.
              </p>
            </article>

            <article className="home-editorial-card">
              <span className="home-editorial-number">02</span>
              <h3>Check before installing</h3>
              <p>
                Read each listing for its supported game version, file format,
                included content, creator credits, and any installation notes.
                Not every mod is compatible with every other mod.
              </p>
            </article>

            <article className="home-editorial-card">
              <span className="home-editorial-number">03</span>
              <h3>Protect your game files</h3>
              <p>
                Keep a clean backup of your original files and save data before
                replacing anything. Install one package at a time and test the
                game so you can identify the source of a problem.
              </p>
            </article>
          </div>

          <p className="home-editorial-note">
            2K14MODS is an independent fan-made modding resource. Mods are
            community creations, and their availability and compatibility can
            vary by creator and release.
          </p>
        </div>
      </section>

      <LatestUpload />
    </>
  );
};

export default Home;
