import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

import { askGemini } from "../Services/gemini.js";

import {
    startSpeechRecognition,
    speakText
} from "../Services/voiceService.js";

import "./FarmerAssistant.css";


// ============================================================
// LANGUAGE OPTIONS
// ============================================================

const LANGUAGES = [
    { value: "english", label: "English" },
    { value: "hindi", label: "हिंदी" },
    { value: "bengali", label: "বাংলা" },
    { value: "telugu", label: "తెలుగు" },
    { value: "marathi", label: "मराठी" },
    { value: "tamil", label: "தமிழ்" },
    { value: "gujarati", label: "ગુજરાતી" },
    { value: "kannada", label: "ಕನ್ನಡ" },
    { value: "malayalam", label: "മലയാളം" },
    { value: "punjabi", label: "ਪੰਜਾਬੀ" },
    { value: "odia", label: "ଓଡ଼ିଆ" },
    { value: "assamese", label: "অসমীয়া" }
];


// ============================================================
// HELPFUL TOPICS
// ============================================================

const TOPICS = [
    {
        icon: "🌱",
        title: "Crop Health",
        text: "Ask about crop growth, symptoms and common problems."
    },
    {
        icon: "🐛",
        title: "Disease Prevention",
        text: "Learn how to identify and prevent crop diseases."
    },
    {
        icon: "💧",
        title: "Irrigation",
        text: "Get guidance about watering and irrigation."
    },
    {
        icon: "🌾",
        title: "Fertilizer",
        text: "Ask about fertilizer and nutrient requirements."
    }
];


// ============================================================
// INLINE MARKDOWN
// ============================================================

function formatInlineMarkdown(text) {

    const parts = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {

        const boldStart = remaining.indexOf("**");
        const italicStart = remaining.indexOf("*");

        let start = -1;
        let type = null;


        if (
            boldStart !== -1 &&
            (italicStart === -1 || boldStart <= italicStart)
        ) {

            start = boldStart;
            type = "bold";

        }
        else if (italicStart !== -1) {

            start = italicStart;
            type = "italic";

        }


        if (start === -1) {

            parts.push(
                <span key={key++}>
                    {remaining}
                </span>
            );

            break;
        }


        if (start > 0) {

            parts.push(
                <span key={key++}>
                    {remaining.substring(0, start)}
                </span>
            );

        }


        // ====================================================
        // BOLD
        // ====================================================

        if (type === "bold") {

            const end = remaining.indexOf(
                "**",
                start + 2
            );


            if (end === -1) {

                parts.push(
                    <span key={key++}>
                        {remaining.substring(start)}
                    </span>
                );

                break;
            }


            parts.push(
                <strong key={key++}>
                    {remaining.substring(
                        start + 2,
                        end
                    )}
                </strong>
            );


            remaining =
                remaining.substring(end + 2);

        }


        // ====================================================
        // ITALIC
        // ====================================================

        else {

            const end = remaining.indexOf(
                "*",
                start + 1
            );


            if (end === -1) {

                parts.push(
                    <span key={key++}>
                        {remaining.substring(start)}
                    </span>
                );

                break;
            }


            parts.push(
                <em key={key++}>
                    {remaining.substring(
                        start + 1,
                        end
                    )}
                </em>
            );


            remaining =
                remaining.substring(end + 1);

        }

    }


    return parts;

}


// ============================================================
// SIMPLE MARKDOWN RENDERER
// ============================================================

