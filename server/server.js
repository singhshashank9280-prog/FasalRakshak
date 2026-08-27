import express from "express";
import cors from "cors";
import webpush from "web-push";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";


// ======================================================
// BASIC SETUP
// ======================================================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.join(__dirname, ".env")
});

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;


// ======================================================
// VAPID
// ======================================================

if (
    !process.env.VAPID_PUBLIC_KEY ||
    !process.env.VAPID_PRIVATE_KEY
) {
    console.error("❌ VAPID keys are missing.");
    process.exit(1);
}

webpush.setVapidDetails(
    "mailto:fasalrakshak@gmail.com",
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
);


// ======================================================
// FILES
// ======================================================

const subscriptionsFile = path.join(
    __dirname,
    "subscriptions.json"
);

const farmersFile = path.join(
    __dirname,
    "farmers.json"
);

if (!fs.existsSync(subscriptionsFile)) {
    fs.writeFileSync(
        subscriptionsFile,
        JSON.stringify([], null, 2)
    );
}

if (!fs.existsSync(farmersFile)) {
    fs.writeFileSync(
        farmersFile,
        JSON.stringify([], null, 2)
    );
}


// ======================================================
// FILE HELPERS
// ======================================================

function readFile(file) {
    try {
        return JSON.parse(
            fs.readFileSync(file, "utf8")
        );
    } catch {
        return [];
    }
}

function writeFile(file, data) {
    fs.writeFileSync(
        file,
        JSON.stringify(data, null, 2)
    );
}


// ======================================================
// IMD
// ======================================================

const IMD_API =
    "https://mausam.imd.gov.in/api/warnings_district_api.php";


// ======================================================
// WARNING INFORMATION
// ======================================================

const WARNING_INFO = {

    1: {
        name: "No Warning",
        advice: "No significant weather warning."
    },

    2: {
        name: "Heavy Rain",
        advice:
            "Heavy rainfall is expected. Protect crops from excess water and avoid unnecessary field work."
    },

    3: {
        name: "Heavy Snow",
        advice:
            "Heavy snowfall is expected. Protect sensitive crops."
    },

    4: {
        name: "Thunderstorm & Lightning",
        advice:
            "Thunderstorms and lightning are expected. Avoid working in open fields during lightning."
    },

    5: {
        name: "Hailstorm",
        advice:
            "Hailstorm is expected. Protect vulnerable crops and seedlings."
    },

    6: {
        name: "Dust Storm",
        advice:
            "Dust storm conditions are expected. Protect young crops and equipment."
    },

    7: {
        name: "Dust Raising Winds",
        advice:
            "Strong dust-raising winds are expected. Secure farm equipment."
    },

    8: {
        name: "Strong Surface Winds",
        advice:
            "Strong winds are expected. Secure farm equipment and vulnerable crops."
    },

    9: {
        name: "Heat Wave",
        advice:
            "Heat wave conditions are expected. Protect crops from heat stress and provide irrigation where appropriate."
    },

    10: {
        name: "Hot Day",
        advice:
            "Hot conditions are expected. Monitor crops for heat stress."
    },

    11: {
        name: "Warm Night",
        advice:
            "Warm night conditions are expected."
    },

    12: {
        name: "Cold Wave",
        advice:
            "Cold wave conditions are expected. Protect temperature-sensitive crops."
    },

    13: {
        name: "Cold Day",
        advice:
            "Cold day conditions are expected. Protect sensitive crops."
    },

    14: {
        name: "Ground Frost",
        advice:
            "Ground frost is expected. Protect sensitive crops."
    },

    15: {
        name: "Fog",
        advice:
            "Foggy conditions are expected. Take care during field and transport activities."
    },

    16: {
        name: "Very Heavy Rain",
        advice:
            "Very heavy rainfall is expected. Protect crops from waterlogging and secure harvested produce."
    },

    17: {
        name: "Extremely Heavy Rain",
        advice:
            "Extremely heavy rainfall is expected. Move harvested produce to safe storage and avoid unnecessary field work."
    }
};


