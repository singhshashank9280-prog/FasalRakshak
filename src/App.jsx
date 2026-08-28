import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login/Login";
import AdminDashboard from "./Pages/AdminDashboard.jsx";
import PestReport from "./Pages/PestReport";
import Home from "./Pages/home.jsx";
import CropCalendar from "./Pages/CropCalendar.jsx";
import Disease from "./Pages/Disease.jsx";
import History from "./Pages/history";
import Camera from "./Pages/camera";
import FarmerAssistant from "./Pages/Farmerassistant.jsx";
import Voice from "./components/Voice";
import Language from "./Pages/Language";
import About from "./Pages/About";
import LanguageWidget from "./components/LanguageWidget";




function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* ==================================================
                    MAIN SCROLLABLE WEBSITE
                ================================================== */}
                {/* Login opens first */}
                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Home */}
                <Route
                    path="/home"
                    element={<Home />}
                />

                {/* ==================================================
                    INDIVIDUAL PAGES
                    Keep these so direct URLs still work.
                ================================================== */}

                <Route
                    path="/pest-report"
                    element={<PestReport />}
                />
                <Route
                    path="/disease"
                    element={<Disease />}
                />

                <Route
                    path="/crop-calendar"
                    element={<CropCalendar />}
                />

                <Route
                    path="/history"
                    element={<History />}
                />

                <Route
                    path="/camera"
                    element={<Camera />}
                />

                {/* <Route
                    path="/voice"
                    element={<Voice />}
                />

                <Route
                    path="/language"
                    element={<Language />}
                /> */}
                <Route
                    path="/assistant"
                    element={<FarmerAssistant />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                {/* ==================================================
                    ADMIN
                ================================================== */}

                {/* Admin Dashboard */}
                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />

            </Routes>

            {/* Global language widget */}
            <LanguageWidget />

        </BrowserRouter>
    );
}

export default App;
