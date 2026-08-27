const API_BASE =
    import.meta.env.VITE_API_BASE ||
    "http://localhost:5000";


// ==========================================
// CONVERT BASE64 VAPID KEY
// ==========================================

function urlBase64ToUint8Array(
    base64String
) {

    const padding =
        "=".repeat(
            (4 -
                (base64String.length %
                    4)) %
            4
        );

    const base64 =
        (
            base64String +
            padding
        )
            .replace(/-/g, "+")
            .replace(/_/g, "/");

    const rawData =
        window.atob(base64);

    const outputArray =
        new Uint8Array(
            rawData.length
        );

    for (
        let i = 0;
        i < rawData.length;
        ++i
    ) {

        outputArray[i] =
            rawData.charCodeAt(i);

    }

    return outputArray;
}


// ==========================================
// REGISTER SERVICE WORKER
// ==========================================

export async function
registerNotificationServiceWorker() {

    if (
        !("serviceWorker" in navigator)
    ) {

        throw new Error(
            "Service workers are not supported."
        );

    }

    const registration =
        await navigator.serviceWorker.register(
            "/sw.js"
        );

    console.log(
        "Service Worker registered:",
        registration
    );

    return registration;
}


// ==========================================
// GET PUBLIC VAPID KEY
// ==========================================

async function
getPublicVapidKey() {

    const response =
        await fetch(
            `${API_BASE}/api/notifications/public-key`
        );

    if (!response.ok) {

        throw new Error(
            "Could not get VAPID public key"
        );

    }

    const data =
        await response.json();

    return data.publicKey;
}


// ==========================================
// SUBSCRIBE FARMER
// ==========================================

export async function
subscribeToNotifications() {

    if (
        !("Notification" in window)
    ) {

        throw new Error(
            "Notifications are not supported."
        );

    }

    if (
        !("serviceWorker" in navigator)
    ) {

        throw new Error(
            "Service workers are not supported."
        );

    }

    // Ask user permission

    const permission =
        await Notification.requestPermission();

    if (
        permission !== "granted"
    ) {

        throw new Error(
            "Notification permission was denied."
        );

    }

    // Register service worker

    const registration =
        await registerNotificationServiceWorker();

    // Get VAPID public key

    const publicKey =
        await getPublicVapidKey();

    // Check existing subscription

    let subscription =
        await registration.pushManager.getSubscription();

    // Create subscription if needed

    if (!subscription) {

        subscription =
            await registration.pushManager.subscribe({

                userVisibleOnly: true,

                applicationServerKey:
                    urlBase64ToUint8Array(
                        publicKey
                    )

            });

    }

    // Send subscription to backend

    const response =
        await fetch(
            `${API_BASE}/api/notifications/subscribe`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(
                        subscription
                    )
            }
        );

    if (!response.ok) {

        throw new Error(
            "Could not save notification subscription."
        );

    }

    const result =
        await response.json();

    console.log(
        "Notification subscription:",
        result
    );

    return subscription;
}


// ==========================================
// CHECK SUBSCRIPTION STATUS
// ==========================================

export async function
getNotificationStatus() {

    if (
        !("serviceWorker" in navigator)
    ) {

        return false;

    }

    try {

        const registration =
            await navigator.serviceWorker.getRegistration(
                "/"
            );

        if (!registration) {
            return false;
        }

        const subscription =
            await registration.pushManager.getSubscription();

        return !!subscription;

    } catch (error) {

        console.error(
            "Notification status error:",
            error
        );

        return false;

    }
}


// ==========================================
// UNSUBSCRIBE
// ==========================================

export async function
unsubscribeFromNotifications() {

    if (
        !("serviceWorker" in navigator)
    ) {

        return;

    }

    const registration =
        await navigator.serviceWorker.getRegistration(
            "/"
        );

    if (!registration) {
        return;
    }

    const subscription =
        await registration.pushManager.getSubscription();

    if (subscription) {

        await subscription.unsubscribe();

    }

}