// ======================================================
// IMD COLOUR
// ======================================================

const COLOURS = {

    1: {
        name: "Red",
        emoji: "🔴"
    },

    2: {
        name: "Orange",
        emoji: "🟠"
    },

    3: {
        name: "Yellow",
        emoji: "🟡"
    },

    4: {
        name: "Green",
        emoji: "🟢"
    }

};


// ======================================================
// NORMALIZE DISTRICT
// ======================================================

function normalizeDistrict(value) {

    if (!value) {
        return "";
    }

    return String(value)
        .toLowerCase()
        .replace(/\bdistrict\b/g, "")
        .replace(/[^a-z0-9]/g, "")
        .trim();
}


// ======================================================
// GET DISTRICT FROM IMD RECORD
// ======================================================

function getDistrict(record) {

    return (
        record.District ||
        record.district ||
        record.DISTRICT ||
        record.District_Name ||
        record.district_name ||
        ""
    );
}


// ======================================================
// FETCH IMD DATA
// ======================================================

async function fetchIMDData() {

    console.log(
        "🌦️ Fetching latest IMD district warnings..."
    );

    const response = await fetch(IMD_API);

    if (!response.ok) {
        throw new Error(
            `IMD API HTTP ${response.status}`
        );
    }

    const data = await response.json();

    if (Array.isArray(data)) {
        return data;
    }

    if (Array.isArray(data.data)) {
        return data.data;
    }

    if (Array.isArray(data.result)) {
        return data.result;
    }

    return [];
}


// ======================================================
// FIND DISTRICT
// ======================================================

function findDistrictRecord(
    records,
    district
) {

    const wanted =
        normalizeDistrict(district);

    return records.find(record => {

        const current =
            normalizeDistrict(
                getDistrict(record)
            );

        return (
            current === wanted
        );
    });
}


// ======================================================
// PARSE WARNING CODE
// ======================================================

function parseCodes(value) {

    if (
        value === undefined ||
        value === null
    ) {
        return [];
    }

    return String(value)
        .split(",")
        .map(x => Number(x.trim()))
        .filter(x => Number.isFinite(x));
}


// ======================================================
// GET WARNING
// ======================================================

function extractWarning(record) {

    if (!record) {
        return null;
    }

    const codes = parseCodes(
        record.Day_1 ??
        record.day_1 ??
        record.DAY_1
    );

    if (codes.length === 0) {
        return null;
    }

    const validCodes =
        codes.filter(code => code !== 1);

    if (validCodes.length === 0) {
        return null;
    }

    /*
        Different versions of the IMD response
        can expose colour in slightly different
        names. Try the common fields.
    */

    const colour = Number(
        record.Day_1_Color ??
        record.Day1_Color ??
        record.day_1_color ??
        record.day1_color ??
        record.Day_1_colour ??
        record.Day1_colour ??
        3
    );

    const code =
        validCodes[0];

    const warning =
        WARNING_INFO[code] ||
        {
            name: "Weather Warning",
            advice:
                "Adverse weather conditions are expected."
        };

    const colourInfo =
        COLOURS[colour] ||
        COLOURS[3];

    return {

        code,

        name:
            warning.name,

        advice:
            warning.advice,

        colour:

            colourInfo.name,

        colourCode:
            colour,

        emoji:
            colourInfo.emoji,

        district:
            getDistrict(record)

    };
}


// ======================================================
// CREATE NOTIFICATION
// ======================================================

function createNotification(
    warning
) {

    return {

        title:
            `${warning.emoji} IMD ${warning.colour} Warning`,

        message:
            `${warning.name} is expected in ${warning.district}. ${warning.advice}`,

        url:
            "/",

        warning

    };
}


// ======================================================
// PUSH NOTIFICATION
// ======================================================

