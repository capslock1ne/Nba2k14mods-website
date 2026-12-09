
import React, { useMemo, useState } from "react";
import players from "./data/cyberface";
import "./cyberface.css";
import Credits from "../components/credits/credit";

function CyberfaceLookup() {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    const [search, setSearch] = useState("");
    const [selectedLetter, setSelectedLetter] = useState("ALL");

    
    const uniquePlayers = useMemo(() => {
        const seen = new Set();

        return players.filter((player) => {
            const key = `${player.firstName}-${player.lastName}-${player.cyberfaceId}`
                .toLowerCase();

            if (seen.has(key)) return false;

            seen.add(key);
            return true;
        });
    }, []);

    
    const sortedPlayers = useMemo(() => {
        return [...uniquePlayers].sort((a, b) => {
            const lastNameCompare = a.lastName.localeCompare(b.lastName);

            if (lastNameCompare !== 0) return lastNameCompare;

            return a.firstName.localeCompare(b.firstName);
        });
    }, [uniquePlayers]);

    // Search and alphabet filtering.
    const filteredPlayers = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        return sortedPlayers.filter((player) => {
            const firstName = String(player.firstName ?? "").toLowerCase();
            const lastName = String(player.lastName ?? "").toLowerCase();
            const id = String(player.cyberfaceId ?? "");

            const fullName = `${firstName} ${lastName}`;

            const matchesLetter =
                selectedLetter === "ALL" ||
                lastName.startsWith(selectedLetter.toLowerCase());

            const matchesSearch =
                !keyword ||
                firstName.includes(keyword) ||
                lastName.includes(keyword) ||
                fullName.includes(keyword) ||
                id.includes(keyword);

            return matchesLetter && matchesSearch;
        });
    }, [search, selectedLetter, sortedPlayers]);

    const resetFilters = () => {
        setSearch("");
        setSelectedLetter("ALL");
    };

    const hasActiveFilters = search.trim() !== "" || selectedLetter !== "ALL";

    return (
        <div className="cyberface">

            <div className="cyberface-container">

                {/* PAGE INTRODUCTION */}
                <div className="cyberface-heading">
                    <h1>NBA 2K14 CYBERFACE ID LOOKUP</h1>

                    <p>
                        Find NBA player cyberface IDs using our searchable
                        NBA 2K14 player database. Search by player name,
                        browse alphabetically, or enter a cyberface ID
                        to quickly find a matching player.
                    </p>
                </div>

                <hr className="divider" />

                {/* DATABASE INFORMATION */}
                <div className="cyberface-info">
                    <div className="cyberface-info-card">
                        <span className="info-number">
                            {uniquePlayers.length.toLocaleString()}
                        </span>

                        <span className="info-label">
                            PLAYER RECORDS
                        </span>
                    </div>

                    <div className="cyberface-info-card">
                        <span className="info-number">
                            2K14
                        </span>

                        <span className="info-label">
                            GAME DATABASE
                        </span>
                    </div>

                    <div className="cyberface-info-card">
                        <span className="info-number">
                            A-Z
                        </span>

                        <span className="info-label">
                            ALPHABETICAL SEARCH
                        </span>
                    </div>
                </div>

                {/* SEARCH SECTION */}
                <div className="search-players">

                    <div className="search-header">
                        <p>SEARCH BY NAME, ID, OR LETTER</p>

                        <span className="player-count" aria-live="polite">
                            {filteredPlayers.length.toLocaleString()} PLAYERS FOUND
                        </span>
                    </div>

                    <div className="search-input-wrapper">

                        <input
                            type="search"
                            placeholder="Search player name or cyberface ID..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            aria-label="Search NBA player or cyberface ID"
                        />

                        {search && (
                            <button
                                type="button"
                                className="clear-search"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                            >
                                ✕
                            </button>
                        )}

                    </div>

                    {/* ALPHABET FILTER */}
                    <div className="alphabet-section">

                        <div className="alphabet-heading">
                            <span>FILTER BY LAST NAME</span>
                        </div>

                        <div className="alphabet-filter">

                            <button
                                type="button"
                                className={
                                    selectedLetter === "ALL" ? "active" : ""
                                }
                                onClick={() => setSelectedLetter("ALL")}
                                aria-pressed={selectedLetter === "ALL"}
                            >
                                ALL
                            </button>

                            {alphabet.map((letter) => (
                                <button
                                    type="button"
                                    key={letter}
                                    className={
                                        selectedLetter === letter ? "active" : ""
                                    }
                                    onClick={() => setSelectedLetter(letter)}
                                    aria-pressed={selectedLetter === letter}
                                >
                                    {letter}
                                </button>
                            ))}

                        </div>

                    </div>

                    {/* RESULTS TABLE */}
                    <div className="cyberface-table-container">

                        <table className="cyberface-table">

                            <thead>
                                <tr>
                                    <th scope="col">LAST NAME</th>
                                    <th scope="col">FIRST NAME</th>
                                    <th scope="col">CYBERFACE ID</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredPlayers.length > 0 ? (

                                    filteredPlayers.map((player) => (

                                        <tr
                                            key={`${player.firstName}-${player.lastName}-${player.cyberfaceId}`}
                                        >
                                            <td>{player.lastName}</td>

                                            <td>{player.firstName}</td>

                                            <td className="cyberface-id">
                                                {player.cyberfaceId}
                                            </td>
                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="3"
                                            className="empty-results"
                                        >
                                            <div className="empty-results-content">

                                                <span>NO PLAYERS FOUND</span>

                                                <p>
                                                    We couldn't find a matching
                                                    player. Try another name,
                                                    cyberface ID, or letter.
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={resetFilters}
                                                >
                                                    RESET FILTERS
                                                </button>

                                            </div>
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                    {hasActiveFilters && (
                        <button
                            type="button"
                            className="reset-all-filters"
                            onClick={resetFilters}
                        >
                            Clear all filters
                        </button>
                    )}

                </div>

                {/* EDUCATIONAL CONTENT */}
                <section className="cyberface-guide">

                    <div className="cyberface-guide-heading">
                        <h2>WHAT IS A CYBERFACE ID IN NBA 2K14?</h2>

                        <p>
                            A cyberface ID is an identification number
                            associated with a player's face model in NBA 2K14.
                            Modders use these IDs to identify which player
                            appearance a cyberface modification is intended
                            to replace or update.
                        </p>
                    </div>

                    <div className="cyberface-guide-content">

                        <div className="cyberface-guide-item">
                            <h3>How to use the Cyberface Lookup</h3>

                            <ol>
                                <li>
                                    Enter the player's first name, last name,
                                    or cyberface ID in the search field.
                                </li>

                                <li>
                                    Alternatively, select a letter to browse
                                    players by their last name.
                                </li>

                                <li>
                                    Find the player you need in the results
                                    table.
                                </li>

                                <li>
                                    Use the displayed ID when following
                                    compatible cyberface mod installation
                                    instructions.
                                </li>
                            </ol>
                        </div>

                        <div className="cyberface-guide-item">
                            <h3>Why are Cyberface IDs important?</h3>

                            <p>
                                Cyberface IDs help modders identify the
                                intended player model when working with
                                custom player appearances. Using the wrong
                                ID may cause a modification to affect
                                a different player or fail to work as
                                expected.
                            </p>
                        </div>

                        <div className="cyberface-guide-item">
                            <h3>Important compatibility information</h3>

                            <p>
                                Always check the instructions included with
                                a cyberface modification. Some mods may
                                require additional roster updates or other
                                files. An ID lookup alone does not guarantee
                                that a modification is compatible with
                                every roster or game setup.
                            </p>
                        </div>

                    </div>

                    <div className="cyberface-disclaimer">
                        <strong>Database note:</strong>

                        <p>
                            This is a community-maintained reference list.
                            Player records and IDs should be checked against
                            the corresponding mod or roster documentation.
                            Not every NBA 2K14 player is necessarily listed.
                        </p>
                    </div>

                </section>

            </div>

            <Credits />

        </div>
    );
}

export default CyberfaceLookup;