function renderMarkdown(text) {

    if (!text) {
        return null;
    }


    const lines = text.split("\n");


    return lines.map((line, index) => {

        const trimmed = line.trim();


        // ====================================================
        // EMPTY LINE
        // ====================================================

        if (!trimmed) {

            return (
                <div
                    className="fa-md-space"
                    key={index}
                />
            );

        }


        // ====================================================
        // HORIZONTAL RULE
        // ====================================================

        if (
            trimmed === "---" ||
            trimmed === "***" ||
            trimmed === "___"
        ) {

            return (
                <hr
                    className="fa-md-divider"
                    key={index}
                />
            );

        }


        // ====================================================
        // HEADINGS
        // ====================================================

        if (trimmed.startsWith("### ")) {

            return (
                <h3
                    className="fa-md-heading"
                    key={index}
                >
                    {formatInlineMarkdown(
                        trimmed.substring(4)
                    )}
                </h3>
            );

        }


        if (trimmed.startsWith("## ")) {

            return (
                <h3
                    className="fa-md-heading"
                    key={index}
                >
                    {formatInlineMarkdown(
                        trimmed.substring(3)
                    )}
                </h3>
            );

        }


        if (trimmed.startsWith("# ")) {

            return (
                <h3
                    className="fa-md-heading"
                    key={index}
                >
                    {formatInlineMarkdown(
                        trimmed.substring(2)
                    )}
                </h3>
            );

        }


        // ====================================================
        // BULLET LIST
        // ====================================================

        if (
            trimmed.startsWith("* ") ||
            trimmed.startsWith("- ") ||
            trimmed.startsWith("• ")
        ) {

            return (
                <div
                    className="fa-md-bullet"
                    key={index}
                >

                    <span className="fa-md-bullet-icon">
                        •
                    </span>

                    <span>
                        {formatInlineMarkdown(
                            trimmed.substring(2)
                        )}
                    </span>

                </div>
            );

        }


        // ====================================================
        // NUMBERED LIST
        // ====================================================

        const numberedMatch =
            trimmed.match(/^(\d+)\.\s+(.*)$/);


        if (numberedMatch) {

            return (
                <div
                    className="fa-md-numbered"
                    key={index}
                >

                    <span className="fa-md-number">
                        {numberedMatch[1]}
                    </span>

                    <span>
                        {formatInlineMarkdown(
                            numberedMatch[2]
                        )}
                    </span>

                </div>
            );

        }


        // ====================================================
        // NORMAL PARAGRAPH
        // ====================================================

        return (
            <p
                className="fa-md-paragraph"
                key={index}
            >
                {formatInlineMarkdown(trimmed)}
            </p>
        );

    });

}


// ============================================================
// COMPONENT
// ============================================================

