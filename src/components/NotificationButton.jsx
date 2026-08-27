import {
    useEffect,
    useState
} from "react";

import {
    subscribeToNotifications,
    getNotificationStatus,
    unsubscribeFromNotifications
} from "../Services/notificationService";


function NotificationButton() {

    const [
        enabled,
        setEnabled
    ] = useState(false);

    const [
        loading,
        setLoading
    ] = useState(false);

    const [
        message,
        setMessage
    ] = useState("");


    // ======================================
    // CHECK CURRENT STATUS
    // ======================================

    useEffect(() => {

        async function checkStatus() {

            const status =
                await getNotificationStatus();

            setEnabled(status);

        }

        checkStatus();

    }, []);


    // ======================================
    // ENABLE NOTIFICATIONS
    // ======================================

    const enableNotifications =
        async () => {

            try {

                setLoading(true);
                setMessage("");

                await subscribeToNotifications();

                setEnabled(true);

                setMessage(
                    "Notifications enabled successfully."
                );

            } catch (error) {

                console.error(
                    error
                );

                setMessage(
                    error.message ||
                    "Could not enable notifications."
                );

            } finally {

                setLoading(false);

            }

        };


    // ======================================
    // DISABLE NOTIFICATIONS
    // ======================================

    const disableNotifications =
        async () => {

            try {

                setLoading(true);
                setMessage("");

                await unsubscribeFromNotifications();

                setEnabled(false);

                setMessage(
                    "Notifications disabled."
                );

            } catch (error) {

                console.error(
                    error
                );

                setMessage(
                    "Could not disable notifications."
                );

            } finally {

                setLoading(false);

            }

        };


    return (

        <div
            style={{
                margin: "20px 0",
                padding: "20px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                background: "#f8fff8"
            }}
        >

            <h3>
                🔔 Farm Alerts
            </h3>

            <p>
                Receive important crop, pest,
                weather and farming alerts.
            </p>


            {!enabled ? (

                <button
                    onClick={
                        enableNotifications
                    }
                    disabled={loading}
                >

                    {loading
                        ? "Enabling..."
                        : "🔔 Enable Notifications"
                    }

                </button>

            ) : (

                <button
                    onClick={
                        disableNotifications
                    }
                    disabled={loading}
                >

                    {loading
                        ? "Disabling..."
                        : "🔕 Disable Notifications"
                    }

                </button>

            )}


            {message && (

                <p
                    style={{
                        marginTop: "10px"
                    }}
                >
                    {message}
                </p>

            )}

        </div>

    );

}

export default NotificationButton;