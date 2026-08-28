import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CropCalendar() {

    // ========================================================
    // CROP GROWTH STAGE DATA
    // ========================================================

    const CROP_STAGE_DATA = {

        Wheat: {
            totalDays: 120,
            stages: [
                { name: "Germination", start: 0, end: 10, tempMin: 10, tempMax: 25, rainMax: 30 },
                { name: "Vegetative Growth", start: 10, end: 60, tempMin: 15, tempMax: 25, rainMax: 40 },
                { name: "Flowering", start: 60, end: 90, tempMin: 18, tempMax: 24, rainMax: 20 },
                { name: "Grain Filling", start: 90, end: 110, tempMin: 16, tempMax: 22, rainMax: 15 },
                { name: "Maturity / Harvest", start: 110, end: 120, tempMin: 20, tempMax: 30, rainMax: 10 }
            ]
        },

        Rice: {
            totalDays: 130,
            stages: [
                { name: "Germination", start: 0, end: 12, tempMin: 20, tempMax: 35, rainMax: 60 },
                { name: "Vegetative Growth", start: 12, end: 55, tempMin: 22, tempMax: 32, rainMax: 80 },
                { name: "Flowering", start: 55, end: 85, tempMin: 24, tempMax: 32, rainMax: 50 },
                { name: "Grain Filling", start: 85, end: 115, tempMin: 20, tempMax: 30, rainMax: 30 },
                { name: "Maturity / Harvest", start: 115, end: 130, tempMin: 20, tempMax: 32, rainMax: 15 }
            ]
        },

        Maize: {
            totalDays: 110,
            stages: [
                { name: "Germination", start: 0, end: 8, tempMin: 15, tempMax: 30, rainMax: 30 },
                { name: "Vegetative Growth", start: 8, end: 45, tempMin: 18, tempMax: 32, rainMax: 45 },
                { name: "Flowering (Tasseling)", start: 45, end: 65, tempMin: 20, tempMax: 30, rainMax: 25 },
                { name: "Grain Filling", start: 65, end: 95, tempMin: 18, tempMax: 28, rainMax: 20 },
                { name: "Maturity / Harvest", start: 95, end: 110, tempMin: 18, tempMax: 30, rainMax: 10 }
            ]
        },

        Cotton: {
            totalDays: 165,
            stages: [
                { name: "Germination", start: 0, end: 12, tempMin: 18, tempMax: 32, rainMax: 25 },
                { name: "Vegetative Growth", start: 12, end: 60, tempMin: 20, tempMax: 35, rainMax: 35 },
                { name: "Flowering & Boll Formation", start: 60, end: 110, tempMin: 21, tempMax: 33, rainMax: 30 },
                { name: "Boll Maturity", start: 110, end: 150, tempMin: 18, tempMax: 30, rainMax: 15 },
                { name: "Harvest", start: 150, end: 165, tempMin: 18, tempMax: 32, rainMax: 10 }
            ]
        },

        Soybean: {
            totalDays: 100,
            stages: [
                { name: "Germination", start: 0, end: 8, tempMin: 18, tempMax: 30, rainMax: 40 },
                { name: "Vegetative Growth", start: 8, end: 40, tempMin: 20, tempMax: 30, rainMax: 45 },
                { name: "Flowering & Pod Set", start: 40, end: 65, tempMin: 20, tempMax: 28, rainMax: 35 },
                { name: "Pod Filling", start: 65, end: 90, tempMin: 18, tempMax: 27, rainMax: 25 },
                { name: "Maturity / Harvest", start: 90, end: 100, tempMin: 18, tempMax: 30, rainMax: 10 }
            ]
        },

        Groundnut: {
            totalDays: 115,
            stages: [
                { name: "Germination", start: 0, end: 10, tempMin: 20, tempMax: 32, rainMax: 30 },
                { name: "Vegetative Growth", start: 10, end: 45, tempMin: 22, tempMax: 32, rainMax: 35 },
                { name: "Flowering & Pegging", start: 45, end: 75, tempMin: 22, tempMax: 30, rainMax: 25 },
                { name: "Pod Development", start: 75, end: 100, tempMin: 20, tempMax: 28, rainMax: 20 },
                { name: "Maturity / Harvest", start: 100, end: 115, tempMin: 20, tempMax: 32, rainMax: 10 }
            ]
        },

        Mustard: {
            totalDays: 105,
            stages: [
                { name: "Germination", start: 0, end: 8, tempMin: 10, tempMax: 25, rainMax: 20 },
                { name: "Vegetative Growth", start: 8, end: 45, tempMin: 12, tempMax: 25, rainMax: 25 },
                { name: "Flowering", start: 45, end: 70, tempMin: 12, tempMax: 22, rainMax: 15 },
                { name: "Pod Filling", start: 70, end: 95, tempMin: 10, tempMax: 22, rainMax: 10 },
                { name: "Maturity / Harvest", start: 95, end: 105, tempMin: 15, tempMax: 28, rainMax: 5 }
            ]
        },

        Potato: {
            totalDays: 95,
            stages: [
                { name: "Sprouting", start: 0, end: 10, tempMin: 12, tempMax: 24, rainMax: 25 },
                { name: "Vegetative Growth", start: 10, end: 35, tempMin: 15, tempMax: 24, rainMax: 35 },
                { name: "Tuber Initiation", start: 35, end: 55, tempMin: 15, tempMax: 22, rainMax: 30 },
                { name: "Tuber Bulking", start: 55, end: 80, tempMin: 15, tempMax: 22, rainMax: 25 },
                { name: "Maturity / Harvest", start: 80, end: 95, tempMin: 15, tempMax: 25, rainMax: 10 }
            ]
        },

        Sugarcane: {
            totalDays: 330,
            stages: [
                { name: "Germination", start: 0, end: 35, tempMin: 20, tempMax: 32, rainMax: 40 },
                { name: "Tillering", start: 35, end: 120, tempMin: 22, tempMax: 33, rainMax: 50 },
                { name: "Grand Growth", start: 120, end: 240, tempMin: 22, tempMax: 34, rainMax: 60 },
                { name: "Maturity", start: 240, end: 300, tempMin: 18, tempMax: 30, rainMax: 30 },
                { name: "Harvest", start: 300, end: 330, tempMin: 18, tempMax: 32, rainMax: 15 }
            ]
        },

        Barley: {
            totalDays: 110,
            stages: [
                { name: "Germination", start: 0, end: 10, tempMin: 8, tempMax: 22, rainMax: 25 },
                { name: "Vegetative Growth", start: 10, end: 55, tempMin: 12, tempMax: 24, rainMax: 35 },
                { name: "Flowering", start: 55, end: 80, tempMin: 15, tempMax: 24, rainMax: 15 },
                { name: "Grain Filling", start: 80, end: 100, tempMin: 14, tempMax: 22, rainMax: 10 },
                { name: "Maturity / Harvest", start: 100, end: 110, tempMin: 18, tempMax: 28, rainMax: 5 }
            ]
        }

    };


    // ========================================================
    // FARMER CONDITION OPTIONS
    // ========================================================

    const FARMER_CONDITION_OPTIONS = [
        "Healthy",
        "Leaf Yellowing",
        "Wilting",
        "Pest Damage",
        "Waterlogging",
        "Stunted Growth"
    ];


    // ========================================================
    // IRRIGATION / TASK DATA
    // ========================================================

    const CROP_TASK_INFO = {

        Wheat: {
            irrigationIntervalDays: 12,
            stopIrrigationDaysBeforeHarvest: 15
        },

        Rice: {
            irrigationIntervalDays: 4,
            stopIrrigationDaysBeforeHarvest: 10
        },

        Maize: {
            irrigationIntervalDays: 8,
            stopIrrigationDaysBeforeHarvest: 12
        },

        Cotton: {
            irrigationIntervalDays: 10,
            stopIrrigationDaysBeforeHarvest: 20
        },

        Soybean: {
            irrigationIntervalDays: 8,
            stopIrrigationDaysBeforeHarvest: 12
        },

        Groundnut: {
            irrigationIntervalDays: 8,
            stopIrrigationDaysBeforeHarvest: 15
        },

        Mustard: {
            irrigationIntervalDays: 12,
            stopIrrigationDaysBeforeHarvest: 15
        },

        Potato: {
            irrigationIntervalDays: 6,
            stopIrrigationDaysBeforeHarvest: 10
        },

        Sugarcane: {
            irrigationIntervalDays: 10,
            stopIrrigationDaysBeforeHarvest: 25
        },

        Barley: {
            irrigationIntervalDays: 12,
            stopIrrigationDaysBeforeHarvest: 15
        }

    };


    // ========================================================
    // STATE
    // ========================================================

    const [crop, setCrop] = useState("");
    const [location, setLocation] = useState("");
    const [sowingDate, setSowingDate] = useState("");
    const [farmerCondition, setFarmerCondition] =
        useState("Healthy");

    const [weather, setWeather] = useState(null);
    const [weatherLoading, setWeatherLoading] =
        useState(false);

    const [weatherError, setWeatherError] =
        useState("");

    const [result, setResult] = useState(null);


    // ========================================================
    // LOAD SAVED DATA
    // ========================================================

    useEffect(() => {

        const savedProfile =
            localStorage.getItem("farmProfile");

        if (savedProfile) {

            try {

                const profile =
                    JSON.parse(savedProfile);

                if (profile.locationSub) {

                    setLocation(
                        profile.locationSub
                    );

                }
                else if (
                    profile.location &&
                    profile.location !== "Not set"
                ) {

                    setLocation(
                        profile.location
                    );

                }

            }
            catch (error) {

                console.error(
                    "Failed to load farm profile:",
                    error
                );

            }

        }


        const savedCalendar =
            localStorage.getItem(
                "cropCalendarProfile"
            );

        if (!savedCalendar) {
            return;
        }

        try {

            const saved =
                JSON.parse(savedCalendar);

            if (saved.crop) {
                setCrop(saved.crop);
            }

            if (saved.location) {
                setLocation(saved.location);
            }

            if (saved.sowingDate) {
                setSowingDate(saved.sowingDate);
            }

            if (saved.farmerCondition) {
                setFarmerCondition(
                    saved.farmerCondition
                );
            }

        }
        catch (error) {

            console.error(
                "Failed to load crop calendar profile:",
                error
            );

        }

    }, []);


    // ========================================================
    // WEATHER LOOKUP
    // ========================================================

    const fetchWeatherForCurrentLocation = () => {

        if (!navigator.geolocation) {

            setWeatherError(
                "Geolocation is not supported on this device."
            );

            return;
        }

        setWeatherLoading(true);
        setWeatherError("");

        navigator.geolocation.getCurrentPosition(

            async (position) => {

                try {

                    const {
                        latitude,
                        longitude
                    } = position.coords;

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

                    setWeather({

                        temp:
                            current.temperature_2m,

                        humidity:
                            current.relative_humidity_2m,

                        precipitation:
                            current.precipitation

                    });

                }
                catch (error) {

                    console.error(
                        "Weather fetch failed:",
                        error
                    );

                    setWeatherError(
                        "Could not fetch live weather. You can still run the check without it."
                    );

                }
                finally {

                    setWeatherLoading(false);

                }

            },

            () => {

                setWeatherError(
                    "Location permission denied. You can still run the check without live weather."
                );

                setWeatherLoading(false);

            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 300000
            }

        );

    };


    // ========================================================
    // DAYS SINCE SOWING
    // ========================================================

    const getDaysSinceSowing = (dateString) => {

        if (!dateString) {
            return null;
        }

        const sown =
            new Date(dateString);

        const today =
            new Date();

        sown.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        const diffMs =
            today - sown;

        return Math.round(
            diffMs /
            (1000 * 60 * 60 * 24)
        );

    };


    // ========================================================
    // GET GROWTH STAGE
    // ========================================================

    const getGrowthStage = (
        cropName,
        days
    ) => {

        const cropData =
            CROP_STAGE_DATA[cropName];

        if (!cropData || days === null) {
            return null;
        }

        if (days < 0) {

            return {

                name: "Not Sown Yet",

                progressPercent: 0

            };

        }

        if (days >= cropData.totalDays) {

            return {

                name: "Past Harvest Window",

                progressPercent: 100

            };

        }

        const stage =
            cropData.stages.find(
                (s) =>
                    days >= s.start &&
                    days < s.end
            ) ||
            cropData.stages[
                cropData.stages.length - 1
            ];

        const progressPercent =
            Math.min(
                100,
                Math.round(
                    (days / cropData.totalDays) * 100
                )
            );

        return {

            ...stage,

            progressPercent,

            daysIntoStage:
                days - stage.start

        };

    };


    // ========================================================
    // SIMULATED VEGETATION INDEX
    // ========================================================

    const getSimulatedVegetationIndex = (
        seedString
    ) => {

        let hash = 0;

        for (
            let i = 0;
            i < seedString.length;
            i++
        ) {

            hash =
                (
                    hash * 31 +
                    seedString.charCodeAt(i)
                ) % 1000;

        }

        const index =
            0.30 +
            (hash / 1000) * 0.55;

        return Math.round(
            index * 100
        ) / 100;

    };


    // ========================================================
    // GENERATE TASK SCHEDULE
    // ========================================================

    const generateTaskSchedule = (
        cropName,
        sowingDateString
    ) => {

        const cropData =
            CROP_STAGE_DATA[cropName];

        const taskInfo =
            CROP_TASK_INFO[cropName];

        if (!cropData || !taskInfo) {
            return [];
        }

        const sowing =
            new Date(sowingDateString);

        const tasks = [];

        const addTask = (
            dayOffset,
            type,
            note
        ) => {

            const date =
                new Date(sowing);

            date.setDate(
                date.getDate() + dayOffset
            );

            tasks.push({

                dayOffset,
                date,
                type,
                note

            });

        };


        const [
            germination,
            vegetative,
            flowering,
            grainFilling
        ] = cropData.stages;


        // FERTILIZER

        addTask(
            0,
            "Fertilizer",
            "Apply basal fertilizer dose at sowing."
        );

        if (vegetative) {

            addTask(

                Math.round(
                    vegetative.start +
                    (
                        vegetative.end -
                        vegetative.start
                    ) * 0.3
                ),

                "Fertilizer",

                "Apply first top-dress fertilizer (nitrogen) during vegetative growth."

            );

        }


        if (flowering) {

            addTask(

                flowering.start,

                "Fertilizer",

                "Apply second top-dress fertilizer ahead of flowering."

            );

        }


        // PEST CHECK

        if (vegetative) {

            addTask(

                vegetative.start + 10,

                "Pesticide / Pest Check",

                "Scout for early-stage pests and disease symptoms."

            );

        }


        if (flowering) {

            addTask(

                flowering.start,

                "Pesticide / Pest Check",

                "Check for flowering-stage pests — a critical yield-impact window."

            );

        }


        if (grainFilling) {

            addTask(

                grainFilling.start +
                Math.round(
                    (
                        grainFilling.end -
                        grainFilling.start
                    ) / 2
                ),

                "Pesticide / Pest Check",

                "Mid grain-filling pest and disease check."

            );

        }


        // IRRIGATION

        const lastIrrigationDay =
            cropData.totalDays -
            taskInfo.stopIrrigationDaysBeforeHarvest;


        for (
            let day =
                taskInfo.irrigationIntervalDays;

            day <= lastIrrigationDay;

            day +=
                taskInfo.irrigationIntervalDays
        ) {

            addTask(

                day,

                "Irrigation",

                "Scheduled irrigation for this growth stage."

            );

        }


        tasks.sort(
            (a, b) =>
                a.dayOffset -
                b.dayOffset
        );

        return tasks;

    };


    // ========================================================
    // TASK STATUS
    // ========================================================

    const getTaskStatus = (date) => {

        const today =
            new Date();

        today.setHours(
            0,
            0,
            0,
            0
        );

        const taskDate =
            new Date(date);

        taskDate.setHours(
            0,
            0,
            0,
            0
        );

        if (
            taskDate <
            today
        ) {

            return "Overdue";

        }

        if (
            taskDate.getTime() ===
            today.getTime()
        ) {

            return "Today";

        }

        return "Upcoming";

    };


    // ========================================================
    // RUN CHECK
    // ========================================================

    const runCheck = () => {

        if (!crop || !sowingDate) {

            setResult({

                error:
                    "Please select a crop and sowing date to continue."

            });

            return;
        }


        const days =
            getDaysSinceSowing(
                sowingDate
            );

        const stage =
            getGrowthStage(
                crop,
                days
            );


        if (
            !stage ||
            stage.name === "Not Sown Yet"
        ) {

            setResult({

                error:
                    "Sowing date can't be in the future for this check."

            });

            return;
        }


        localStorage.setItem(

            "cropCalendarProfile",

            JSON.stringify({

                crop,
                location,
                sowingDate,
                farmerCondition

            })

        );


        const abnormalities = [];


        const vegIndex =
            getSimulatedVegetationIndex(

                `${crop}-${location}-${sowingDate}-${days}`

            );


        // WEATHER CHECK

        if (
            stage.tempMin !== undefined
        ) {

            if (
                weather &&
                weather.temp !== undefined
            ) {

                if (
                    weather.temp <
                    stage.tempMin - 3
                ) {

                    abnormalities.push({

                        source: "Weather",

                        type: "Cold Stress",

                        message:
                            `Current temperature (${Math.round(weather.temp)}°C) is well below the ideal range (${stage.tempMin}-${stage.tempMax}°C) for ${stage.name}.`

                    });

                }
                else if (
                    weather.temp >
                    stage.tempMax + 3
                ) {

                    abnormalities.push({

                        source: "Weather",

                        type: "Heat Stress",

                        message:
                            `Current temperature (${Math.round(weather.temp)}°C) is well above the ideal range (${stage.tempMin}-${stage.tempMax}°C) for ${stage.name}.`

                    });

                }

            }


            if (
                weather &&
                weather.precipitation !== undefined &&
                weather.precipitation >
                stage.rainMax
            ) {

                abnormalities.push({

                    source: "Weather",

                    type: "Waterlogging Risk",

                    message:
                        `Recent rainfall (${weather.precipitation} mm) exceeds the comfortable limit (${stage.rainMax} mm) for ${stage.name}, raising waterlogging/disease risk.`

                });

            }

        }


        // VEGETATION INDEX

        if (vegIndex < 0.45) {

            abnormalities.push({

                source: "Satellite",

                type: "Vegetation Stress",

                message:
                    `Satellite vegetation index is low (${vegIndex}), which can indicate canopy stress or sparse growth for this stage.`

            });

        }


        // FARMER CONDITION

        if (
            farmerCondition !==
            "Healthy"
        ) {

            const FARMER_RISK_TYPE = {

                "Leaf Yellowing":
                    "Nutrient Stress",

                "Wilting":
                    "Water Stress",

                "Pest Damage":
                    "Pest Risk",

                "Waterlogging":
                    "Waterlogging Risk",

                "Stunted Growth":
                    "Growth Stress"

            };


            abnormalities.push({

                source:
                    "Farmer Report",

                type:
                    FARMER_RISK_TYPE[
                        farmerCondition
                    ] ||
                    "Field Issue",

                message:
                    `Field observation reported: ${farmerCondition}.`

            });

        }


        // RISK

        let riskLevel =
            "Low";

        if (
            abnormalities.length === 1
        ) {

            riskLevel =
                "Medium";

        }
        else if (
            abnormalities.length >= 2
        ) {

            riskLevel =
                "High";

        }


        // RECOMMENDATIONS

        const recommendations = [];


        if (
            riskLevel === "Low"
        ) {

            recommendations.push(

                "No abnormal conditions detected. Continue with routine monitoring and normal irrigation/fertilizer schedule for this stage."

            );

        }
        else {

            abnormalities.forEach(
                (item) => {

                    if (
                        item.message.includes(
                            "below the ideal range"
                        )
                    ) {

                        recommendations.push(

                            "Consider protective measures against cold stress (e.g. light irrigation in the evening, mulching, or delaying any pesticide spray until temperatures recover)."

                        );

                    }


                    if (
                        item.message.includes(
                            "above the ideal range"
                        )
                    ) {

                        recommendations.push(

                            "Increase irrigation frequency and consider shade/mulching to reduce heat stress during this stage."

                        );

                    }


                    if (
                        item.message.includes(
                            "waterlogging"
                        )
                    ) {

                        recommendations.push(

                            "Ensure field drainage is clear to prevent waterlogging and root/fungal disease."

                        );

                    }


                    if (
                        item.message.includes(
                            "vegetation index"
                        )
                    ) {

                        recommendations.push(

                            "Inspect the field in person for pest, nutrient deficiency, or water stress symptoms — the low index may reflect an early-stage issue."

                        );

                    }


                    if (
                        item.source ===
                        "Farmer Report"
                    ) {

                        recommendations.push(

                            `Address the reported "${farmerCondition}" symptom — consult the Disease Detection tool if a leaf/plant photo is available.`

                        );

                    }

                }
            );

        }


        const taskSchedule =
            generateTaskSchedule(
                crop,
                sowingDate
            );


        setResult({

            days,

            stage,

            vegIndex,

            abnormalities,

            riskLevel,

            recommendations:
                [
                    ...new Set(
                        recommendations
                    )
                ],

            taskSchedule

        });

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

{/* ==================================================
                HERO
            ================================================== */}

            <section className="hero">

                <h1>
                    Crop Calendar & Risk Alert 📅
                </h1>

                <p>
                    Track your crop's growth stage,
                    monitor field conditions, identify
                    potential risks and receive timely
                    farming recommendations.
                </p>

            </section>


            {/* ================= INPUT FORM ================= */}

            <div className="page-container crop-information">

                <h1>
                    🌾 Crop Information
                </h1>

                <p>
                    Enter your crop details to calculate
                    the current growth stage, identify
                    potential risks and generate a
                    farming task schedule.
                </p>


                <div className="crop-form">

                    {/* CROP */}

                    <div className="form-group">

                        <label>
                            🌱 Select Crop
                        </label>

                        <select
                            value={crop}
                            onChange={(event) =>
                                setCrop(
                                    event.target.value
                                )
                            }
                        >

                            <option value="">
                                Select crop
                            </option>

                            {Object.keys(
                                CROP_STAGE_DATA
                            ).map(
                                (cropName) => (

                                    <option
                                        key={cropName}
                                        value={cropName}
                                    >
                                        {cropName}
                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    {/* LOCATION */}

                    <div className="form-group">

                        <label>
                            📍 Location
                        </label>

                        <input
                            type="text"
                            value={location}
                            onChange={(event) =>
                                setLocation(
                                    event.target.value
                                )
                            }
                            placeholder="Village / District"
                        />

                    </div>


                    {/* SOWING DATE */}

                    <div className="form-group">

                        <label>
                            📅 Sowing Date
                        </label>

                        <input
                            type="date"
                            value={sowingDate}
                            onChange={(event) =>
                                setSowingDate(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* FIELD CONDITION */}

                    <div className="form-group">

                        <label>
                            🌿 Field Condition
                        </label>

                        <select
                            value={
                                farmerCondition
                            }
                            onChange={(event) =>
                                setFarmerCondition(
                                    event.target.value
                                )
                            }
                        >

                            {FARMER_CONDITION_OPTIONS.map(
                                (option) => (

                                    <option
                                        key={option}
                                        value={option}
                                    >
                                        {option}
                                    </option>

                                )
                            )}

                        </select>

                    </div>

                </div>


                {/* ACTION BUTTONS */}

                <div className="calendar-actions">

                    <button
                        onClick={
                            fetchWeatherForCurrentLocation
                        }
                        disabled={
                            weatherLoading
                        }
                    >

                        {weatherLoading
                            ? "📍 Fetching Weather..."
                            : "📍 Use Live Weather"
                        }

                    </button>


                    <button
                        onClick={runCheck}
                    >
                        🔎 Run Crop Calendar Check
                    </button>

                </div>


                {/* WEATHER ERROR */}

                {weatherError && (

                    <p className="weather-error">
                        {weatherError}
                    </p>

                )}


                {/* WEATHER */}

                {weather && (

                    <p className="weather-info">

                        Live weather:{" "}

                        <strong>
                            {Math.round(
                                weather.temp
                            )}°C
                        </strong>

                        , humidity{" "}

                        <strong>
                            {weather.humidity}%
                        </strong>

                        , rain{" "}

                        <strong>
                            {weather.precipitation} mm
                        </strong>

                    </p>

                )}

            </div>


            {/* ================= RESULT ================= */}

            {result && (

                <div className="page-container">

                    <h1>
                        Results
                    </h1>


                    {result.error ? (

                        <div className="result-box">

                            <p>
                                {result.error}
                            </p>

                        </div>

                    ) : (

                        <>

                            {/* SUMMARY */}

                            <div className="farm-context">

                                <div className="farm-card">

                                    <h4>
                                        Days Since Sowing
                                    </h4>

                                    <div className="farm-value">
                                        {result.days}
                                    </div>

                                    <div className="farm-sub">
                                        days
                                    </div>

                                </div>


                                <div className="farm-card">

                                    <h4>
                                        Expected Growth Stage
                                    </h4>

                                    <div className="farm-value">
                                        {result.stage.name}
                                    </div>

                                    <div className="farm-sub">

                                        {
                                            result.stage
                                                .progressPercent
                                        }%
                                        through crop cycle

                                    </div>

                                </div>


                                <div className="farm-card">

                                    <h4>
                                        Satellite Vegetation Index
                                    </h4>

                                    <div className="farm-value">
                                        {result.vegIndex}
                                    </div>

                                    <div className="farm-sub">
                                        simulated NDVI-style score
                                    </div>

                                </div>


                                <div className="farm-card">

                                    <h4>
                                        Risk Level
                                    </h4>

                                    <div
                                        className="farm-value"
                                        style={{
                                            color:
                                                result.riskLevel ===
                                                "High"

                                                    ? "#c0392b"

                                                    : result.riskLevel ===
                                                        "Medium"

                                                        ? "#e67e22"

                                                        : "#2e7d32"
                                        }}
                                    >

                                        {
                                            result.riskLevel
                                        }

                                    </div>

                                    <div className="farm-sub">

                                        {
                                            result.abnormalities
                                                .length
                                        }
                                        abnormal signal(s)

                                    </div>

                                </div>

                            </div>


                            {/* ABNORMALITIES */}

                            <h2
                                style={{
                                    textAlign:
                                        "center",
                                    marginTop:
                                        "10px"
                                }}
                            >
                                Detected Conditions
                            </h2>


                            {result.abnormalities.length === 0 ? (

                                <div className="result-box">

                                    <p>
                                        ✅ No abnormal
                                        conditions detected —
                                        crop appears on track
                                        for this stage.
                                    </p>

                                </div>

                            ) : (

                                <div
                                    className="cards"
                                    style={{
                                        marginTop:
                                            "15px"
                                    }}
                                >

                                    {result.abnormalities.map(
                                        (
                                            item,
                                            index
                                        ) => (

                                            <div
                                                className="card"
                                                key={index}
                                            >

                                                <span
                                                    className="crop-chip"
                                                    style={{
                                                        display:
                                                            "inline-block",
                                                        marginBottom:
                                                            "10px"
                                                    }}
                                                >
                                                    {item.type}
                                                </span>

                                                <h3>
                                                    {item.source}
                                                </h3>

                                                <p>
                                                    {item.message}
                                                </p>

                                            </div>

                                        )
                                    )}

                                </div>

                            )}


                            {/* RECOMMENDATIONS */}

                            <h2
                                style={{
                                    textAlign:
                                        "center",
                                    marginTop:
                                        "25px"
                                }}
                            >
                                Alert & Recommendation
                            </h2>


                            <div className="result-box">

                                <ul
                                    style={{
                                        textAlign:
                                            "left",
                                        paddingLeft:
                                            "20px"
                                    }}
                                >

                                    {
                                        result
                                            .recommendations
                                            .map(
                                                (
                                                    recommendation,
                                                    index
                                                ) => (

                                                    <li
                                                        key={
                                                            index
                                                        }
                                                        style={{
                                                            marginBottom:
                                                                "8px"
                                                        }}
                                                    >
                                                        {
                                                            recommendation
                                                        }
                                                    </li>

                                                )
                                            )
                                    }

                                </ul>

                            </div>


                            {/* TASK CALENDAR */}

                            <h2
                                style={{
                                    textAlign:
                                        "center",
                                    marginTop:
                                        "25px"
                                }}
                            >
                                Crop Task Calendar 🗓️
                            </h2>


                            <p
                                style={{
                                    textAlign:
                                        "center",
                                    fontSize:
                                        "13px",
                                    color:
                                        "#777"
                                }}
                            >
                                Projected dates for
                                irrigation, fertilizer
                                application and
                                pest/disease checks,
                                based on your sowing date.
                            </p>


                            <div
                                style={{
                                    maxWidth:
                                        "700px",
                                    margin:
                                        "20px auto 0"
                                }}
                            >

                                {result.taskSchedule.map(
                                    (
                                        task,
                                        index
                                    ) => {

                                        const status =
                                            getTaskStatus(
                                                task.date
                                            );


                                        const statusColor =
                                            status ===
                                                "Overdue"

                                                ? "#c0392b"

                                                : status ===
                                                    "Today"

                                                    ? "#2e7d32"

                                                    : "#999";


                                        const typeIcon =
                                            task.type ===
                                                "Irrigation"

                                                ? "💧"

                                                : task.type ===
                                                    "Fertilizer"

                                                    ? "🌾"

                                                    : "🐛";


                                        return (

                                            <div
                                                key={
                                                    index
                                                }
                                                className="farm-card"
                                                style={{
                                                    display:
                                                        "flex",
                                                    justifyContent:
                                                        "space-between",
                                                    alignItems:
                                                        "center",
                                                    textAlign:
                                                        "left",
                                                    marginBottom:
                                                        "10px"
                                                }}
                                            >

                                                <div>

                                                    <div
                                                        style={{
                                                            fontWeight:
                                                                600
                                                        }}
                                                    >

                                                        {
                                                            typeIcon
                                                        }{" "}

                                                        {
                                                            task.date.toLocaleDateString(
                                                                "en-IN",
                                                                {
                                                                    day:
                                                                        "numeric",
                                                                    month:
                                                                        "short",
                                                                    year:
                                                                        "numeric"
                                                                }
                                                            )
                                                        }

                                                        {" — "}

                                                        {
                                                            task.type
                                                        }

                                                    </div>


                                                    <div className="farm-sub">
                                                        {
                                                            task.note
                                                        }
                                                    </div>

                                                </div>


                                                <span
                                                    style={{
                                                        color:
                                                            statusColor,
                                                        fontWeight:
                                                            600,
                                                        fontSize:
                                                            "13px",
                                                        whiteSpace:
                                                            "nowrap",
                                                        marginLeft:
                                                            "15px"
                                                    }}
                                                >
                                                    {
                                                        status
                                                    }
                                                </span>

                                            </div>

                                        );

                                    }
                                )}

                            </div>

                        </>

                    )}

                </div>

            )}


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

export default CropCalendar;