async function sendPush(
    subscription,
    notification
) {

    const payload =
        JSON.stringify({

            title:
                notification.title,

            body:
                notification.message,

            url:
                notification.url

        });

    try {

        await webpush.sendNotification(
            subscription,
            payload,
            {
                TTL: 3600,
                urgency: "high"
            }
        );

        return true;

    } catch (error) {

        console.error(
            "❌ Push error:",
            error.statusCode,
            error.message
        );

        return false;
    }
}


// ======================================================
// HOME
// ======================================================

app.get("/", (req, res) => {

    res.json({

        success: true,

        service:
            "FasalRakshak Notification Server",

        imd:
            "Enabled",

        port:
            PORT

    });

});


// ======================================================
// PUBLIC VAPID KEY
// ======================================================

app.get(
    "/api/notifications/public-key",
    (req, res) => {

        res.json({

            success: true,

            publicKey:
                process.env.VAPID_PUBLIC_KEY

        });

    }
);


// ======================================================
// SAVE SUBSCRIPTION
// ======================================================

app.post(
    "/api/notifications/subscribe",
    (req, res) => {

        try {

            const subscription =
                req.body;

            if (
                !subscription ||
                !subscription.endpoint
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Invalid subscription."

                });

            }

            const subscriptions =
                readFile(
                    subscriptionsFile
                );

            const exists =
                subscriptions.some(
                    item =>
                        item.endpoint ===
                        subscription.endpoint
                );

            if (!exists) {

                subscriptions.push(
                    subscription
                );

                writeFile(
                    subscriptionsFile,
                    subscriptions
                );

                console.log(
                    "✅ Push subscription saved."
                );
            }

            res.json({

                success: true,

                message:
                    "Subscription saved."

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({

                success: false,

                message:
                    "Could not save subscription."

            });
        }

    }
);


// ======================================================
// REGISTER FARMER
// ======================================================

app.post(
    "/api/notifications/register-location",
    (req, res) => {

        try {

            const {

                endpoint,

                district,

                state,

                latitude,

                longitude

            } = req.body;

            if (
                !endpoint ||
                !district
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Endpoint and district are required."

                });

            }

            const farmers =
                readFile(
                    farmersFile
                );

            const farmer = {

                endpoint,

                district,

                state:
                    state || "",

                latitude:
                    Number(latitude),

                longitude:
                    Number(longitude),

                updatedAt:
                    new Date().toISOString()

            };

            const index =
                farmers.findIndex(
                    item =>
                        item.endpoint ===
                        endpoint
                );

            if (index >= 0) {

                farmers[index] =
                    farmer;

            } else {

                farmers.push(
                    farmer
                );

            }

            writeFile(
                farmersFile,
                farmers
            );

            console.log(
                `📍 Farmer registered: ${district}, ${state}`
            );

            res.json({

                success: true,

                message:
                    "Farmer registered for IMD alerts.",

                district,

                state

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({

                success: false,

                message:
                    "Could not register farmer."

            });
        }

    }
);


// ======================================================
// GET CURRENT IMD WARNING FOR DISTRICT
// ======================================================

app.get(
    "/api/imd/warning",
    async (req, res) => {

        try {

            const district =
                req.query.district;

            if (!district) {

                return res.status(400).json({

                    success: false,

                    message:
                        "District is required."

                });

            }

            const records =
                await fetchIMDData();

            console.log(
                `🔎 Searching IMD for: ${district}`
            );

            const record =
                findDistrictRecord(
                    records,
                    district
                );

            if (!record) {

                return res.json({

                    success: true,

                    found: false,

                    district,

                    warning: null,

                    message:
                        "No IMD district record found."

                });

            }

            const warning =
                extractWarning(record);

            return res.json({

                success: true,

                found: true,

                district,

                warning,

                raw: record

            });

        } catch (error) {

            console.error(
                "❌ IMD error:",
                error.message
            );

            res.status(500).json({

                success: false,

                message:
                    "Could not fetch IMD data.",

                error:
                    error.message

            });

        }

    }
);


