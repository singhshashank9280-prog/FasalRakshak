import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {

    // ========================================================
    // FARM STATE
    // ========================================================

    const [location, setLocation] = useState("Not set");
    const [locationSub, setLocationSub] = useState("");

    const [weather, setWeather] = useState("Not set");
    const [weatherSub, setWeatherSub] = useState("");

    const [soilType, setSoilType] = useState("");

    const [season, setSeason] = useState("");
    const [cropSuggestions, setCropSuggestions] = useState([]);

    const [locationLoading, setLocationLoading] = useState(false);


    // ========================================================
    // SEASONAL CROP DATA
    // ========================================================

    const SEASON_CROPS = {

        Winter: {
            Sandy: ["Wheat", "Barley", "Peas", "Carrot"],
            Clay: ["Wheat", "Barley", "Peas", "Mustard"],
            Loamy: ["Wheat", "Peas", "Potato", "Carrot"],
            Silty: ["Wheat", "Peas", "Barley"],
            Peaty: ["Potato", "Carrot", "Peas"],
            Chalky: ["Barley", "Peas", "Mustard"]
        },

        Summer: {
            Sandy: ["Groundnut", "Watermelon", "Cucumber", "Millet"],
            Clay: ["Maize", "Cotton", "Soybean"],
            Loamy: ["Maize", "Groundnut", "Vegetables"],
            Silty: ["Maize", "Rice", "Vegetables"],
            Peaty: ["Vegetables", "Potato"],
            Chalky: ["Millet", "Groundnut"]
        },

        Monsoon: {
            Sandy: ["Groundnut", "Millet", "Maize"],
            Clay: ["Rice", "Cotton", "Soybean"],
            Loamy: ["Rice", "Maize", "Soybean"],
            Silty: ["Rice", "Maize"],
            Peaty: ["Rice", "Vegetables"],
            Chalky: ["Millet", "Maize"]
        },

        "Post-Monsoon": {
            Sandy: ["Wheat", "Mustard", "Peas"],
            Clay: ["Wheat", "Mustard", "Chickpea"],
            Loamy: ["Wheat", "Potato", "Peas"],
            Silty: ["Wheat", "Barley", "Peas"],
            Peaty: ["Potato", "Vegetables"],
            Chalky: ["Barley", "Mustard", "Peas"]
        }

    };


    // ========================================================
    // GET CURRENT SEASON
    // ========================================================

    const getCurrentSeason = () => {

        const month = new Date().getMonth() + 1;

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
    // SAVE FARM PROFILE
    // ========================================================

    const saveFarmProfile = (updatedData) => {

        const oldProfile = JSON.parse(
            localStorage.getItem("farmProfile") || "{}"
        );

        const newProfile = {
            ...oldProfile,
            ...updatedData,
            updatedAt: Date.now()
        };

        localStorage.setItem(
            "farmProfile",
            JSON.stringify(newProfile)
        );

        return newProfile;
    };


    // ========================================================
    // LOAD FARM PROFILE
    // ========================================================

    useEffect(() => {

        const currentSeason = getCurrentSeason();

        setSeason(currentSeason);

        const savedProfile =
            localStorage.getItem("farmProfile");

        if (!savedProfile) {
            return;
        }

        try {

            const profile =
                JSON.parse(savedProfile);


            // LOCATION

            if (profile.location) {
                setLocation(profile.location);
            }

            if (profile.locationSub) {
                setLocationSub(profile.locationSub);
            }


            // WEATHER

            if (profile.weather) {

                if (typeof profile.weather === "object") {

                    setWeather(
                        `${Math.round(profile.weather.temp)}°C - ${profile.weather.label}`
                    );

                    setWeatherSub(
                        `Humidity: ${profile.weather.humidity}% • Rain: ${profile.weather.precipitation} mm`
                    );

                } else {

                    setWeather(profile.weather);

                    if (profile.weatherSub) {
                        setWeatherSub(profile.weatherSub);
                    }

                }

            }


            // SOIL

            if (profile.soilType) {

                setSoilType(profile.soilType);

                updateCropSuggestions(
                    profile.soilType,
                    currentSeason
                );

            }

        }
        catch (error) {

            console.error(
                "Failed to load farm profile:",
                error
            );

        }

    }, []);


    // ========================================================
    // CROP SUGGESTIONS
    // ========================================================

    const updateCropSuggestions = (
        soil,
        currentSeason
    ) => {

        if (!soil || !currentSeason) {

            setCropSuggestions([]);

            return;
        }

        const crops =
            SEASON_CROPS[currentSeason]?.[soil] || [];

        setCropSuggestions(crops);
    };


    // ========================================================
    // SOIL CHANGE
    // ========================================================

    const handleSoilChange = (event) => {

        const value =
            event.target.value;

        setSoilType(value);

        saveFarmProfile({
            soilType: value
        });

        updateCropSuggestions(
            value,
            season
        );
    };


    // ========================================================
    // WEATHER
    // ========================================================

    const fetchWeather = async (
        latitude,
        longitude
    ) => {

        try {

            setWeather("Loading...");
            setWeatherSub("");

            const url =
                `https://api.open-meteo.com/v1/forecast` +
                `?latitude=${latitude}` +
                `&longitude=${longitude}` +
                `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code` +
                `&timezone=auto`;

            const response =
                await fetch(url);

            if (!response.ok) {

                throw new Error(
                    "Weather request failed"
                );

            }

            const data =
                await response.json();

            const current =
                data.current;

            const temperature =
                current.temperature_2m;

            const humidity =
                current.relative_humidity_2m;

            const precipitation =
                current.precipitation;

            const weatherLabel =
                describeWeatherCode(
                    current.weather_code
                );

            setWeather(
                `${Math.round(temperature)}°C - ${weatherLabel}`
            );

            setWeatherSub(
                `Humidity: ${humidity}% • Rain: ${precipitation} mm`
            );

            saveFarmProfile({

                weather: {
                    temp: temperature,
                    humidity: humidity,
                    precipitation: precipitation,
                    label: weatherLabel
                }

            });

        }
        catch (error) {

            console.error(
                "Weather error:",
                error
            );

            setWeather("Unavailable");

            setWeatherSub(
                "Could not fetch weather"
            );

        }
    };


    // ========================================================
    // WEATHER CODE
    // ========================================================

    const describeWeatherCode = (code) => {

        if (code === 0) {
            return "Clear";
        }

        if (code <= 3) {
            return "Partly Cloudy";
        }

        if (code <= 49) {
            return "Foggy";
        }

        if (code <= 59) {
            return "Drizzle";
        }

        if (code <= 69) {
            return "Rain";
        }

        if (code <= 79) {
            return "Snow";
        }

        if (code <= 99) {
            return "Thunderstorm";
        }

        return "Unknown";
    };


    // ========================================================
    // LOCATION DETECTION
    // ========================================================

    const detectFarmLocation = () => {

        if (!navigator.geolocation) {

            alert(
                "Geolocation is not supported by your browser."
            );

            return;
        }

        setLocationLoading(true);

        setLocation("Detecting...");

        setLocationSub(
            "Please allow location access."
        );

        navigator.geolocation.getCurrentPosition(

            async (position) => {

                const latitude =
                    position.coords.latitude;

                const longitude =
                    position.coords.longitude;

                console.log(
                    "Location detected:",
                    latitude,
                    longitude
                );

                try {

                    const url =
                        `https://api.bigdatacloud.net/data/reverse-geocode-client` +
                        `?latitude=${latitude}` +
                        `&longitude=${longitude}` +
                        `&localityLanguage=en`;

                    const response =
                        await fetch(url);

                    if (!response.ok) {

                        throw new Error(
                            "Reverse geocoding failed"
                        );

                    }

                    const data =
                        await response.json();

                    const city =
                        data.city ||
                        data.locality ||
                        data.localityInfo?.administrative?.[2]?.name ||
                        data.principalSubdivision ||
                        "Unknown location";

                    const state =
                        data.principalSubdivision ||
                        "";

                    setLocation(city);

                    setLocationSub(state);

                    saveFarmProfile({

                        location: city,

                        locationSub: state,

                        latitude: latitude,

                        longitude: longitude

                    });

                }
                catch (error) {

                    console.warn(
                        "Reverse geocoding failed:",
                        error
                    );

                    setLocation(
                        "Location detected"
                    );

                    setLocationSub(
                        `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                    );

                    saveFarmProfile({

                        location:
                            "Location detected",

                        locationSub:
                            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,

                        latitude,

                        longitude

                    });

                }

                await fetchWeather(
                    latitude,
                    longitude
                );

                setLocationLoading(false);

            },

            (error) => {

                console.error(
                    "Geolocation error:",
                    error
                );

                if (error.code === 1) {

                    setLocation(
                        "Permission denied"
                    );

                    setLocationSub(
                        "Allow location access and try again."
                    );

                }
                else if (error.code === 2) {

                    setLocation(
                        "Location unavailable"
                    );

                    setLocationSub(
                        "Your device could not determine your location."
                    );

                }
                else if (error.code === 3) {

                    setLocation(
                        "Request timed out"
                    );

                    setLocationSub(
                        "Try detecting your location again."
                    );

                }
                else {

                    setLocation(
                        "Location error"
                    );

                    setLocationSub(
                        error.message
                    );

                }

                setLocationLoading(false);

            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 300000
            }

        );

    };


    // ========================================================
    // THEME
    // ========================================================

    const toggleTheme = () => {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");

        localStorage.setItem(
            "cropHealthTheme",
            isDark ? "dark" : "light"
        );

    };


    // ========================================================
    // LOAD SAVED THEME
    // ========================================================

    useEffect(() => {

        const savedTheme =
            localStorage.getItem(
                "cropHealthTheme"
            );

        if (savedTheme === "dark") {

            document.body.classList.add("dark");

        }

    }, []);


    // ========================================================
    // CONTACT FORM
    // ========================================================

    const handleContactSubmit = (event) => {

        event.preventDefault();

        alert(
            "Your message has been submitted."
        );

        event.target.reset();

    };


    // ========================================================
    // JSX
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

                        <button
                            id="themeToggle"
                            onClick={toggleTheme}
                            style={{
                                display: "none"
                            }}
                        >
                            🌙 Dark Mode
                        </button>

                    </div>

                </nav>

            </header>


            {/* ==================================================
                HOME / HERO
            ================================================== */}

            <section
                id="home"
                className="hero"
            >

                <h1>
                    Welcome to FasalRakshak 🌱
                </h1>

                <p>
                    A platform to identify crop diseases,
                    understand crop health and help farmers
                    through digital assistance.
                </p>

                <Link
                    className="btn"
                    to="/disease"
                >
                    Start Detection
                </Link>

            </section>


            {/* ==================================================
                FARM PROFILE
            ================================================== */}

            <section
                id="farm-profile"
                className="page-container"
            >

                <h1>
                    🌾 Your Farm Profile
                </h1>

                <p>
                    Detect your location for local weather,
                    choose your soil type, and get seasonal
                    crop suggestions.
                </p>

                <div className="farm-actions">

                    <button
                        onClick={detectFarmLocation}
                        disabled={locationLoading}
                    >

                        {locationLoading
                            ? "📍 Detecting..."
                            : "📍 Detect My Location"
                        }

                    </button>

                </div>


                <div className="farm-context">

                    {/* LOCATION */}

                    <div className="farm-card">

                        <h4>
                            Location
                        </h4>

                        <div className="farm-value">
                            {location}
                        </div>

                        <div className="farm-sub">
                            {locationSub}
                        </div>

                    </div>


                    {/* WEATHER */}

                    <div className="farm-card">

                        <h4>
                            Weather
                        </h4>

                        <div className="farm-value">
                            {weather}
                        </div>

                        <div className="farm-sub">
                            {weatherSub}
                        </div>

                    </div>


                    {/* SOIL */}

                    <div className="farm-card">

                        <h4>
                            Soil Type
                        </h4>

                        <select
                            value={soilType}
                            onChange={handleSoilChange}
                        >

                            <option value="">
                                Select soil type
                            </option>

                            <option value="Sandy">
                                Sandy
                            </option>

                            <option value="Clay">
                                Clay
                            </option>

                            <option value="Loamy">
                                Loamy
                            </option>

                            <option value="Silty">
                                Silty
                            </option>

                            <option value="Peaty">
                                Peaty
                            </option>

                            <option value="Chalky">
                                Chalky
                            </option>

                        </select>

                    </div>

                </div>


                <h2
                    style={{
                        textAlign: "center",
                        marginTop: "10px"
                    }}
                >
                    Seasonal Crop Suggestions ({season})
                </h2>


                <div className="crop-suggestions">

                    {cropSuggestions.length === 0 ? (

                        <p>
                            Select your soil type to see
                            crop suggestions.
                        </p>

                    ) : (

                        cropSuggestions.map(
                            (crop, index) => (

                                <div
                                    className="card"
                                    key={index}
                                >

                                    <h3>
                                        🌱 {crop}
                                    </h3>

                                </div>
                            )
                        )

                    )}

                </div>

            </section>





            {/* ==================================================
                DISEASE DETECTION
            ================================================== */}

            <section
                id="disease"
                className="page-container"
            >

                <h1>
                    🔬 Disease Detection
                </h1>

                <p>
                    Identify possible crop diseases
                    using artificial intelligence.
                </p>

                <div className="cards">

                    <div className="card">

                        <h3>
                            🌱 AI Crop Analysis
                        </h3>

                        <p>
                            Upload an image of your crop
                            and FasalRakshak will analyze
                            it for possible diseases.
                        </p>

                        <Link
                            className="btn"
                            to="/disease"
                        >
                            Open Disease Detection
                        </Link>

                    </div>
                    <div className="card">

                        <h3>
                            🐛 Report Pest / Disease
                        </h3>

                        <p>
                            Found a pest or disease in your crop?
                            Submit a report with an image and location
                            to help monitor crop health.
                        </p>

                        <Link
                            className="btn"
                            to="/pest-report"
                        >
                            Submit Pest Report
                        </Link>

                    </div>


                    <div className="card">

                        <h3>
                            🤖 Smart Diagnosis
                        </h3>

                        <p>
                            Get disease information,
                            confidence and recommended
                            prevention methods.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            📋 Detection History
                        </h3>

                        <p>
                            Previous detections can be
                            reviewed from your history.
                        </p>

                        <Link
                            className="btn"
                            to="/history"
                        >
                            View History
                        </Link>

                    </div>

                </div>

            </section>


            {/* ==================================================
                IMAGE CAPTURE
            ================================================== */}

            <section
                id="camera"
                className="page-container"
            >

                <h1>
                    📷 Image Capture
                </h1>

                <p>
                    Capture or upload a crop image
                    for disease analysis.
                </p>

                <div className="cards">

                    <div className="card">

                        <h3>
                            📸 Capture Crop Image
                        </h3>

                        <p>
                            Use your device camera to
                            capture an image directly.
                        </p>

                        <Link
                            className="btn"
                            to="/camera"
                        >
                            Open Camera
                        </Link>

                    </div>


                    <div className="card">

                        <h3>
                            🖼️ Upload Image
                        </h3>

                        <p>
                            Select an existing crop image
                            from your device.
                        </p>

                    </div>

                </div>

            </section>


            {/* ==================================================
                CROP CALENDAR
            ================================================== */}

            <section
                id="crop-calendar"
                className="page-container"
            >

                <h1>
                    📅 Crop Calendar
                </h1>

                <p>
                    Track crop growth stages and identify
                    potential risks at the right time.
                </p>

                <div className="cards">

                    <div className="card">

                        <h3>
                            🌱 Growth Stages
                        </h3>

                        <p>
                            Understand important stages
                            of your crop's development.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            ⚠️ Risk Alerts
                        </h3>

                        <p>
                            Receive early information about
                            possible crop health risks.
                        </p>

                    </div>


                    <Link
                        to="/crop-calendar"
                        className="card"
                        style={{
                            textDecoration: "none",
                            color: "inherit"
                        }}
                    >

                        <h3>
                            📅 Open Crop Calendar
                        </h3>

                        <p>
                            View the complete crop calendar.
                        </p>

                    </Link>

                </div>

            </section>


            {/* ==================================================
                FARMER ASSISTANT
            ================================================== */}

            <section
                id="farmer-assistant"
                className="page-container"
            >

                <h1>
                    🤖 Farmer Assistant
                </h1>

                <p>
                    Get smart assistance for farming-related
                    questions, crop health and agricultural problems.
                </p>

                <div className="cards">

                    <div className="card">

                        <h3>
                            🗣️ Ask Your Question
                        </h3>

                        <p>
                            Ask questions naturally using text or
                            voice and get useful farming guidance.
                        </p>

                        <Link
                            className="btn"
                            to="/farmer-assistant"
                        >
                            Open Farmer Assistant
                        </Link>

                    </div>

                    <div className="card">

                        <h3>
                            🌾 Crop & Disease Support
                        </h3>

                        <p>
                            Get information about crops, diseases,
                            prevention methods and crop health.
                        </p>

                    </div>

                    <div className="card">

                        <h3>
                            🌍 Multi-Language Support
                        </h3>

                        <p>
                            FasalRakshak supports multiple languages
                            across the website to make agricultural
                            information easier to access.
                        </p>

                    </div>

                </div>

            </section>

            {/* ==================================================
                HISTORY
            ================================================== */}

            <section
                id="history"
                className="page-container"
            >

                <h1>
                    📋 Detection History
                </h1>

                <p>
                    Review previous crop disease
                    detection results.
                </p>

                <div className="cards">

                    <div className="card">

                        <h3>
                            🕒 Previous Detections
                        </h3>

                        <p>
                            Keep track of crop images
                            and their analysis results.
                        </p>

                        <Link
                            className="btn"
                            to="/history"
                        >
                            Open History
                        </Link>

                    </div>


                    <div className="card">

                        <h3>
                            📊 Monitor Crop Health
                        </h3>

                        <p>
                            Use previous results to
                            understand crop health trends.
                        </p>

                    </div>

                </div>

            </section>

            {/* ==================================================
                FARMER SUPPORT
            ================================================== */}

            <section
                id="farmer-support"
                className="page-container"
            >

                <h1>
                    Farmer Support
                </h1>

                <p>
                    Get information about crops,
                    diseases and prevention methods.
                </p>

                <div className="cards">

                    <div className="card">

                        <h3>
                            Disease Prevention
                        </h3>

                        <p>
                            Learn how to protect crops
                            from diseases using better
                            farming practices.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            Crop Information
                        </h3>

                        <p>
                            Get information about crop
                            health, growth and maintenance.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            Smart Assistance
                        </h3>

                        <p>
                            Use voice and text support
                            for farming related questions.
                        </p>

                    </div>

                </div>

            </section>


            {/* ==================================================
                ABOUT
            ================================================== */}

            <section
                id="about"
                className="page-container"
            >

                <h1>
                    About FasalRakshak
                </h1>

                <p>
                    FasalRakshak is a smart agriculture
                    support platform designed to help
                    farmers identify crop diseases,
                    understand crop health and access
                    digital agricultural assistance.
                </p>

                <div className="cards">

                    <div className="card">

                        <h3>
                            🌱 Crop Health
                        </h3>

                        <p>
                            AI-assisted crop disease
                            identification and information.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            🤖 Smart Assistance
                        </h3>

                        <p>
                            Digital assistance for
                            farming-related questions.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            👨‍🌾 Farmer Focused
                        </h3>

                        <p>
                            Built to make useful agricultural
                            information easier to access.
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
                    Have feedback or questions?
                    Send us a message.
                </p>

                <form
                    id="contactForm"
                    onSubmit={handleContactSubmit}
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Your Message"
                        required
                    />

                    <input
                        type="text"
                        name="_gotcha"
                        style={{
                            display: "none"
                        }}
                    />

                    <button type="submit">
                        Send Message
                    </button>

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
                    © 2026 FasalRakshak.
                    All rights reserved.
                </p>

            </footer>

        </div>

    );

}

export default Home;
