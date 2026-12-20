
import React from "react";
import "../DownloadNba2k14/assets/download.css";

import arrowLeft from "../DownloadNba2k14/assets/arrowLeft.png";
import arrowRight from "../DownloadNba2k14/assets/arrowRight.png";
import downloadIcon from "./assets/downloadIcon.png";

const Download = () => {
    return (
        <section className="download-nba-2k14">

            {/* RIGHT ARROW */}
            <div className="side-arrow right-arrow" aria-hidden="true">
                <img src={arrowRight} alt="" />
            </div>

            {/* MAIN CONTAINER */}
            <div className="container">

                <img
                    src={downloadIcon}
                    alt="Download icon"
                    className="download-Icon"
                />

                <div className="content">

                    <p className="get-started">GET STARTED</p>

                    <h2>PREPARE NBA 2K14 FOR MODDING</h2>

                    <p className="description">
                        Start with a working, legitimate PC copy of NBA 2K14.
                        Before adding community modifications, launch the
                        unmodified game once, confirm that it works, and make
                        a backup of your original game files and save data.
                    </p>

                    <div className="download-btn">
                        <a className="download-nba-btn" href="https://discord.gg/KFw4fGvFSa" 
                        target="_blank">
                            Get Nba 2K14 via discord
                        </a>
                    </div>

                    <p className="description download-disclaimer">
                        2K14MODS does not distribute the NBA 2K14 base game.
                        This site is an independent fan-made modding resource.
                    </p>
                    

                </div>

            </div>

            {/* LEFT ARROW */}
            <div className="side-arrow left-arrow" aria-hidden="true">
                <img src={arrowLeft} alt="" />
            </div>

        </section>
    );
};

export default Download;
