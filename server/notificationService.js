import webpush from "web-push";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const subscriptionsFile = path.join(
    __dirname,
    "subscriptions.json"
);

function getSubscriptions() {
    try {
        if (!fs.existsSync(subscriptionsFile)) {
            return [];
        }

        const data = fs.readFileSync(
            subscriptionsFile,
            "utf8"
        );

        if (!data.trim()) {
            return [];
        }

        return JSON.parse(data);
    } catch (error) {
        console.error(
            "Error reading subscriptions:",
            error
        );

        return [];
    }
}

function saveSubscriptions(subscriptions) {
    fs.writeFileSync(
        subscriptionsFile,
        JSON.stringify(subscriptions, null, 2)
    );
}

export async function sendNotification(
    title,
    message,
    url = "/"
) {
    const subscriptions = getSubscriptions();

    if (subscriptions.length === 0) {
        console.log("No subscribed farmers.");

        return {
            sent: 0,
            total: 0
        };
    }

    const payload = JSON.stringify({
        title: title,
        body: message,
        url: url
    });

    let sent = 0;

    const validSubscriptions = [];

    for (const subscription of subscriptions) {
        try {
            await webpush.sendNotification(
                subscription,
                payload,
                {
                    TTL: 3600,
                    urgency: "high"
                }
            );

            validSubscriptions.push(subscription);
            sent++;

        } catch (error) {
            console.error(
                "Push notification error:",
                error.statusCode,
                error.message
            );

            /*
             * 404 / 410 means the subscription
             * is no longer valid.
             *
             * We remove it from the file.
             */

            if (
                error.statusCode !== 404 &&
                error.statusCode !== 410
            ) {
                validSubscriptions.push(subscription);
            }
        }
    }

    saveSubscriptions(validSubscriptions);

    console.log(
        `Notifications sent: ${sent}/${subscriptions.length}`
    );

    return {
        sent: sent,
        total: subscriptions.length
    };
}