import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { loadCropModel } from "../Services/cropModel";
import { analyzeCropHybrid } from "../Services/hybridDetection";
import { saveToHistory } from "../Services/history";
import { DISEASE_INFO } from "../data/diseaseInfo";

function Camera() {
    // ========================================================
    // REFS
    // ========================================================

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const streamRef = useRef(null);

    // ========================================================
    // STATE
    // ========================================================

    const [cameraOpen, setCameraOpen] = useState(false);
    const [captured, setCaptured] = useState(false);
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState("");

    // ========================================================
    // LOAD LOCAL MODEL
    // ========================================================

    useEffect(() => {
        loadCropModel()
            .then(() => {
                console.log(
                    "✅ Local crop model ready for camera."
                );
            })
            .catch((error) => {
                console.error(
                    "❌ Local crop model failed:",
                    error
                );
            });
    }, []);

    // ========================================================
    // OPEN CAMERA
    // ========================================================

    const openCamera = async () => {
        try {
            setError("");

            const stream =
                await navigator.mediaDevices.getUserMedia({
                    video: {
                        facingMode: "environment"
                    }
                });

            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }

            setCameraOpen(true);

            console.log(
                "📷 Camera opened successfully."
            );
        } catch (error) {
            console.error(
                "❌ Camera access failed:",
                error
            );

            setError(
                "Could not access camera. Please allow camera permission and make sure you are using localhost or HTTPS."
            );
        }
    };

    // ========================================================
    // CAPTURE IMAGE
    // ========================================================

    const captureImage = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!video || !video.srcObject) {
            alert("Please open the camera first.");
            return;
        }

        if (
            video.videoWidth === 0 ||
            video.videoHeight === 0
        ) {
            alert("Camera is not ready yet.");
            return;
        }

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
        );

        setCaptured(true);
        setResult(null);
        setError("");

        console.log(
            "📷 Image captured successfully."
        );
    };

    // ========================================================
    // ANALYZE CAPTURED IMAGE
    // ========================================================

    const analyzeCameraImage = async () => {
        const canvas = canvasRef.current;

        if (!canvas || canvas.width === 0) {
            alert("Please capture an image first.");
            return;
        }

        setIsAnalyzing(true);
        setResult(null);
        setError("");

        try {
            console.log(
                "📷 Starting camera image analysis..."
            );

            const imageData = canvas.toDataURL(
                "image/jpeg",
                0.8
            );

            console.log(
                "🌱 Running hybrid detection..."
            );

            const detectionResult =
                await analyzeCropHybrid(
                    canvas,
                    imageData,
                    ""
                );

            console.log(
                "🌱 Camera hybrid result:",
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

            setResult(detectionResult);

            // ====================================================
            // SAVE HISTORY
            // ====================================================

            const historyName =
                detectionResult.mode === "online"
                    ? "Gemini AI Analysis"
                    : detectionResult.prediction;

            const historyConfidence =
                detectionResult.mode === "online"
                    ? 0
                    : detectionResult.confidence;

            saveToHistory(
                historyName,
                historyConfidence,
                imageData
            );
        } catch (error) {
            console.error(
                "❌ Camera analysis failed:",
                error
            );

            setError(
                error.message ||
                "Camera image analysis failed."
            );
        } finally {
            setIsAnalyzing(false);
        }
    };

    // ========================================================
    // STOP CAMERA
    // ========================================================

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current
                .getTracks()
                .forEach((track) => track.stop());

            streamRef.current = null;
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setCameraOpen(false);

        console.log("📷 Camera stopped.");
    };

    // ========================================================
    // CLEANUP CAMERA
    // ========================================================

    useEffect(() => {
        return () => {
            if (streamRef.current) {
                streamRef.current
                    .getTracks()
                    .forEach((track) => track.stop());
            }
        };
    }, []);

    // ========================================================
    // RENDER RESULT
    // ========================================================

    const renderResult = () => {
        if (!result) {
            return null;
        }

        // ====================================================
        // ONLINE
        // ====================================================

        if (result.mode === "online") {
            const analysis = result.analysis;

            if (typeof analysis === "string") {
                return (
                    <div className="result-box camera-result">
                        <div className="result-mode online-mode">
                            <strong>
                                🌐 Online — Gemini AI
                            </strong>
                        </div>

                        <p className="analysis-text">
                            {analysis}
                        </p>
                    </div>
                );
            }

            return (
                <div className="result-box camera-result">
                    <div className="result-mode online-mode">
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
                        <strong>Precautions:</strong>{" "}
                        {analysis?.precautions ||
                            "Not available"}
                    </p>

                    <p>
                        <strong>Remedy:</strong>{" "}
                        {analysis?.remedy ||
                            "Not available"}
                    </p>
                </div>
            );
        }

        // ====================================================
        // OFFLINE
        // ====================================================

        if (result.mode === "offline") {
            const info =
                DISEASE_INFO[
                    result.prediction
                ] || {
                    name: result.prediction,
                    cause:
                        "No information available.",
                    precautions: "-",
                    remedy: "-"
                };

            return (
                <div className="result-box camera-result">
                    <div className="result-mode offline-mode">
                        <strong>
                            📴 Offline — Local Model
                        </strong>
                    </div>

                    <h2>{info.name}</h2>

                    <div className="confidence-box">
                        <span>
                            Confidence
                        </span>

                        <strong>
                            {result.confidence}%
                        </strong>
                    </div>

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
                        <Link to="/">Home</Link>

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

            {/* ================= CAMERA SECTION ================= */}

           {/* ================= HERO ================= */}

<section className="hero camera-hero">

    <h1>
        Capture Crop Image 📷
    </h1>

    <p>
        Take a clear photo of your crop leaf and
        analyze its health using AI-powered disease
        detection.
    </p>

</section>


{/* ================= CAMERA SECTION ================= */}

<div className="page-container camera-page">

    {/* ================= CAMERA CARD ================= */}

    <div className="camera-card">

        <div className="camera-preview">

            {!cameraOpen && (
                <div className="camera-placeholder">

                    <div className="camera-placeholder-icon">
                        📷
                    </div>

                    <h3>
                        Camera is ready
                    </h3>

                    <p>
                        Open your camera and point it at
                        the crop leaf.
                    </p>

                </div>
            )}

            <video
                ref={videoRef}
                autoPlay
                playsInline
                className={
                    cameraOpen
                        ? "camera-video active"
                        : "camera-video"
                }
            />

            {cameraOpen && (
                <div className="camera-guide">
                    Keep the affected leaf inside the frame
                </div>
            )}

        </div>


        {/* ================= CAMERA CONTROLS ================= */}

        <div className="camera-buttons">

            {!cameraOpen ? (

                <button
                    className="camera-primary-btn"
                    onClick={openCamera}
                >
                    📷 Open Camera
                </button>

            ) : (

                <>

                    <button
                        className="camera-primary-btn capture-btn"
                        onClick={captureImage}
                    >
                        📸 Capture Image
                    </button>

                    <button
                        className="camera-stop-btn"
                        onClick={stopCamera}
                    >
                        Stop Camera
                    </button>

                </>

            )}

        </div>

    </div>


    {/* ================= CAPTURED IMAGE ================= */}

    <div className="captured-section">

        <h2>
            Captured Image
        </h2>

        <p className="section-description">
            Review your photo before sending it for analysis.
        </p>

        <div
            className={
                captured
                    ? "captured-preview has-image"
                    : "captured-preview"
            }
        >

            {!captured ? (

                <div className="empty-capture">

                    <span>🖼️</span>

                    <p>
                        Your captured image will appear here.
                    </p>

                </div>

            ) : (

                <canvas ref={canvasRef} />

            )}

            {!captured && (
                <canvas
                    ref={canvasRef}
                    className="hidden-canvas"
                />
            )}

        </div>


        {/* ================= ANALYZE BUTTON ================= */}

        <button
            className="analyze-camera-btn"
            onClick={analyzeCameraImage}
            disabled={!captured || isAnalyzing}
        >

            {isAnalyzing
                ? "🔍 Analyzing Crop..."
                : "🌱 Analyze Crop"
            }

        </button>

    </div>


    {/* ================= ERROR ================= */}

    {error && (

        <div className="camera-error">

            <div className="error-title">
                ❌ Something went wrong
            </div>

            <p>
                {error}
            </p>

        </div>

    )}


    {/* ================= RESULT ================= */}

    {result && (

        <div className="camera-result-wrapper">
            {renderResult()}
        </div>

    )}

</div>

            {/* ================= TIPS ================= */}

            <div className="page-container camera-tips">

                <h1>
                    Tips for Better Images 🌱
                </h1>

                <p>
                    Follow these simple tips to get
                    more accurate disease detection.
                </p>

                <div className="cards">

                    <div className="card camera-tip-card">
                        <div className="tip-icon">
                            ☀️
                        </div>

                        <h3>
                            Good Lighting
                        </h3>

                        <p>
                            Take the photo in natural
                            daylight. Avoid very dark
                            areas.
                        </p>
                    </div>

                    <div className="card camera-tip-card">
                        <div className="tip-icon">
                            🍃
                        </div>

                        <h3>
                            Show the Leaf Clearly
                        </h3>

                        <p>
                            Make sure the infected
                            portion of the leaf is
                            visible and focused.
                        </p>
                    </div>

                    <div className="card camera-tip-card">
                        <div className="tip-icon">
                            🤳
                        </div>

                        <h3>
                            Keep Camera Steady
                        </h3>

                        <p>
                            Hold your phone steady and
                            avoid blurry photos.
                        </p>
                    </div>
                </div>
            </div>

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

export default Camera;