// ======================================================
// TEST IMD FOR DISTRICT
// ======================================================

app.post(
    "/api/imd/check",
    async (req, res) => {

        try {

            const district =
                req.body.district;

            if (!district) {

                return res.status(400).json({

                    success: false,

                    message:
                        "District required."

                });

            }

            const records =
                await fetchIMDData();

            const record =
                findDistrictRecord(
                    records,
                    district
                );

            if (!record) {

                return res.json({

                    success: true,

                    found: false,

                    district,

                    warning: null

                });

            }

            const warning =
                extractWarning(record);

            res.json({

                success: true,

                found: true,

                district,

                warning,

                raw: record

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({

                success: false,

                message:
                    error.message

            });

        }

    }
);


// ======================================================
// DUPLICATE ALERT PROTECTION
// ======================================================

const sentAlerts =
    new Map();

const ALERT_COOLDOWN =
    6 * 60 * 60 * 1000;


// ======================================================
// AUTOMATIC IMD MONITORING
// ======================================================

async function checkAllFarmers() {

    try {

        const farmers =
            readFile(
                farmersFile
            );

        const subscriptions =
            readFile(
                subscriptionsFile
            );

        if (
            farmers.length === 0
        ) {

            console.log(
                "ℹ️ No farmers registered yet."
            );

            return;
        }

        console.log(
            "========================================"
        );

        console.log(
            "🌦️ Checking IMD warnings..."
        );

        const records =
            await fetchIMDData();

        console.log(
            `📡 IMD records: ${records.length}`
        );

        for (
            const farmer of farmers
        ) {

            const record =
                findDistrictRecord(
                    records,
                    farmer.district
                );

            if (!record) {

                console.log(
                    `⚠️ No IMD record for ${farmer.district}`
                );

                continue;
            }

            const warning =
                extractWarning(record);

            if (!warning) {

                console.log(
                    `🟢 No active warning for ${farmer.district}`
                );

                continue;
            }

            console.log(

                `⚠️ ${farmer.district}: ${warning.name} (${warning.colour})`

            );

            const subscription =
                subscriptions.find(
                    item =>
                        item.endpoint ===
                        farmer.endpoint
                );

            if (!subscription) {

                continue;
            }

            const alertKey =
                `${farmer.endpoint}-${farmer.district}-${warning.code}-${warning.colourCode}`;

            const previous =
                sentAlerts.get(
                    alertKey
                );

            if (
                previous &&
                Date.now() - previous <
                ALERT_COOLDOWN
            ) {

                console.log(
                    "⏳ Duplicate alert skipped."
                );

                continue;
            }

            const notification =
                createNotification(
                    warning
                );

            const success =
                await sendPush(
                    subscription,
                    notification
                );

            if (success) {

                sentAlerts.set(
                    alertKey,
                    Date.now()
                );

                console.log(
                    `🔔 Notification sent to ${farmer.district}`
                );

            }

        }

        console.log(
            "========================================"
        );

    } catch (error) {

        console.error(
            "❌ Automatic IMD check failed:",
            error.message
        );

    }

}


// ======================================================
// START
// ======================================================

app.listen(
    PORT,
    () => {

        console.log(
            "========================================"
        );

        console.log(
            "🌱 FasalRakshak Notification Server"
        );

        console.log(
            `🚀 Running on http://localhost:${PORT}`
        );

        console.log(
            "🌦️ IMD monitoring enabled"
        );

        console.log(
            "⏱️ Checking every 15 minutes"
        );

        console.log(
            "========================================"
        );

        // First check
        checkAllFarmers();

        // Every 15 minutes
        setInterval(
            checkAllFarmers,
            15 * 60 * 1000
        );

    }
);