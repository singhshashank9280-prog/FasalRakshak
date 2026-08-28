import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const translations = {
    en: {
        welcomeTitle: "Welcome to FasalRakshak",
        welcomeSub:
            "Your local crop health & agricultural advisory assistant",
        login: "Login",
        createAccount: "Create Account",
        password: "Password",
        otp: "Login with OTP",
        mobileEmail: "Mobile Number / Email",
        mobile: "Mobile Number",
        passwordLabel: "Password",
        enterMobileEmail: "Enter mobile number or email",
        enterMobile: "Enter mobile number",
        enterPassword: "Enter password",
        remember: "Remember me",
        forgot: "Forgot Password?",
        loginBtn: "Login",
        sendOtp: "Send OTP",
        verifyOtp: "Verify OTP",
        newHere: "New to FasalRakshak?",
        create: "Create Account →",
        weather: "Weather",
        disease: "Disease Detection",
        advisory: "Advisory",
        alerts: "Local Alerts",
        voice: "Voice Support",
        invalid: "Please enter valid login details.",
        required: "This field is required.",
        otpSent: "OTP sent successfully.",
        otpInvalid: "Enter the 6-digit OTP.",
        loginSuccess: "Login successful!",
    },

    hi: {
        welcomeTitle: "फसलरक्षक में आपका स्वागत है",
        welcomeSub: "आपका स्थानीय फसल स्वास्थ्य और कृषि सलाहकार सहायक",
        login: "लॉगिन",
        createAccount: "खाता बनाएं",
        password: "पासवर्ड",
        otp: "OTP से लॉगिन करें",
        mobileEmail: "मोबाइल नंबर / ईमेल",
        mobile: "मोबाइल नंबर",
        passwordLabel: "पासवर्ड",
        enterMobileEmail: "मोबाइल नंबर या ईमेल दर्ज करें",
        enterMobile: "मोबाइल नंबर दर्ज करें",
        enterPassword: "पासवर्ड दर्ज करें",
        remember: "मुझे याद रखें",
        forgot: "पासवर्ड भूल गए?",
        loginBtn: "लॉगिन",
        sendOtp: "OTP भेजें",
        verifyOtp: "OTP सत्यापित करें",
        newHere: "फसलरक्षक में नए हैं?",
        create: "खाता बनाएं →",
        weather: "मौसम",
        disease: "रोग पहचान",
        advisory: "सलाह",
        alerts: "स्थानीय अलर्ट",
        voice: "आवाज़ सहायता",
        invalid: "कृपया सही लॉगिन विवरण दर्ज करें।",
        required: "यह फ़ील्ड आवश्यक है।",
        otpSent: "OTP सफलतापूर्वक भेजा गया।",
        otpInvalid: "6 अंकों का OTP दर्ज करें।",
        loginSuccess: "लॉगिन सफल!",
    },

    as: {
        welcomeTitle: "ফচলৰক্ষকলৈ আপোনাক স্বাগতম",
        welcomeSub:
            "আপোনাৰ স্থানীয় শস্যৰ স্বাস্থ্য আৰু কৃষি পৰামৰ্শদাতা সহায়ক",
        login: "লগইন",
        createAccount: "একাউণ্ট সৃষ্টি কৰক",
        password: "পাছৱৰ্ড",
        otp: "OTP ৰে লগইন কৰক",
        mobileEmail: "মোবাইল নম্বৰ / ইমেইল",
        mobile: "মোবাইল নম্বৰ",
        passwordLabel: "পাছৱৰ্ড",
        enterMobileEmail: "মোবাইল নম্বৰ বা ইমেইল দিয়ক",
        enterMobile: "মোবাইল নম্বৰ দিয়ক",
        enterPassword: "পাছৱৰ্ড দিয়ক",
        remember: "মোক মনত ৰাখক",
        forgot: "পাছৱৰ্ড পাহৰি গৈছে?",
        loginBtn: "লগইন",
        sendOtp: "OTP পঠিয়াওক",
        verifyOtp: "OTP সত্যাপন কৰক",
        newHere: "ফচলৰক্ষকত নতুন?",
        create: "একাউণ্ট সৃষ্টি কৰক →",
        weather: "বতৰ",
        disease: "ৰোগ চিনাক্তকৰণ",
        advisory: "পৰামৰ্শ",
        alerts: "স্থানীয় সতৰ্কবাণী",
        voice: "কণ্ঠধ্বনি সহায়",
        invalid: "অনুগ্ৰহ কৰি সঠিক লগইন তথ্য দিয়ক।",
        required: "এই ফিল্ডটো প্ৰয়োজনীয়।",
        otpSent: "OTP সফলতাৰে পঠোৱা হৈছে।",
        otpInvalid: "৬-সংখ্যাৰ OTP দিয়ক।",
        loginSuccess: "লগইন সফল!",
    },

    bn: {
        welcomeTitle: "ফসলরক্ষকে আপনাকে স্বাগতম",
        welcomeSub: "আপনার স্থানীয় ফসল স্বাস্থ্য ও কৃষি পরামর্শ সহায়ক",
        login: "লগইন",
        createAccount: "অ্যাকাউন্ট তৈরি করুন",
        password: "পাসওয়ার্ড",
        otp: "OTP দিয়ে লগইন",
        mobileEmail: "মোবাইল নম্বর / ইমেইল",
        mobile: "মোবাইল নম্বর",
        passwordLabel: "পাসওয়ার্ড",
        enterMobileEmail: "মোবাইল নম্বর বা ইমেইল লিখুন",
        enterMobile: "মোবাইল নম্বর লিখুন",
        enterPassword: "পাসওয়ার্ড লিখুন",
        remember: "মনে রাখুন",
        forgot: "পাসওয়ার্ড ভুলে গেছেন?",
        loginBtn: "লগইন",
        sendOtp: "OTP পাঠান",
        verifyOtp: "OTP যাচাই করুন",
        newHere: "ফসলরক্ষকে নতুন?",
        create: "অ্যাকাউন্ট তৈরি করুন →",
        weather: "আবহাওয়া",
        disease: "রোগ শনাক্তকরণ",
        advisory: "পরামর্শ",
        alerts: "স্থানীয় সতর্কতা",
        voice: "ভয়েস সহায়তা",
        invalid: "সঠিক লগইন তথ্য লিখুন।",
        required: "এই ঘরটি আবশ্যক।",
        otpSent: "OTP সফলভাবে পাঠানো হয়েছে।",
        otpInvalid: "৬-সংখ্যার OTP লিখুন।",
        loginSuccess: "লগইন সফল!",
    },
};

