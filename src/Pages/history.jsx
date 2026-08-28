import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getHistory,
    clearHistory as clearHistoryStorage
} from "../Services/history";

function History() {

    const [history, setHistory] = useState([]);


    // ========================================================
    // LOAD HISTORY
    // ========================================================

    useEffect(() => {

        setHistory(
            getHistory()
        );

    }, []);


    // ========================================================
    // CLEAR HISTORY
    // ========================================================

    const clearHistory = () => {

        const confirmed =
            window.confirm(
                "Clear all detection history? This cannot be undone."
            );

        if (!confirmed) {
            return;
        }

        clearHistoryStorage();

        setHistory([]);

    };


    // ========================================================
    // UI
    // ========================================================

    return (

        <>

            {/* ==================================================
                NAVBAR
            ================================================== */}

            <header>

                <nav>

                    <div className="logo">
                        🌱 FasalRakshak
                    </div>


                    <div className="nav-links">

                        <Link to="/">
                            Home
                        </Link>

                        <Link to="/disease">
                            Disease Detection
                        </Link>

                        <Link to="/camera">
                            Image Capture
                        </Link>

                        <Link to="/assistant">
                            Farmer Assistant
                        </Link>

                        <Link to="/crop-calendar">
                            Crop Calendar
                        </Link>

                        <Link to="/history">
                            History
                        </Link>

                        <Link to="/about">
                            About
                        </Link>

                    </div>

                </nav>

            </header>


            {/* ==================================================
                MAIN
            ================================================== */}

            <main>


                {/* ==================================================
                    HERO
                ================================================== */}

                <section
                    id="home"
                    className="hero"
                >

                    <h1>
                        Detection History 🕒
                    </h1>

                    <p>
                        Review your previous crop disease
                        analyses and track your detection results.
                    </p>

                </section>


                {/* ==================================================
                    HISTORY OVERVIEW
                ================================================== */}

                <section className="page-container">

                    <div className="history-overview">

                        <div>

                            <span className="section-label">
                                📊 Analysis Overview
                            </span>

                            <h2>
                                Your Detection Records
                            </h2>

                            <p>
                                View the crop conditions you have
                                analyzed using FasalRakshak.
                            </p>

                        </div>


                        <div className="history-actions">

                            <div className="history-count-box">

                                <span>
                                    🌿
                                </span>

                                <div>

                                    <strong>
                                        {history.length}
                                    </strong>

                                    <small>
                                        Total Detections
                                    </small>

                                </div>

                            </div>


                            <button
                                type="button"
                                className="history-clear-button"
                                onClick={clearHistory}
                                disabled={
                                    history.length === 0
                                }
                            >
                                🗑️ Clear History
                            </button>

                        </div>

                    </div>


                    {/* ==================================================
                        EMPTY STATE
                    ================================================== */}

                    {history.length === 0 ? (

                        <div className="result-box history-empty">

                            <div className="history-empty-icon">
                                📭
                            </div>

                            <h3>
                                No Detection History
                            </h3>

                            <p>
                                You haven't analyzed any crops yet.
                                Start a disease detection to see your
                                results here.
                            </p>

                            <Link to="/disease">

                                <button>
                                    🌱 Start Disease Detection
                                </button>

                            </Link>

                        </div>

                    ) : (

                        /* ==================================================
                            HISTORY RECORDS
                        ================================================== */

                        <div className="history-records">

                            {history.map(
                                (entry, index) => (

                                    <div
                                        className="history-record"
                                        key={
                                            `${entry.timestamp}-${index}`
                                        }
                                    >


                                        {/* IMAGE */}

                                        <div className="history-record-image">

                                            {entry.imageSrc ? (

                                                <img
                                                    src={entry.imageSrc}
                                                    alt={
                                                        entry.diseaseName ||
                                                        "Crop detection"
                                                    }
                                                />

                                            ) : (

                                                <div className="history-no-image">
                                                    🌱
                                                </div>

                                            )}

                                        </div>


                                        {/* MAIN INFORMATION */}

                                        <div className="history-record-info">

                                            <span className="history-record-label">
                                                🔍 Detection Result
                                            </span>


                                            <h3>
                                                {
                                                    entry.diseaseName
                                                }
                                            </h3>


                                            <p className="history-record-date">
                                                📅 {entry.timestamp}
                                            </p>

                                        </div>


                                        {/* CONFIDENCE */}

                                        <div className="history-confidence">

                                            <span>
                                                Confidence
                                            </span>

                                            <strong>
                                                {
                                                    entry.confidence
                                                }%
                                            </strong>

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </section>

            </main>


            {/* ==================================================
                FOOTER
            ================================================== */}

            <footer>

                <h3>
                    🌱 FasalRakshak
                </h3>

                <p>
                    Smart agriculture support platform
                    for better crop health.
                </p>

                <p>
                    © 2026 FasalRakshak.
                    All rights reserved.
                </p>

            </footer>

        </>

    );

}


export default History;
