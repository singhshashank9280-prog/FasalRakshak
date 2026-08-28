import { useState } from "react";
import { Link } from "react-router-dom";


// ========================================================
// FORMSPREE
// ========================================================

const FORMSPREE_ENDPOINT =
    "https://formspree.io/f/maewwrqe";


function About() {

    // ========================================================
    // CONTACT FORM STATE
    // ========================================================

    const [contactStatus, setContactStatus] =
        useState("");

    const [isSubmitting, setIsSubmitting] =
        useState(false);


    // ========================================================
    // CONTACT FORM SUBMIT
    // ========================================================

    const handleContactSubmit = async (event) => {

        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        const form =
            event.currentTarget;

        const formData =
            new FormData(form);


        // Honeypot protection

        const honeypot =
            formData.get("_gotcha");

        if (honeypot) {

            setContactStatus(
                "Thanks! Your message has been received."
            );

            form.reset();

            return;
        }


        setIsSubmitting(true);

        setContactStatus(
            "Sending your message..."
        );


        try {

            const response =
                await fetch(
                    FORMSPREE_ENDPOINT,
                    {
                        method: "POST",

                        body: formData,

                        headers: {
                            Accept:
                                "application/json"
                        }
                    }
                );


            if (response.ok) {

                setContactStatus(
                    "✅ Message sent successfully! Thank you for contacting us."
                );

                form.reset();

            }
            else {

                let errorMessage =
                    "Failed to send message. Please try again.";

                try {

                    const data =
                        await response.json();

                    if (
                        data?.errors &&
                        data.errors.length > 0
                    ) {

                        errorMessage =
                            data.errors
                                .map(
                                    (error) =>
                                        error.message
                                )
                                .join(" ");

                    }

                }
                catch {
                    // Keep default error message
                }


                setContactStatus(
                    `❌ ${errorMessage}`
                );

            }

        }
        catch (error) {

            console.error(
                "Contact form error:",
                error
            );

            setContactStatus(
                "❌ Unable to send your message. Please check your internet connection and try again."
            );

        }
        finally {

            setIsSubmitting(false);

        }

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
                HERO
            ================================================== */}

            <section
                id="home"
                className="hero"
            >

                <h1>
                    About FasalRakshak 🌱
                </h1>

                <p>
                    Smart technology for smarter farming.
                    Explore how FasalRakshak brings crop
                    disease detection, AI assistance and
                    farming resources together in one platform.
                </p>

                <a
                    className="btn"
                    href="#about"
                >
                    Explore the Project
                </a>

            </section>


            {/* ==================================================
                ABOUT THE PROJECT
            ================================================== */}

            <section
                id="about"
                className="page-container"
            >

                <h1>
                    About the Project
                </h1>

                <p>
                    FasalRakshak is an agricultural assistance
                    platform designed to help farmers identify
                    crop diseases, understand crop health
                    conditions and access useful farming
                    information through digital technology.
                </p>

                <p>
                    The platform combines crop image analysis,
                    AI-powered assistance, voice interaction,
                    multilingual support and farming resources
                    to provide a more accessible digital
                    farming experience.
                </p>


                <div className="cards">

                    <div className="card">

                        <h3>
                            🌱 Farmer Centric
                        </h3>

                        <p>
                            Designed around practical farming
                            problems with a simple and
                            accessible user experience.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            🤖 AI Powered
                        </h3>

                        <p>
                            Uses AI-assisted technologies for
                            crop analysis and intelligent
                            farming guidance.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            📱 All-in-One Platform
                        </h3>

                        <p>
                            Brings crop detection, assistance,
                            farming resources and useful tools
                            together in one platform.
                        </p>

                    </div>

                </div>

            </section>


            {/* ==================================================
                WHAT FASALRAKSHAK OFFERS
            ================================================== */}

            <section
                id="features"
                className="page-container"
            >

                <h1>
                    What FasalRakshak Offers
                </h1>

                <p>
                    Practical digital tools designed to
                    support farmers in different aspects
                    of crop management.
                </p>


                <div className="cards">

                    {/* CROP HEALTH */}

                    <div className="card">

                        <h3>
                            🔍 Crop Health & Detection
                        </h3>

                        <p>
                            Understand crop health with
                            image-based disease detection
                            and useful disease information.
                        </p>

                        <p>
                            📷 Smart Image Capture
                            <br />
                            🦠 Disease Analysis
                            <br />
                            📖 Disease Information
                            <br />
                            🕒 Detection History
                        </p>

                    </div>


                    {/* AI ASSISTANCE */}

                    <div className="card">

                        <h3>
                            🤖 AI Farmer Assistance
                        </h3>

                        <p>
                            Get AI-powered guidance for
                            everyday farming questions through
                            text and voice interaction.
                        </p>

                        <p>
                            💬 Text Questions
                            <br />
                            🎤 Voice Input
                            <br />
                            🔊 Voice Responses
                            <br />
                            🌍 Multiple Languages
                        </p>

                    </div>


                    {/* FARMING RESOURCES */}

                    <div className="card">

                        <h3>
                            📅 Farming Resources
                        </h3>

                        <p>
                            Access useful agricultural
                            information and tools to support
                            better crop management.
                        </p>

                        <p>
                            📅 Crop Calendar
                            <br />
                            🌱 Crop Information
                            <br />
                            🛡️ Disease Prevention
                            <br />
                            📚 Farming Guidance
                        </p>

                    </div>

                </div>

            </section>


            {/* ==================================================
                HOW FASALRAKSHAK WORKS
            ================================================== */}

            <section
                id="workflow"
                className="page-container"
            >

                <h1>
                    How FasalRakshak Works
                </h1>

                <p>
                    A simple process to help farmers understand
                    crop health and get useful farming assistance.
                </p>


                <div className="cards">

                    <div className="card">

                        <h3>
                            📷 Capture
                        </h3>

                        <p>
                            Upload or capture an image of your
                            crop to begin the analysis.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            🔍 Analyze
                        </h3>

                        <p>
                            FasalRakshak analyzes the crop image
                            to identify possible disease conditions.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            💡 Understand
                        </h3>

                        <p>
                            Learn about the detected condition
                            and understand the available guidance.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            🌱 Take Action
                        </h3>

                        <p>
                            Use the information and assistance
                            provided to make informed farming decisions.
                        </p>

                    </div>

                </div>

            </section>



            {/* ==================================================
                FUTURE DEVELOPMENT
            ================================================== */}

            <section
                id="future"
                className="page-container"
            >

                <h1>
                    Future Development
                </h1>

                <p>
                    The platform can continue to evolve
                    with more intelligent and connected
                    agricultural services.
                </p>


                <div className="cards">

                    <div className="card">

                        <h3>
                            🧠 Improved AI Models
                        </h3>

                        <p>
                            Expand crop and disease datasets
                            and improve prediction accuracy
                            across more conditions.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            🌦️ Weather Intelligence
                        </h3>

                        <p>
                            Integrate real-time weather data
                            to provide location-aware farming
                            recommendations.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            👨‍🌾 Expert Assistance
                        </h3>

                        <p>
                            Connect farmers with agricultural
                            experts for more specialized
                            guidance and support.
                        </p>

                    </div>

                </div>

            </section>


            {/* ==================================================
                CONTACT
            ================================================== */}

            <section
                id="contact"
                className="page-container"
            >

                <h1>
                    Contact Us
                </h1>

                <p>
                    Have feedback, suggestions or questions?
                    We'd love to hear from you.
                </p>


                <form
                    id="contactForm"
                    onSubmit={handleContactSubmit}
                >

                    <input
                        type="text"
                        id="contactName"
                        name="name"
                        placeholder="Your Name"
                        required
                    />


                    <input
                        type="email"
                        id="contactEmail"
                        name="email"
                        placeholder="Your Email"
                        required
                    />


                    <textarea
                        id="contactMessage"
                        name="message"
                        placeholder="Your Message"
                        required
                    />


                    <input
                        type="text"
                        id="contactHoneypot"
                        name="_gotcha"
                        tabIndex="-1"
                        autoComplete="off"
                        style={{
                            display: "none"
                        }}
                    />


                    <button
                        type="submit"
                        id="contactSubmitBtn"
                        disabled={isSubmitting}
                    >

                        {isSubmitting
                            ? "Sending..."
                            : "Send Message"}

                    </button>


                    {contactStatus && (

                        <div
                            id="contactStatus"
                            style={{
                                marginTop: "15px"
                            }}
                        >

                            {contactStatus}

                        </div>

                    )}

                </form>

            </section>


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
                    © 2026 FasalRakshak. All rights reserved.
                </p>

            </footer>

        </>
    );
}


export default About;
