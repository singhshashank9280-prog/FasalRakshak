import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import NotificationButton
    from "../components/NotificationButton";


// ======================================================
// API
// ======================================================

const API_BASE =
    import.meta.env.VITE_API_BASE ||
    "http://localhost:5000";


// ======================================================
// HOME
// ======================================================

function Home() {

    // --------------------------------------------------
    // LOCATION
    // --------------------------------------------------

    const [location, setLocation] =
        useState("Not set");

    const [locationSub, setLocationSub] =
        useState("");


    // --------------------------------------------------
    // WEATHER
    // --------------------------------------------------

    const [weather, setWeather] =
        useState("Not set");

    const [weatherSub, setWeatherSub] =
        useState("");


    // --------------------------------------------------
    // SOIL
    // --------------------------------------------------

    const [soilType, setSoilType] =
        useState("");


    const [season, setSeason] =
        useState("");


    const [cropSuggestions, setCropSuggestions] =
        useState([]);


    // --------------------------------------------------
    // LOCATION LOADING
    // --------------------------------------------------

    const [locationLoading, setLocationLoading] =
        useState(false);


    // --------------------------------------------------
    // IMD
    // --------------------------------------------------

    const [imdLoading, setImdLoading] =
        useState(false);


    const [imdWarning, setImdWarning] =
        useState(null);


    const [imdMessage, setImdMessage] =
        useState("");


    // ==================================================
    // SEASON
    // ==================================================

    function getCurrentSeason() {

        const month =
            new Date().getMonth() + 1;

        if (
            month >= 11 ||
            month <= 2
        ) {
            return "Winter";
        }

        if (
            month >= 3 &&
            month <= 5
        ) {
            return "Summer";
        }

        if (
            month >= 6 &&
            month <= 9
        ) {
            return "Monsoon";
        }

        return "Post-Monsoon";
    }


    // ==================================================
    // CROP DATA
    // ==================================================

    const SEASON_CROPS = {

        Winter: {

            Sandy:
                ["Wheat", "Barley", "Peas", "Carrot"],

            Clay:
                ["Wheat", "Barley", "Peas", "Mustard"],

            Loamy:
                ["Wheat", "Peas", "Potato", "Carrot"],

            Silty:
                ["Wheat", "Peas", "Barley"],

            Peaty:
                ["Potato", "Carrot", "Peas"],

            Chalky:
                ["Barley", "Peas", "Mustard"]

        },

        Summer: {

            Sandy:
                ["Groundnut", "Watermelon", "Cucumber", "Millet"],

            Clay:
                ["Maize", "Cotton", "Soybean"],

            Loamy:
                ["Maize", "Groundnut", "Vegetables"],

            Silty:
                ["Maize", "Rice", "Vegetables"],

            Peaty:
                ["Vegetables", "Potato"],

            Chalky:
                ["Millet", "Groundnut"]

        },

        Monsoon: {

            Sandy:
                ["Groundnut", "Millet", "Maize"],

            Clay:
                ["Rice", "Cotton", "Soybean"],

            Loamy:
                ["Rice", "Maize", "Soybean"],

            Silty:
                ["Rice", "Maize"],

            Peaty:
                ["Rice", "Vegetables"],

            Chalky:
                ["Millet", "Maize"]

        },

        "Post-Monsoon": {

            Sandy:
                ["Wheat", "Mustard", "Peas"],

            Clay:
                ["Wheat", "Mustard", "Chickpea"],

            Loamy:
                ["Wheat", "Potato", "Peas"],

            Silty:
                ["Wheat", "Barley", "Peas"],

            Peaty:
                ["Potato", "Vegetables"],

            Chalky:
                ["Barley", "Mustard", "Peas"]

        }

    };


    // ==================================================
    // LOAD SAVED DATA
    // ==================================================

    useEffect(() => {

        const currentSeason =
            getCurrentSeason();

        setSeason(
            currentSeason
        );


        const saved =
            localStorage.getItem(
                "farmProfile"
            );

        if (!saved) {
            return;
        }


        try {

            const profile =
                JSON.parse(saved);


            if (profile.location) {

                setLocation(
                    profile.location
                );

            }


            if (profile.locationSub) {

                setLocationSub(
                    profile.locationSub
                );

            }


            if (profile.weather) {

                setWeather(
                    profile.weather
                );

            }


            if (profile.weatherSub) {

                setWeatherSub(
                    profile.weatherSub
                );

            }


            if (profile.soilType) {

                setSoilType(
                    profile.soilType
                );

                updateCropSuggestions(
                    profile.soilType,
                    currentSeason
                );

            }


            // If location already exists,
            // check IMD automatically.

            if (
                profile.district
            ) {

                checkIMD(
                    profile.district
                );

            }

        } catch (error) {

            console.error(
                error
            );

        }

    }, []);


    // ==================================================
    // SAVE PROFILE
    // ==================================================

    function saveProfile(data) {

        const oldProfile =
            JSON.parse(

                localStorage.getItem(
                    "farmProfile"
                ) || "{}"

            );

        localStorage.setItem(

            "farmProfile",

            JSON.stringify({

                ...oldProfile,

                ...data

            })

        );

    }


    // ==================================================
    // CROPS
    // ==================================================

    function updateCropSuggestions(
        soil,
        currentSeason
    ) {

        if (
            !soil ||
            !currentSeason
        ) {

            setCropSuggestions([]);

            return;
        }

        const crops =
            SEASON_CROPS[
                currentSeason
            ]?.[soil] || [];

        setCropSuggestions(
            crops
        );
    }


    function handleSoilChange(event) {

        const value =
            event.target.value;

        setSoilType(
            value
        );

        saveProfile({

            soilType:
                value

        });

        updateCropSuggestions(
            value,
            season
        );

    }


    // ==================================================
    // GET PUSH SUBSCRIPTION
    // ==================================================

    async function getSubscription() {

        try {

            if (
                !("serviceWorker" in navigator)
            ) {

                return null;

            }

            const registration =
                await navigator
                    .serviceWorker
                    .ready;

            return await registration
                .pushManager
                .getSubscription();

        } catch (error) {

            console.error(
                error
            );

            return null;
        }
    }


    // ==================================================
    // REGISTER FARMER
    // ==================================================

    async function registerFarmer(
        district,
        state,
        latitude,
        longitude
    ) {

        const subscription =
            await getSubscription();

        if (!subscription) {

            console.log(
                "Notifications are not enabled."
            );

            return false;
        }


        const response =
            await fetch(

                `${API_BASE}/api/notifications/register-location`,

                {

                    method:
                        "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify({

                            endpoint:
                                subscription.endpoint,

                            district,

                            state,

                            latitude,

                            longitude

                        })

                }

            );


        const data =
            await response.json();


        console.log(
            "Farmer registration:",
            data
        );


        return response.ok;

    }


    // ==================================================
    // WEATHER
    // ==================================================

    async function fetchWeather(
        latitude,
        longitude
    ) {

        try {

            setWeather(
                "Loading..."
            );


            const url =

                `https://api.open-meteo.com/v1/forecast` +

                `?latitude=${latitude}` +

                `&longitude=${longitude}` +

                `&current=temperature_2m,relative_humidity_2m,precipitation` +

                `&timezone=auto`;


            const response =
                await fetch(url);


            const data =
                await response.json();


            const current =
                data.current;


            const temperature =
                current.temperature_2m;


            const humidity =
                current.relative_humidity_2m;


            const rain =
                current.precipitation;


            setWeather(
                `${temperature}°C`
            );


            setWeatherSub(

                `Humidity: ${humidity}% • Rain: ${rain} mm`

            );


            saveProfile({

                weather:
                    `${temperature}°C`,

                weatherSub:

                    `Humidity: ${humidity}% • Rain: ${rain} mm`

            });


        } catch (error) {

            console.error(
                "Weather error:",
                error
            );

            setWeather(
                "Unavailable"
            );

        }

    }


    // ==================================================
    // CHECK IMD
    // ==================================================

    async function checkIMD(
        district
    ) {

        if (!district) {
            return;
        }


        setImdLoading(
            true
        );


        setImdMessage(
            "Checking latest IMD warning..."
        );


        try {

            const response =
                await fetch(

                    `${API_BASE}/api/imd/warning?district=${encodeURIComponent(district)}`

                );


            const data =
                await response.json();


            console.log(
                "IMD response:",
                data
            );


            if (
                data.success &&
                data.warning
            ) {

                setImdWarning(
                    data.warning
                );

                setImdMessage(
                    "Latest warning received from IMD."
                );

            } else {

                setImdWarning(
                    null
                );

                setImdMessage(

                    "🟢 No active IMD warning found for your district."

                );

            }

        } catch (error) {

            console.error(
                "IMD error:",
                error
            );


            setImdWarning(
                null
            );


            setImdMessage(

                "Unable to connect to IMD right now."

            );

        } finally {

            setImdLoading(
                false
            );

        }

    }


    // ==================================================
    // LOCATION
    // ==================================================

    function detectLocation() {

        if (
            !navigator.geolocation
        ) {

            alert(
                "Geolocation is not supported."
            );

            return;

        }


        setLocationLoading(
            true
        );


        navigator.geolocation.getCurrentPosition(

            async position => {

                const latitude =
                    position.coords.latitude;

                const longitude =
                    position.coords.longitude;


                try {

                    // ----------------------------------
                    // REVERSE GEOCODING
                    // ----------------------------------

                    const response =
                        await fetch(

                            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`

                        );


                    const data =
                        await response.json();


                    const city =
                        data.city ||
                        data.locality ||
                        "Unknown";


                    const state =
                        data.principalSubdivision ||
                        "";


                    /*
                     * Try to find actual district.
                     */

                    let district =
                        data.locality ||
                        data.city ||
                        "";


                    const administrative =
                        data.localityInfo
                            ?.administrative || [];


                    const districtObject =
                        administrative.find(
                            item => {

                                const text =

                                    `${item.name || ""} ${item.description || ""}`
                                        .toLowerCase();

                                return (
                                    text.includes(
                                        "district"
                                    ) ||
                                    text.includes(
                                        "county"
                                    )
                                );

                            }
                        );


                    if (
                        districtObject?.name
                    ) {

                        district =
                            districtObject.name;

                    }


                    console.log(
                        "City:",
                        city
                    );

                    console.log(
                        "District:",
                        district
                    );

                    console.log(
                        "State:",
                        state
                    );


                    // ----------------------------------
                    // UI
                    // ----------------------------------

                    setLocation(
                        city
                    );


                    setLocationSub(

                        `${district}, ${state}`

                    );


                    // ----------------------------------
                    // SAVE
                    // ----------------------------------

                    saveProfile({

                        location:
                            city,

                        locationSub:

                            `${district}, ${state}`,

                        district,

                        state,

                        latitude,

                        longitude

                    });


                    // ----------------------------------
                    // WEATHER
                    // ----------------------------------

                    await fetchWeather(
                        latitude,
                        longitude
                    );


                    // ----------------------------------
                    // REGISTER FARMER
                    // ----------------------------------

                    await registerFarmer(

                        district,

                        state,

                        latitude,

                        longitude

                    );


                    // ----------------------------------
                    // IMD
                    // ----------------------------------

                    await checkIMD(
                        district
                    );

                } catch (error) {

                    console.error(
                        error
                    );

                    setLocation(
                        "Detected"
                    );

                } finally {

                    setLocationLoading(
                        false
                    );

                }

            },

            error => {

                console.error(
                    error
                );

                alert(
                    "Please allow location permission."
                );

                setLocationLoading(
                    false
                );

            },

            {

                enableHighAccuracy:
                    true,

                timeout:
                    10000,

                maximumAge:
                    300000

            }

        );

    }


    // ==================================================
    // THEME
    // ==================================================

    function toggleTheme() {

        document.body.classList.toggle(
            "dark"
        );

        const dark =
            document.body.classList.contains(
                "dark"
            );

        localStorage.setItem(
            "cropHealthTheme",
            dark ? "dark" : "light"
        );

    }


    // ==================================================
    // UI
    // ==================================================

    return (

        <>

            {/* =========================================
                NAVBAR
            ========================================= */}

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

                        <Link to="/voice">
                            Voice Assistant
                        </Link>

                        <Link to="/language">
                            Language
                        </Link>

                        <Link to="/history">
                            History
                        </Link>

                        <Link to="/about">
                            About
                        </Link>


                        <NotificationButton />


                        <button
                            id="themeToggle"
                            onClick={toggleTheme}
                        >
                            🌙 Dark Mode
                        </button>

                    </div>

                </nav>

            </header>


            {/* =========================================
                HERO
            ========================================= */}

            <section className="hero">

                <h1>
                    Welcome to FasalRakshak 🌱
                </h1>

                <p>

                    A platform to identify crop diseases,
                    understand crop health and help farmers.

                </p>

            </section>


            {/* =========================================
                FARM PROFILE
            ========================================= */}

            <div className="page-container">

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
                        onClick={
                            detectLocation
                        }
                        disabled={
                            locationLoading
                        }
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
                            LOCATION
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
                            WEATHER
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
                            SOIL TYPE
                        </h4>


                        <select

                            value={
                                soilType
                            }

                            onChange={
                                handleSoilChange
                            }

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


                {/* =========================================
                    IMD ALERT
                ========================================= */}

                <div
                    className="imd-alert-card"
                    style={{
                        marginTop: "35px",
                        padding: "28px",
                        borderRadius: "20px",
                        border: "1px solid #d9e6d8",
                        background: "#f8fff7",
                        boxShadow:
                            "0 8px 25px rgba(0,0,0,0.06)"
                    }}
                >

                    <div
                        style={{
                            display: "flex",
                            justifyContent:
                                "space-between",
                            alignItems:
                                "center",
                            gap: "20px",
                            flexWrap:
                                "wrap"
                        }}
                    >

                        <div>

                            <h2
                                style={{
                                    margin:
                                        "0 0 8px",
                                    color:
                                        "#247a32"
                                }}
                            >

                                🌦️ IMD Farm Alerts

                            </h2>


                            <p
                                style={{
                                    margin:
                                        "0",
                                    color:
                                        "#555"
                                }}
                            >

                                Official India Meteorological
                                Department district warning.

                            </p>

                        </div>


                        <button

                            onClick={() =>
                                checkIMD(
                                    JSON.parse(
                                        localStorage.getItem(
                                            "farmProfile"
                                        ) || "{}"
                                    ).district
                                )
                            }

                            disabled={
                                imdLoading
                            }

                        >

                            {imdLoading

                                ? "Checking..."

                                : "🔄 Check IMD"

                            }

                        </button>

                    </div>


                    {/* MESSAGE */}

                    <div
                        style={{
                            marginTop:
                                "20px"
                        }}
                    >

                        {imdWarning ? (

                            <div
                                style={{
                                    padding:
                                        "20px",
                                    borderRadius:
                                        "15px",
                                    background:
                                        imdWarning.colour ===
                                        "Red"

                                            ? "#ffe5e5"

                                            : imdWarning.colour ===
                                              "Orange"

                                            ? "#fff0df"

                                            : "#fffbdc"
                                }}
                            >

                                <h3
                                    style={{
                                        marginTop:
                                            0
                                    }}
                                >

                                    {imdWarning.emoji}{" "}

                                    IMD{" "}

                                    {imdWarning.colour}{" "}
                                    Warning

                                </h3>


                                <h3>

                                    {imdWarning.name}

                                </h3>


                                <p>

                                    <strong>
                                        District:
                                    </strong>{" "}

                                    {imdWarning.district}

                                </p>


                                <p>

                                    {imdWarning.advice}

                                </p>


                                <small>

                                    Source: India
                                    Meteorological Department

                                </small>

                            </div>

                        ) : (

                            <div
                                style={{
                                    padding:
                                        "18px",
                                    borderRadius:
                                        "12px",
                                    background:
                                        "#eef9ee"
                                }}
                            >

                                {imdMessage ||

                                    "Detect your location to receive IMD alerts."

                                }

                            </div>

                        )}

                    </div>

                </div>


                {/* =========================================
                    CROP SUGGESTIONS
                ========================================= */}

                <h2
                    style={{
                        textAlign:
                            "center",
                        marginTop:
                            "40px"
                    }}
                >

                    Seasonal Crop Suggestions (
                    {season}
                    )

                </h2>


                <div className="crop-suggestions">

                    {cropSuggestions.length === 0 ? (

                        <p>

                            Select your soil type
                            to see crop suggestions.

                        </p>

                    ) : (

                        cropSuggestions.map(
                            crop => (

                                <div
                                    className="card"
                                    key={crop}
                                >

                                    <h3>
                                        🌱 {crop}
                                    </h3>

                                </div>

                            )
                        )

                    )}

                </div>

            </div>


            {/* =========================================
                FEATURES
            ========================================= */}

            <div className="page-container">

                <h1>
                    Our Features
                </h1>


                <div className="cards">

                    <div className="card">

                        <h3>
                            📷 Image Detection
                        </h3>

                        <p>
                            Upload crop images and
                            analyze health conditions.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            🎤 Voice Assistant
                        </h3>

                        <p>
                            Ask farming questions
                            using voice.
                        </p>

                    </div>


                    <div className="card">

                        <h3>
                            🌍 Multiple Languages
                        </h3>

                        <p>
                            Support for Indian
                            regional languages.
                        </p>

                    </div>

                </div>

            </div>


            {/* =========================================
                FOOTER
            ========================================= */}

            <footer>

                <h3>
                    🌱 FasalRakshak
                </h3>

                <p>
                    Smart agriculture support
                    platform for better crop health.
                </p>

                <p>
                    IMD warning data is used
                    for weather alerts.
                </p>

            </footer>

        </>

    );
}


export default Home;