import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { loadCropModel } from "../Services/cropModel";
import { analyzeCropHybrid } from "../Services/hybridDetection";

import { DISEASE_INFO, ALT_CROPS } from "../data/diseaseInfo";
import { saveToHistory } from "../Services/history";

function Disease() {

    // ========================================================
    // STATE
    // ========================================================

    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState("");

    const [farmProfile, setFarmProfile] = useState(null);


    // ========================================================
    // LOAD LOCAL MODEL
    // ========================================================

    useEffect(() => {

        loadCropModel()
            .then(() => {
                console.log("✅ Local crop model test passed!");
            })
            .catch((error) => {
                console.error(
                    "❌ Local crop model test failed:",
                    error
                );
            });

    }, []);


    // ========================================================
    // LOAD FARM PROFILE
    // ========================================================

    useEffect(() => {

        const loadProfile = () => {

            const savedProfile =
                localStorage.getItem("farmProfile");

            if (savedProfile) {

                try {

                    setFarmProfile(
                        JSON.parse(savedProfile)
                    );

                }
                catch (error) {

                    console.error(
                        "Failed to load farm profile:",
                        error
                    );

                }

            }

        };

        loadProfile();

        window.addEventListener(
            "storage",
            loadProfile
        );

        return () => {

            window.removeEventListener(
                "storage",
                loadProfile
            );

        };

    }, []);


    // ========================================================
    // CURRENT SEASON
    // ========================================================

    const getCurrentSeason = () => {

        const month =
            new Date().getMonth() + 1;

        if (month >= 11 || month <= 2) {
            return "Winter";
        }

        if (month >= 3 && month <= 5) {
            return "Summer";
        }

        if (month >= 6 && month <= 9) {
            return "Monsoon";
        }

        return "Post-Monsoon";

    };


    // ========================================================
    // WEATHER DISPLAY
    // ========================================================

    const getWeatherDisplay = () => {

        if (!farmProfile?.weather) {
            return "Weather not set";
        }

        if (
            typeof farmProfile.weather === "object"
        ) {

            const weather =
                farmProfile.weather;

            const temperature =
                weather.temp !== undefined
                    ? `${Math.round(weather.temp)}°C`
                    : "";

            const label =
                weather.label || "";

            const humidity =
                weather.humidity !== undefined
                    ? `Humidity ${weather.humidity}%`
                    : "";

            const rain =
                weather.precipitation !== undefined
                    ? `Rain ${weather.precipitation} mm`
                    : "";

            const mainText =
                [temperature, label]
                    .filter(Boolean)
                    .join(" - ");

            const extraText =
                [humidity, rain]
                    .filter(Boolean)
                    .join(" | ");

            return (
                <>
                    {mainText || "Weather unavailable"}

                    {extraText && (
                        <>
                            <br />
                            <small>
                                {extraText}
                            </small>
                        </>
                    )}
                </>
            );

        }

        return String(
            farmProfile.weather
        );

    };


    // ========================================================
    // IMAGE SELECTION
    // ========================================================

    const handleImageChange = (event) => {

        const file =
            event.target.files[0];

        if (!file) {

            setSelectedImage(null);
            setPreviewUrl("");
            setResult(null);
            setError("");

            return;

        }

        setSelectedImage(file);
        setResult(null);
        setError("");

        const url =
            URL.createObjectURL(file);

        setPreviewUrl(url);

    };


    // ========================================================
    // CONVERT IMAGE TO BASE64
    // ========================================================

    const imageToDataURL = (file) => {

        return new Promise(
            (resolve, reject) => {

                const reader =
                    new FileReader();

                reader.onload = () => {
                    resolve(reader.result);
                };

                reader.onerror = () => {

                    reject(
                        new Error(
                            "Failed to read image."
                        )
                    );

                };

                reader.readAsDataURL(file);

            }
        );

    };


    // ========================================================
    // DETECT DISEASE
    // ========================================================

    const detectDisease = async () => {

        if (!selectedImage) {

            alert(
                "Please select a crop image first."
            );

            return;

        }

        setIsAnalyzing(true);
        setResult(null);
        setError("");

        try {

            console.log(
                "📷 Starting disease detection..."
            );

            const imageData =
                await imageToDataURL(
                    selectedImage
                );

            console.log(
                "📷 Image converted successfully."
            );

            const imageElement =
                new Image();

            imageElement.src =
                previewUrl;

            await new Promise(
                (resolve, reject) => {

                    imageElement.onload =
                        resolve;

                    imageElement.onerror =
                        reject;

                }
            );

            console.log(
                "🌱 Running hybrid detection..."
            );

            const detectionResult =
                await analyzeCropHybrid(
                    imageElement,
                    imageData
                );

            console.log(
                "🌱 Hybrid detection result:",
                detectionResult
            );

            if (
                !detectionResult ||
                !detectionResult.success
            ) {

                throw new Error(
                    "Image analysis failed."
                );

            }

            setResult(
                detectionResult
            );


            // ====================================================
            // SAVE DETECTION HISTORY
            // ====================================================

            if (
                detectionResult.mode === "online"
            ) {

                saveToHistory(
                    "Gemini AI Analysis",
                    0,
                    imageData
                );

            }
            else if (
                detectionResult.mode === "offline"
            ) {

                const info =
                    DISEASE_INFO[
                        detectionResult.prediction
                    ];

                const diseaseName =
                    info
                        ? info.name
                        : detectionResult.prediction;

                saveToHistory(
                    diseaseName,
                    detectionResult.confidence,
                    imageData
                );

            }

        }
        catch (error) {

            console.error(
                "❌ Disease detection failed:",
                error
            );

            setError(
                error.message ||
                "Disease detection failed."
            );

        }
        finally {

            setIsAnalyzing(false);

        }

    };


    // ========================================================
    // OFFLINE RESULT INFORMATION
    // ========================================================

    const getOfflineInfo = () => {

        if (
            !result ||
            result.mode !== "offline"
        ) {
            return null;
        }

        return (
            DISEASE_INFO[
                result.prediction
            ] || {

                name: result.prediction,
                cropFamily: "Unknown",
                cause:
                    "No information available for this class.",
                precautions: "-",
                remedy: "-"

            }
        );

    };


    // ========================================================
    // RENDER RESULT
    // ========================================================

    const renderResult = () => {

        if (!result) {
            return null;
        }


        // ====================================================
        // ONLINE → GEMINI
        // ====================================================

        if (
            result.mode === "online"
        ) {

            const analysis =
                result.analysis;

            if (
                typeof analysis === "string"
            ) {

                return (

                    <div className="result-box">

                        <div
                            className="result-status online-status"
                        >
                            <strong>
                                🌐 Online — Gemini AI
                            </strong>
                        </div>

                        <p
                            style={{
                                whiteSpace: "pre-wrap",
                                lineHeight: "1.6"
                            }}
                        >
                            {analysis}
                        </p>

                    </div>

                );

            }

            return (

                <div className="result-box">

                    <div
                        className="result-status online-status"
                    >
                        <strong>
                            🌐 Online — Gemini AI
                        </strong>
                    </div>

                    <h2>
                        {analysis?.crop ||
                            "Crop Analysis"}
                    </h2>

                    <p>
                        <strong>Disease:</strong>{" "}
                        {analysis?.disease ||
                            "Unknown"}
                    </p>

                    <p>
                        <strong>Cause:</strong>{" "}
                        {analysis?.cause ||
                            "Not available"}
                    </p>

                    <p>
                        <strong>
                            Precautions:
                        </strong>{" "}
                        {analysis?.precautions ||
                            "Not available"}
                    </p>

                    <p>
                        <strong>
                            Remedy:
                        </strong>{" "}
                        {analysis?.remedy ||
                            "Not available"}
                    </p>

                </div>

            );

        }


        // ====================================================
        // OFFLINE → TEACHABLE MACHINE
        // ====================================================

        if (
            result.mode === "offline"
        ) {

            const info =
                getOfflineInfo();

            const confidence =
                result.confidence;

            const isHealthy =
                info.name
                    .toLowerCase()
                    .includes("healthy");

            let severity = 0;
            let recovery = "";

            if (isHealthy) {

                severity = 5;

                recovery =
                    "Not applicable — crop is healthy.";

            }
            else if (
                confidence >= 80
            ) {

                severity = 70;

                recovery =
                    "Moderate to low — act quickly.";

            }
            else if (
                confidence >= 60
            ) {

                severity = 45;

                recovery =
                    "Good — early stage, monitor closely.";

            }
            else {

                severity = 25;

                recovery =
                    "Uncertain diagnosis — try a clearer photo.";

            }


            const alternatives =
                ALT_CROPS[
                    info.cropFamily
                ] || [];


            return (

                <div className="result-box">

                    <div
                        className="result-status offline-status"
                    >
                        <strong>
                            📴 Offline — Local Model
                        </strong>
                    </div>

                    <h2>
                        {info.name}
                    </h2>

                    <p>
                        <strong>
                            Confidence:
                        </strong>{" "}
                        {confidence}%
                    </p>

                    <p>
                        <strong>
                            Estimated severity:
                        </strong>
                    </p>

                    <div className="severity-bar">

                        <div
                            className="severity-fill"
                            style={{
                                width:
                                    `${severity}%`
                            }}
                        />

                    </div>

                    <p>
                        <strong>
                            Recovery chance:
                        </strong>{" "}
                        {recovery}
                    </p>

                    <p>
                        <strong>
                            Likely cause:
                        </strong>{" "}
                        {info.cause}
                    </p>

                    <p>
                        <strong>
                            Precautions:
                        </strong>{" "}
                        {info.precautions}
                    </p>

                    <p>
                        <strong>
                            Remedy:
                        </strong>{" "}
                        {info.remedy}
                    </p>


                    {result.predictions &&
                        result.predictions.length > 1 && (

                            <>

                                <p>
                                    <strong>
                                        Other possibilities:
                                    </strong>
                                </p>

                                <ul>

                                    {result.predictions
                                        .slice(1, 3)
                                        .map(
                                            (
                                                prediction
                                            ) => {

                                                const otherInfo =
                                                    DISEASE_INFO[
                                                        prediction.className
                                                    ];

                                                const otherName =
                                                    otherInfo
                                                        ? otherInfo.name
                                                        : prediction.className;

                                                return (

                                                    <li
                                                        key={
                                                            prediction.className
                                                        }
                                                    >
                                                        {otherName}
                                                        {" - "}
                                                        {Math.round(
                                                            prediction.probability *
                                                            100
                                                        )}
                                                        %
                                                    </li>

                                                );

                                            }
                                        )}

                                </ul>

                            </>

                        )}


                    {alternatives.length > 0 && (

                        <>

                            <p>
                                <strong>
                                    Alternative crops:
                                </strong>
                            </p>

                            <ul>

                                {alternatives.map(
                                    (crop) => (

                                        <li
                                            key={
                                                crop.name
                                            }
                                        >

                                            <strong>
                                                {crop.name}
                                            </strong>

                                            {" — "}

                                            {crop.reason}

                                        </li>

                                    )
                                )}

                            </ul>

                        </>

                    )}

                </div>

            );

        }

        return null;

    };


    // ========================================================
    // UI
    // ========================================================

    return (

        <>

            {/* ================= NAVBAR ================= */}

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


            {/* ================= INTRO ================= */}

            <section className="hero">

                <h1>
                    Crop Disease Detection 🌱
                </h1>

                <p>
                    Upload a crop image and analyze the
                    health condition of your crop using
                    AI-powered disease detection.
                </p>

            </section>


            {/* ================= FARM SUMMARY ================= */}

            <div
                className="page-container"
                style={{
                    marginBottom: 0
                }}
            >

                <div className="farm-summary-banner">

                    {!farmProfile ? (

                        <p>

                            🌾 Set up your{" "}

                            <Link to="/">
                                Farm Profile
                            </Link>

                            {" "}
                            on the Home page to see
                            local weather and seasonal
                            crop tips here.

                        </p>

                    ) : (

                        <p>

                            📍{" "}

                            <strong>
                                {farmProfile.location ||
                                    "Location not set"}
                            </strong>

                            {farmProfile.locationSub && (

                                <>
                                    {" "}
                                    (
                                    {
                                        farmProfile.locationSub
                                    }
                                    )

                                </>

                            )}

                            &nbsp;|&nbsp;

                            ☁️{" "}
                            {getWeatherDisplay()}

                            &nbsp;|&nbsp;

                            🌱 Soil:{" "}
                            {farmProfile.soilType ||
                                "not set"}

                            &nbsp;|&nbsp;

                            🗓️{" "}
                            {getCurrentSeason()}

                            &nbsp;|&nbsp;

                            <Link to="/">
                                Update
                            </Link>

                        </p>

                    )}

                </div>

            </div>


            {/* ================= IMAGE UPLOAD ================= */}

            <section className="page-container">

                <h2>
                    Upload Crop Image
                </h2>

                <p>
                    Upload a clear photo of a crop leaf
                    or plant for analysis.
                </p>


                <div
                    className="crop-upload-area"
                    onDragOver={(event) => {

                        event.preventDefault();

                        event.currentTarget.classList.add(
                            "dragging"
                        );

                    }}
                    onDragLeave={(event) => {

                        event.preventDefault();

                        event.currentTarget.classList.remove(
                            "dragging"
                        );

                    }}
                    onDrop={(event) => {

                        event.preventDefault();

                        event.currentTarget.classList.remove(
                            "dragging"
                        );

                        const file =
                            event.dataTransfer.files[0];

                        if (
                            file &&
                            file.type.startsWith(
                                "image/"
                            )
                        ) {

                            setSelectedImage(file);

                            setResult(null);

                            setError("");

                            const url =
                                URL.createObjectURL(
                                    file
                                );

                            setPreviewUrl(url);

                        }

                    }}
                >

                    <input
                        type="file"
                        id="cropImage"
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{
                            display: "none"
                        }}
                    />


                    <label
                        htmlFor="cropImage"
                        className="crop-upload-content"
                    >

                        <div className="crop-upload-icon">
                            📷
                        </div>

                        <h3>
                            Upload Crop Image
                        </h3>

                        <p>
                            Drag and drop your crop photo here
                        </p>

                        <span>
                            or click here to select an image
                        </span>

                        <div className="crop-upload-button">
                            Select Image
                        </div>

                    </label>

                </div>


                {/* ================= IMAGE PREVIEW ================= */}

                {previewUrl && (

                    <div className="image-preview-container">

                        <img
                            id="previewImage"
                            src={previewUrl}
                            alt="Crop Preview"
                            className="crop-preview"
                        />

                    </div>

                )}


                {/* ================= DETECT BUTTON ================= */}

                <div className="farm-actions">

                    <button
                        onClick={detectDisease}
                        disabled={isAnalyzing}
                    >

                        {isAnalyzing
                            ? "🔍 Analyzing..."
                            : "🔬 Detect Disease"
                        }

                    </button>

                </div>


                {/* ================= ERROR ================= */}

                {error && (

                    <div className="error-box">

                        <strong>
                            ❌ Analysis failed
                        </strong>

                        <p>
                            {error}
                        </p>

                    </div>

                )}


                {/* ================= RESULT ================= */}

                {result && (

                    <div
                        style={{
                            marginTop: "20px"
                        }}
                    >

                        <h2
                            style={{
                                textAlign: "center"
                            }}
                        >
                            Analysis Result
                        </h2>

                        {renderResult()}

                    </div>

                )}

            </section>


            {/* ================= HOW IT WORKS ================= */}

            <section className="page-container">

                <h1>
                    How It Works
                </h1>

                <div className="cards">

                    <div className="card">

                        <h3>
                            Step 1
                        </h3>

                        <p>
                            Upload a clear image of the
                            crop leaf.
                        </p>

                    </div>

                    <div className="card">

                        <h3>
                            Step 2
                        </h3>

                        <p>
                            System analyzes the crop
                            condition.
                        </p>

                    </div>

                    <div className="card">

                        <h3>
                            Step 3
                        </h3>

                        <p>
                            Get disease information and
                            prevention tips.
                        </p>

                    </div>

                </div>

            </section>


            {/* ================= FOOTER ================= */}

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

export default Disease;