function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState(null);

    useEffect(() => {
        const loggedIn = localStorage.getItem("fr_loggedIn");
        const savedRole = localStorage.getItem("fr_role");

        if (loggedIn === "true") {
            if (savedRole === "officer") {
                navigate("/admin-dashboard", { replace: true });
            } else {
                navigate("/home", { replace: true });
            }
        }
    }, [navigate]);
    const [language, setLanguage] = useState(
        localStorage.getItem("fr_lang") || "en"
    );

    const [theme, setTheme] = useState(
        localStorage.getItem("fr_theme") || "light"
    );

    const [method, setMethod] = useState("password");

    const [mobileEmail, setMobileEmail] = useState("");
    const [password, setPassword] = useState("");

    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [otpSent, setOtpSent] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [loading, setLoading] = useState(false);

    const t = translations[language] || translations.en;

    /* --------------------------------
       Theme
    -------------------------------- */

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";

        setTheme(newTheme);
        localStorage.setItem("fr_theme", newTheme);
    };

    /* --------------------------------
       Language
    -------------------------------- */

    const changeLanguage = (lang) => {
        setLanguage(lang);
        localStorage.setItem("fr_lang", lang);
    };

    /* --------------------------------
       Password Login
    -------------------------------- */

    const handlePasswordLogin = (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!mobileEmail || !password) {
            setError(t.required);
            return;
        }

        setLoading(true);

        /*
         * DEMO LOGIN
         * No backend required for your current prototype.
         */

        setTimeout(() => {
            setLoading(false);

            /*
             * IMPORTANT:
             * Store login state.
             *
             * This prevents your application from treating
             * the user as logged out when navigating.
             */

            localStorage.setItem("fr_loggedIn", "true");

            setSuccess(t.loginSuccess);

            /*
             * Go to HOME instead of "/".
             */

            setTimeout(() => {
                if (role === "farmer") {
                    localStorage.setItem("fr_role", "farmer");
                    navigate("/home", { replace: true });
                } else if (role === "officer") {
                    localStorage.setItem("fr_role", "officer");
                    navigate("/admin-dashboard", { replace: true });
                }
            }, 700);
        }, 800);
    };

    /* --------------------------------
       Send OTP
    -------------------------------- */

    const handleSendOtp = () => {
        setError("");
        setSuccess("");

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            setError("Please enter a valid mobile number.");
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            setOtpSent(true);
            setSuccess(t.otpSent);
        }, 800);
    };

    /* --------------------------------
       Verify OTP
    -------------------------------- */

    const handleVerifyOtp = (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (otp.length !== 6) {
            setError(t.otpInvalid);
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);

            localStorage.setItem("fr_loggedIn", "true");

            setSuccess(t.loginSuccess);

            setTimeout(() => {
                if (role === "farmer") {
                    localStorage.setItem("fr_role", "farmer");
                    navigate("/home", { replace: true });
                } else if (role === "officer") {
                    localStorage.setItem("fr_role", "officer");
                    navigate("/admin-dashboard", { replace: true });
                }
            }, 700);
        }, 800);
    };
    /* --------------------------------
   Role Selection
-------------------------------- */

    if (!role) {
        return (
            <div
                className="login-page"
                data-theme={theme}
            >
                {/* Background */}
                <div className="field-backdrop">
                    <svg
                        className="stalks"
                        viewBox="0 0 1200 160"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M100 160 Q110 90 120 30"
                            stroke="var(--primary)"
                            strokeWidth="2"
                            fill="none"
                        />

                        <path
                            d="M250 160 Q240 100 230 45"
                            stroke="var(--accent)"
                            strokeWidth="2"
                            fill="none"
                        />

                        <path
                            d="M400 160 Q410 80 420 35"
                            stroke="var(--water)"
                            strokeWidth="2"
                            fill="none"
                        />

                        <path
                            d="M600 160 Q590 90 580 25"
                            stroke="var(--primary)"
                            strokeWidth="2"
                            fill="none"
                        />

                        <path
                            d="M800 160 Q810 80 820 35"
                            stroke="var(--accent)"
                            strokeWidth="2"
                            fill="none"
                        />

                        <path
                            d="M1000 160 Q990 100 980 30"
                            stroke="var(--water)"
                            strokeWidth="2"
                            fill="none"
                        />
                    </svg>
                </div>

                <div className="page">

                    {/* Header */}
                    <header className="topbar">

                        <div className="brand">

                            <svg
                                className="brand-mark"
                                viewBox="0 0 40 40"
                            >
                                <path
                                    d="M20 34V15"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />

                                <path
                                    d="M20 21C12 20 8 16 7 9C14 9 19 13 20 21Z"
                                    fill="currentColor"
                                />

                                <path
                                    d="M20 27C28 26 32 22 33 15C26 15 21 19 20 27Z"
                                    fill="currentColor"
                                />
                            </svg>

                            <span className="brand-name">
                                FasalRakshak
                            </span>

                        </div>

                        <div className="topbar-controls">

                            <select
                                className="control-btn"
                                value={language}
                                onChange={(e) =>
                                    changeLanguage(e.target.value)
                                }
                            >
                                <option value="en">English</option>
                                <option value="hi">हिन्दी</option>
                                <option value="as">অসমীয়া</option>
                                <option value="bn">বাংলা</option>
                            </select>

                            <button
                                className="control-btn icon-only theme-toggle"
                                onClick={toggleTheme}
                                type="button"
                                aria-label="Toggle theme"
                            >
                                {theme === "dark" ? "☀" : "☾"}
                            </button>

                        </div>

                    </header>

                    {/* Main */}
                    <main className="main">

                        <section className="welcome">

                            <h1>
                                Welcome to FasalRakshak
                            </h1>

                            <p>
                                Select your role to continue
                            </p>

                        </section>

                        {/* Role Card */}
                        <div className="auth-card">

                            <div className="card-tabs">

                                <button
                                    className="tab active"
                                    type="button"
                                >
                                    Select Role
                                </button>

                            </div>

                            <div className="role-selection">

                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={() =>
                                        setRole("farmer")
                                    }
                                >
                                    Farmer
                                </button>

                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={() =>
                                        setRole("officer")
                                    }
                                >
                                    KVK Officer
                                </button>

                            </div>

                        </div>

                    </main>

                    {/* Footer */}
                    <footer className="footer">
                        FasalRakshak • Farmer Support System
                    </footer>

                </div>
            </div>
        );
    }

    return (
        <div
            className="login-page"
            data-theme={theme}
        >
            {/* Background */}

            <div className="field-backdrop">
                <svg
                    className="stalks"
                    viewBox="0 0 1200 160"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M100 160 Q110 90 120 30"
                        stroke="var(--primary)"
                        strokeWidth="2"
                        fill="none"
                    />

                    <path
                        d="M250 160 Q240 100 230 45"
                        stroke="var(--accent)"
                        strokeWidth="2"
                        fill="none"
                    />

                    <path
                        d="M400 160 Q410 80 420 35"
                        stroke="var(--water)"
                        strokeWidth="2"
                        fill="none"
                    />

                    <path
                        d="M600 160 Q590 90 580 25"
                        stroke="var(--primary)"
                        strokeWidth="2"
                        fill="none"
                    />

                    <path
                        d="M800 160 Q810 80 820 35"
                        stroke="var(--accent)"
                        strokeWidth="2"
                        fill="none"
                    />

                    <path
                        d="M1000 160 Q990 100 980 30"
                        stroke="var(--water)"
                        strokeWidth="2"
                        fill="none"
                    />
                </svg>
            </div>

            <div className="page">

                {/* Header */}

                <header className="topbar">

                    <div className="brand">

                        <svg
                            className="brand-mark"
                            viewBox="0 0 40 40"
                        >
                            <path
                                d="M20 34V15"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />

                            <path
                                d="M20 21C12 20 8 16 7 9C14 9 19 13 20 21Z"
                                fill="currentColor"
                            />

                            <path
                                d="M20 27C28 26 32 22 33 15C26 15 21 19 20 27Z"
                                fill="currentColor"
                            />
                        </svg>

                        <span className="brand-name">
                            FasalRakshak
                        </span>

                    </div>

                    <div className="topbar-controls">

                        {/* Language */}

                        <select
                            className="control-btn"
                            value={language}
                            onChange={(e) =>
                                changeLanguage(e.target.value)
                            }
                        >
                            <option value="en">English</option>
                            <option value="hi">हिन्दी</option>
                            <option value="as">অসমীয়া</option>
                            <option value="bn">বাংলা</option>
                        </select>

                        {/* Theme */}

                        <button
                            id="themeToggle"
                            className="control-btn icon-only theme-toggle"
                            onClick={toggleTheme}
                            type="button"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? "☀" : "☾"}
                        </button>

                    </div>

                </header>

                {/* Main */}

                <main className="main">

                    <section className="welcome">

                        <h1>
                            {t.welcomeTitle}
                        </h1>

                        <p>
                            {role === "farmer"
                                ? "Farmer Login"
                                : "KVK Officer Login"}
                        </p>

                        <small>
                            {t.welcomeSub}
                        </small>

                    </section>

                    {/* Login Card */}

                    <div className="auth-card">

                        {/* Tabs */}

                        <div className="card-tabs">

                            <button
                                className="tab active"
                                type="button"
                            >
                                {t.login}
                            </button>

                            <button
                                className="tab"
                                type="button"
                                onClick={() => {
                                    alert(
                                        "Registration will be connected to the backend later."
                                    );
                                }}
                            >
                                {t.createAccount}
                            </button>

                        </div>

                        {/* Success / Error */}

                        {error && (
                            <div className="banner error">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="banner success">
                                {success}
                            </div>
                        )}

                        {/* Login Methods */}

                        <div className="method-toggle">

                            <button
                                type="button"
                                className={`method-btn ${method === "password"
                                    ? "active"
                                    : ""
                                    }`}
                                onClick={() => {
                                    setMethod("password");
                                    setError("");
                                    setSuccess("");
                                }}
                            >
                                {t.password}
                            </button>

                            <button
                                type="button"
                                className={`method-btn ${method === "otp"
                                    ? "active"
                                    : ""
                                    }`}
                                onClick={() => {
                                    setMethod("otp");
                                    setError("");
                                    setSuccess("");
                                }}
                            >
                                {t.otp}
                            </button>

                        </div>

                        {/* Password Login */}

                        {method === "password" && (

                            <form
                                onSubmit={handlePasswordLogin}
                            >

                                <label className="field-label">
                                    {t.mobileEmail}
                                </label>

                                <div className="field-row">

                                    <input
                                        className="field-input"
                                        type="text"
                                        value={mobileEmail}
                                        onChange={(e) =>
                                            setMobileEmail(
                                                e.target.value
                                            )
                                        }
                                        placeholder={
                                            t.enterMobileEmail
                                        }
                                    />

                                </div>

                                <label className="field-label">
                                    {t.passwordLabel}
                                </label>

                                <div className="field-row">

                                    <input
                                        className="field-input"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(
                                                e.target.value
                                            )
                                        }
                                        placeholder={
                                            t.enterPassword
                                        }
                                    />

                                    <button
                                        type="button"
                                        className="eye-btn"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >
                                        {showPassword
                                            ? "🙈"
                                            : "👁"}
                                    </button>

                                </div>

                                <div className="row-between">

                                    <label className="checkbox">

                                        <input
                                            type="checkbox"
                                        />

                                        {t.remember}

                                    </label>

                                    <button
                                        type="button"
                                        className="link-btn"
                                        onClick={() =>
                                            alert(
                                                "Password reset will be connected to the backend later."
                                            )
                                        }
                                    >
                                        {t.forgot}
                                    </button>

                                </div>

                                <button
                                    className="btn-primary"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Logging in..."
                                        : t.loginBtn}
                                </button>

                            </form>
                        )}

                        {/* OTP Login */}

                        {method === "otp" && (

                            <form onSubmit={handleVerifyOtp}>

                                {!otpSent ? (

                                    <>
                                        <label className="field-label">
                                            {t.mobile}
                                        </label>

                                        <div className="field-row">

                                            <span className="prefix">
                                                +91
                                            </span>

                                            <input
                                                className="field-input"
                                                type="tel"
                                                maxLength="10"
                                                value={mobile}
                                                onChange={(e) =>
                                                    setMobile(
                                                        e.target.value.replace(
                                                            /\D/g,
                                                            ""
                                                        )
                                                    )
                                                }
                                                placeholder={
                                                    t.enterMobile
                                                }
                                            />

                                        </div>

                                        <button
                                            type="button"
                                            className="btn-primary"
                                            onClick={handleSendOtp}
                                            disabled={loading}
                                        >
                                            {loading
                                                ? "Sending..."
                                                : t.sendOtp}
                                        </button>
                                    </>

                                ) : (

                                    <>

                                        <p className="helper-text">
                                            OTP sent to +91{" "}
                                            {mobile}
                                        </p>

                                        <label className="field-label">
                                            OTP
                                        </label>

                                        <div className="field-row">

                                            <input
                                                className="field-input"
                                                type="tel"
                                                maxLength="6"
                                                value={otp}
                                                onChange={(e) =>
                                                    setOtp(
                                                        e.target.value.replace(
                                                            /\D/g,
                                                            ""
                                                        )
                                                    )
                                                }
                                                placeholder="Enter 6-digit OTP"
                                            />

                                        </div>

                                        <button
                                            className="btn-primary"
                                            type="submit"
                                            disabled={loading}
                                        >
                                            {loading
                                                ? "Verifying..."
                                                : t.verifyOtp}
                                        </button>

                                    </>

                                )}

                            </form>
                        )}

                        <div className="divider">
                            OR
                        </div>

                        <p className="switch-line">
                            {t.newHere}

                            <button
                                className="link-btn"
                                type="button"
                                onClick={() =>
                                    alert(
                                        "Registration will be connected later."
                                    )
                                }
                            >
                                {t.create}
                            </button>
                        </p>

                    </div>

                    {/* Features */}

                    <div className="feature-strip">

                        <div className="feature">
                            <span className="feature-icon">
                                ☁
                            </span>
                            {t.weather}
                        </div>

                        <div className="feature">
                            <span className="feature-icon">
                                🌱
                            </span>
                            {t.disease}
                        </div>

                        <div className="feature">
                            <span className="feature-icon">
                                💡
                            </span>
                            {t.advisory}
                        </div>

                        <div className="feature">
                            <span className="feature-icon">
                                ⚠
                            </span>
                            {t.alerts}
                        </div>

                        <div className="feature">
                            <span className="feature-icon">
                                🎙
                            </span>
                            {t.voice}
                        </div>

                    </div>

                </main>

                {/* Footer */}

                <footer className="footer">
                    FasalRakshak • Farmer Support System
                </footer>

            </div>
        </div>
    );
}

export default Login;