function FarmerAssistant() {

    const [language, setLanguage] =
        useState("english");

    const [question, setQuestion] =
        useState("");

    const [transcript, setTranscript] =
        useState("");

    const [isListening, setIsListening] =
        useState(false);

    const [isLoading, setIsLoading] =
        useState(false);

    const [response, setResponse] =
        useState(null);

    const [error, setError] =
        useState(null);

    const recognitionRef =
        useRef(null);


    // ========================================================
    // LANGUAGE CHANGE
    // ========================================================

    const handleLanguageChange = (event) => {

        const nextLanguage =
            event.target.value;

        setLanguage(nextLanguage);
        setResponse(null);
        setTranscript("");
        setError(null);

    };


    // ========================================================
    // ASK GEMINI
    // ========================================================

    const askQuestion = useCallback(
        async (rawQuestion) => {

            const trimmed =
                (rawQuestion || "").trim();


            if (!trimmed) {

                setError(
                    "Please type or speak a question first."
                );

                return;
            }


            if (isLoading) {
                return;
            }


            setIsLoading(true);
            setError(null);
            setResponse(null);


            try {

                const result =
                    await askGemini(
                        trimmed,
                        language
                    );


                setResponse(
                    result.response
                );

            }
            catch (err) {

                setError(
                    err?.message ||
                    "We couldn't process your question. Please check your internet connection and try again."
                );

            }
            finally {

                setIsLoading(false);

            }

        },
        [isLoading, language]
    );


    // ========================================================
    // TEXT SUBMIT
    // ========================================================

    const handleAsk = () => {

        askQuestion(question);

    };


    // ========================================================
    // VOICE INPUT
    // ========================================================

    const handleSpeak = () => {

        setError(null);


        try {

            recognitionRef.current =
                startSpeechRecognition(

                    language,


                    // onResult
                    (text) => {

                        setTranscript(text);
                        setQuestion(text);

                        askQuestion(text);

                    },


                    // onStart
                    () => {

                        setIsListening(true);
                        setTranscript("");
                        setResponse(null);
                        setError(null);

                    },


                    // onError
                    (event) => {

                        setIsListening(false);


                        const errorType =
                            event?.error;


                        if (
                            errorType === "not-allowed" ||
                            errorType === "permission-denied"
                        ) {

                            setError(
                                "Microphone permission was denied. Please allow microphone access and try again."
                            );

                        }
                        else if (
                            errorType === "no-speech"
                        ) {

                            setError(
                                "We didn't hear anything. Please try speaking again."
                            );

                        }
                        else {

                            setError(
                                "We couldn't hear you clearly. Please try again."
                            );

                        }

                    },


                    // onEnd
                    () => {

                        setIsListening(false);

                    }

                );

        }
        catch (err) {

            setIsListening(false);


            setError(
                err?.message ||
                "Voice input is not supported on this device. Please type your question instead."
            );

        }

    };


    // ========================================================
    // TEXT TO SPEECH
    // ========================================================

    const handleSpeakResponse = () => {

        if (!response) {
            return;
        }


        try {

            speakText(
                response,
                language
            );

        }
        catch (err) {

            setError(
                err?.message ||
                "The answer could not be read aloud in the selected language. Your browser may not have a voice available for this language."
            );

        }

    };


    // ========================================================
    // UI
    // ========================================================

    return (

        <div>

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
                FARMER ASSISTANT
            ================================================== */}

            <main className="farmer-assistant-page">


                {/* ==================================================
                    HERO
                ================================================== */}

                <section
                    id="home"
                    className="hero fa-hero"
                >

                    <div className="fa-hero-content">


                        {/* HERO TEXT */}

                        <div className="fa-hero-text">

                            <span className="fa-hero-badge">
                                🌱 AI-Powered Farming Support
                            </span>


                            <h1>

                                Your Smart

                                <span>
                                    Farming Companion
                                </span>

                            </h1>


                            <p>
                                Get instant guidance about crops,
                                diseases, irrigation, fertilizers
                                and everyday farming problems —
                                in the language you're comfortable with.
                            </p>


                            <div className="fa-hero-features">


                                <div className="fa-hero-feature">

                                    <span>
                                        🤖
                                    </span>

                                    <div>

                                        <strong>
                                            AI Assistance
                                        </strong>

                                        <small>
                                            Get intelligent farming guidance
                                        </small>

                                    </div>

                                </div>


                                <div className="fa-hero-feature">

                                    <span>
                                        🎤
                                    </span>

                                    <div>

                                        <strong>
                                            Voice Support
                                        </strong>

                                        <small>
                                            Ask questions using your voice
                                        </small>

                                    </div>

                                </div>


                                <div className="fa-hero-feature">

                                    <span>
                                        🌍
                                    </span>

                                    <div>

                                        <strong>
                                            12 Languages
                                        </strong>

                                        <small>
                                            Ask in your preferred language
                                        </small>

                                    </div>

                                </div>


                            </div>

                        </div>


                        {/* HERO VISUAL */}

                        <div className="fa-hero-visual">

                            <div className="fa-hero-circle">
                                🌾
                            </div>


                            <div className="fa-hero-floating fa-float-1">
                                💧
                            </div>


                            <div className="fa-hero-floating fa-float-2">
                                🌱
                            </div>


                            <div className="fa-hero-floating fa-float-3">
                                ☀️
                            </div>

                        </div>


                    </div>

                </section>


                {/* ==================================================
                    LANGUAGE
                ================================================== */}

                <section
                    className="fa-card fa-language-card"
                >

                    <div className="fa-section-heading">

                        <div className="fa-heading-icon">
                            🌍
                        </div>


                        <div>

                            <h2>
                                Choose Your Language
                            </h2>

                            <p>
                                Select the language you are
                                most comfortable speaking.
                            </p>

                        </div>

                    </div>


                    <select
                        className="fa-language-select"
                        value={language}
                        onChange={handleLanguageChange}
                        disabled={isListening}
                        aria-label="Preferred language"
                    >

                        {LANGUAGES.map(
                            (option) => (

                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>

                            )
                        )}

                    </select>

                </section>


                {/* ==================================================
                    ASK QUESTION
                ================================================== */}

                <section
                    className="fa-card fa-question-card"
                >

                    <div className="fa-section-heading">

                        <div className="fa-heading-icon">
                            💬
                        </div>


                        <div>

                            <h2>
                                Ask FasalRakshak
                            </h2>

                            <p>
                                Type your question or use your
                                voice to ask.
                            </p>

                        </div>

                    </div>


                    <div className="fa-input-wrapper">

                        <textarea
                            className="fa-question-textarea"
                            placeholder="Example: My tomato leaves have black spots. What should I do?"
                            value={question}
                            onChange={(event) =>
                                setQuestion(
                                    event.target.value
                                )
                            }
                            rows={5}
                            disabled={isListening}
                        />


                        <div className="fa-character-hint">
                            Ask anything about farming
                        </div>

                    </div>


                    <div className="fa-actions">


                        <button
                            type="button"
                            className="fa-btn fa-speak-btn"
                            onClick={handleSpeak}
                            disabled={
                                isListening ||
                                isLoading
                            }
                        >

                            <span className="fa-btn-icon">

                                {isListening
                                    ? "🎙️"
                                    : "🎤"}

                            </span>


                            <span>

                                {isListening
                                    ? "Listening..."
                                    : "Speak Your Question"}

                            </span>

                        </button>


                        <button
                            type="button"
                            className="fa-btn fa-ask-btn"
                            onClick={handleAsk}
                            disabled={
                                isLoading ||
                                isListening
                            }
                        >

                            <span className="fa-btn-icon">

                                {isLoading
                                    ? "⏳"
                                    : "🌱"}

                            </span>


                            <span>

                                {isLoading
                                    ? "Thinking..."
                                    : "Ask FasalRakshak"}

                            </span>

                        </button>


                    </div>

                </section>


                {/* ==================================================
                    LISTENING STATUS
                ================================================== */}

                {isListening && (

                    <section
                        className="fa-card fa-listening-card"
                        role="status"
                    >

                        <div className="fa-listening-animation">

                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>

                        </div>


                        <h3>
                            🎙️ Listening...
                        </h3>


                        <p>
                            Speak clearly. I'm listening to
                            your farming question.
                        </p>

                    </section>

                )}


                {/* ==================================================
                    TRANSCRIPT
                ================================================== */}

                {!isListening && transcript && (

                    <section
                        className="fa-card fa-transcript-card"
                        role="status"
                    >

                        <div className="fa-transcript-label">
                            🗣️ You said
                        </div>


                        <p>
                            "{transcript}"
                        </p>

                    </section>

                )}


                {/* ==================================================
                    ERROR
                ================================================== */}

                {error && (

                    <section
                        className="fa-card fa-error-card"
                        role="alert"
                    >

                        <div className="fa-error-icon">
                            ⚠️
                        </div>


                        <div>

                            <h3>
                                Something went wrong
                            </h3>


                            <p>
                                {error}
                            </p>

                        </div>

                    </section>

                )}


                {/* ==================================================
                    AI RESPONSE
                ================================================== */}

                {response && !isLoading && (

                    <section
                        className="fa-card fa-response-card"
                    >

                        <div className="fa-response-top">


                            <div className="fa-response-title">

                                <div className="fa-ai-icon">
                                    🤖
                                </div>


                                <div>

                                    <h2>
                                        FasalRakshak
                                    </h2>

                                    <p>
                                        AI Farming Assistant
                                    </p>

                                </div>

                            </div>


                            <span className="fa-response-badge">
                                🌐 AI
                            </span>


                        </div>


                        <div className="fa-response-divider" />


                        <div className="fa-response-content">

                            {renderMarkdown(response)}

                        </div>


                        <div className="fa-response-actions">

                            <button
                                type="button"
                                className="fa-speak-response"
                                onClick={
                                    handleSpeakResponse
                                }
                            >

                                🔊

                                <span>
                                    Read Answer Aloud
                                </span>

                            </button>

                        </div>

                    </section>

                )}


                {/* ==================================================
                    QUESTIONS YOU CAN ASK
                ================================================== */}

                <section className="fa-topics-section">

                    <div className="fa-topics-heading">

                        <h2>
                            What Can I Ask?
                        </h2>

                        <p>
                            Get help with everyday farming
                            questions.
                        </p>

                    </div>


                    <div className="fa-topics-grid">

                        {TOPICS.map(
                            (topic) => (

                                <div
                                    className="fa-topic-card"
                                    key={topic.title}
                                >

                                    <div className="fa-topic-icon">
                                        {topic.icon}
                                    </div>


                                    <h3>
                                        {topic.title}
                                    </h3>


                                    <p>
                                        {topic.text}
                                    </p>

                                </div>

                            )
                        )}

                    </div>

                </section>


            </main>

        </div>

    );

}


export default FarmerAssistant;
