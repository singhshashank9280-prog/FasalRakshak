# FasalRakshak

### Hyperlocal Crop Advisory & Weather-Risk Intelligence Platform

FasalRakshak is a farmer-focused smart agriculture platform that combines **AI-powered crop disease detection, a multilingual AI Farmer Assistant, hyperlocal weather information, official IMD district-level warnings, push notifications, soil-based crop recommendations, and detection history** into a single web application.

The platform is designed to help farmers identify potential crop-health problems earlier, understand local weather risks, receive practical agricultural guidance, and make better-informed decisions based on their soil and the current season.

---

## Overview

Farmers often have to rely on different sources for crop disease identification, weather information, agricultural advice, and crop selection. FasalRakshak brings these capabilities together in one platform.

The application allows users to:

* Upload or capture crop images for AI-based analysis.
* Receive structured crop-health information and recommendations.
* Ask agricultural questions through a multilingual AI assistant.
* Detect their location and view local weather conditions.
* Receive official India Meteorological Department (IMD) district warnings.
* Enable browser push notifications for new weather warnings.
* Select their soil type and receive season-aware crop suggestions.
* Review previous crop-health analyses through detection history.
* Use the application across mobile, tablet, and desktop devices.
* Switch between light and dark themes.

---

## Key Features

### 1. AI-Based Crop Disease Detection

FasalRakshak uses the **Google Gemini API** to analyze crop images and identify potential diseases or crop-health conditions.

Users can either upload an image or capture one directly through their device camera.

The analysis provides structured information including:

* Crop name
* Plant part
* Health status
* Possible disease or condition
* Visible symptoms
* Severity
* Possible causes
* Preventive measures
* Recommended next steps
* Confidence level

The system is designed to communicate uncertainty and does not present AI output as a laboratory-confirmed diagnosis.

> AI-generated results are intended as preliminary agricultural guidance and should be verified with qualified agricultural professionals when necessary.

---

### 2. Multilingual AI Farmer Assistant

FasalRakshak includes a conversational Farmer Assistant for general agricultural questions.

The assistant can provide practical guidance related to:

* Crops
* Soil
* Irrigation
* Fertilizers
* Pests
* Diseases
* Weather-related crop problems
* General farming practices

The assistant supports 12 languages:

**English, Hindi, Bengali, Telugu, Marathi, Tamil, Gujarati, Kannada, Malayalam, Punjabi, Odia, and Assamese.**

Responses are designed to be practical and understandable rather than overly technical.

The assistant is also instructed to avoid inventing information, making unsupported claims, or providing unwarranted certainty.

---

### 3. Detection History

FasalRakshak maintains a chronological history of previous crop-health analyses.

Users can:

* Review previous detection results.
* View analyzed images.
* Check confidence levels.
* Refer to previous crop-health observations.
* Track crop-health information over time.
* Clear history when it is no longer required.

This makes the application useful as an ongoing crop-health reference rather than only a one-time disease detector.

---

### 4. IMD District Weather Warnings

FasalRakshak integrates with the **India Meteorological Department (IMD)** to provide district-level weather warnings.

The system supports 17 warning categories, including:

* Heavy rainfall
* Very heavy rainfall
* Extremely heavy rainfall
* Thunderstorms
* Hailstorms
* Dust storms
* Strong winds
* Heat waves
* Cold waves
* Ground frost
* Fog
* And other severe weather conditions

Warnings are represented using four severity levels:

| Level  | Meaning                                                     |
| ------ | ----------------------------------------------------------- |
| Red    | Highest severity; immediate precautions may be required     |
| Orange | High-risk weather conditions                                |
| Yellow | Potentially hazardous conditions; users should remain alert |
| Green  | No significant warning                                      |

Each warning is accompanied by plain-language, actionable guidance.

---

### 5. Push Weather Notifications

Farmers can optionally enable browser push notifications for district-specific IMD warnings.

The notification system uses:

* Web Push API
* VAPID authentication
* Browser push subscriptions
* District-specific farmer registration
* Background warning monitoring
* Duplicate-warning suppression
* Notification cooldown handling

The workflow is:

```text
Farmer Location
       |
       v
District Identification
       |
       v
IMD Warning Lookup
       |
       v
Background Monitoring
       |
       v
New Warning Detected
       |
       v
Duplicate / Cooldown Check
       |
       v
Web Push Notification
       |
       v
Farmer's Device
```

The system is designed to notify users only when a new relevant warning is detected rather than repeatedly sending the same warning.

---

### 6. Location-Aware Weather

FasalRakshak uses the browser's Geolocation API, with user permission, to determine the user's location.

Coordinates are reverse-geocoded into:

```text
Coordinates
     |
     v
City
     |
     v
District
     |
     v
State
```

Location information is used for:

* Local weather
* District-level IMD warnings
* Weather notification registration
* Region-aware agricultural services

---

### 7. Live Weather

Current weather information is retrieved using the **Open-Meteo API**.

The platform provides:

* Temperature
* Humidity
* Precipitation
* Sky condition

Weather conditions are presented in simple terms such as:

```text
Clear
Partly Cloudy
Foggy
Drizzle
Rain
Snow
Thunderstorm
```

---

### 8. Soil-Based Seasonal Crop Advisory

FasalRakshak provides crop suggestions based on both the user's selected soil type and the current season.

Supported soil types include:

* Sandy
* Clay
* Loamy
* Silty
* Peaty
* Chalky

The current season is determined automatically from the calendar:

* Winter
* Summer
* Monsoon
* Post-Monsoon

The basic recommendation flow is:

```text
Soil Type + Current Season
            |
            v
     Crop Recommendation
```

The architecture can be extended in the future with soil-moisture measurements, nutrient information, IoT sensors, and region-specific agricultural datasets.

---

### 9. Live Camera Capture

Users can capture crop images directly through their device camera.

```text
Open Camera
     |
     v
Capture Crop Image
     |
     v
Analyze Image
     |
     v
AI Crop Health Detection
     |
     v
Recommendations
     |
     v
Save to Detection History
```

This is particularly useful for field situations where a farmer wants to analyze a crop without first saving an image separately.

---

### 10. Multi-Language Support

FasalRakshak is designed to reduce language barriers when accessing agricultural information.

Multilingual support is incorporated into:

* Farmer Assistant responses
* Crop-health guidance
* Agricultural recommendations

The system currently supports 12 Indian languages.

---

### 11. Feedback and Contact

A contact form allows users to submit:

* Feedback
* Questions
* Suggestions
* General comments about the platform

---

### 12. Responsive and Themeable Interface

The frontend is designed for:

* Smartphones
* Tablets
* Laptops
* Desktop computers

The interface includes a persistent light/dark theme and follows a custom **Field & Harvest** visual design system using warm paper tones, wheat-inspired accents, and organic motion.

---

# System Workflow

```text
                         FasalRakshak
                              |
       +----------------------+----------------------+
       |                      |                      |
       v                      v                      v
 Image / Camera           Location             Farmer Input
       |                      |                      |
       v                      v                      v
  Gemini Analysis       Reverse Geocoding      Farmer Assistant
       |                      |                      |
       |              +-------+-------+              |
       |              |               |              |
       |              v               v              |
       |         Open-Meteo          IMD             |
       |          Weather         Warnings           |
       |                              |              |
       |                              v              |
       |                       Push Notification     |
       |                                             |
       +----------------------+----------------------+
                              |
                              v
                    Farmer Decision Support
                              |
              +---------------+---------------+
              |               |               |
              v               v               v
        Recommendations    History      Crop Advisory
                                              |
                                         Soil + Season
```

---

# AI Architecture

FasalRakshak uses Google Gemini for two primary AI workloads:

```text
                    Google Gemini
                          |
             +------------+------------+
             |                         |
             v                         v
       Crop Image Input         Farmer Question
             |                         |
             v                         v
      Crop Health Analysis      Agricultural Guidance
             |                         |
             v                         v
      Structured Results         Multilingual Answer
```

### Crop Analysis

The disease-analysis workflow produces structured output containing:

```text
Crop
Plant Part
Health Status
Possible Disease / Condition
Symptoms
Severity
Possible Causes
Preventive Measures
Recommended Next Steps
Confidence
```

The Gemini API key is kept on the backend and is never exposed directly to client-side code.

---

# Architecture

FasalRakshak uses a React frontend with two independent Node.js/Express backend services.

```text
+------------------------------------------------------+
|                    FasalRakshak                      |
+------------------------------------------------------+
|                                                      |
|              React + Vite Frontend                  |
|                                                      |
|      +---------------+----------------+              |
|      |               |                |              |
|      v               v                v              |
|    Camera         Location        Soil / Text        |
|      |               |                |              |
|      v               v                v              |
|  Gemini Server   Weather / IMD    Crop Advisory      |
|   server.js       Notification        Logic          |
|                      Server                          |
|                notification-server.js                |
|                                                      |
+------------------------------------------------------+
         |                       |
         v                       v
    Gemini API              External Services
                                |
                  +-------------+-------------+
                  |             |             |
                  v             v             v
                 IMD       Open-Meteo    BigDataCloud
                  |
                  v
             Web Push / VAPID
```

### Backend Services

| Service                         | Responsibility                                 | Default Port |
| ------------------------------- | ---------------------------------------------- | -----------: |
| `server/server.js`              | Gemini disease detection and Farmer Assistant  |       `3000` |
| `server/notification-server.js` | IMD warnings, farmer registration and Web Push |       `5000` |

Separating the backend services keeps AI functionality and notification infrastructure independently maintainable.

---

# Technology Stack

## Frontend

| Technology         | Purpose                               |
| ------------------ | ------------------------------------- |
| React              | Component-based application structure |
| Vite               | Build tooling and development server  |
| React Router       | Client-side routing                   |
| CSS3               | Responsive and theme-aware design     |
| Browser Camera API | Live crop image capture               |
| Geolocation API    | Location detection                    |
| Push API           | Browser notifications                 |
| Service Worker     | Push notification handling            |

## Backend

| Technology      | Purpose                            |
| --------------- | ---------------------------------- |
| Node.js         | Backend runtime                    |
| Express         | HTTP server and API layer          |
| `@google/genai` | Gemini API integration             |
| `web-push`      | Browser push notification delivery |

## External Services

| Service                         | Purpose                               |
| ------------------------------- | ------------------------------------- |
| Google Gemini                   | AI crop analysis and Farmer Assistant |
| India Meteorological Department | Official district weather warnings    |
| Open-Meteo                      | Current weather information           |
| BigDataCloud                    | Reverse geocoding                     |
| Web Push / VAPID                | Push notification delivery            |

---

# Project Structure

```text
FasalRakshak/
|
+-- public/
|   +-- icons/
|   +-- static assets/
|   +-- service worker
|
+-- server/
|   +-- server.js
|   +-- notification-server.js
|   +-- package.json
|   +-- subscriptions.json
|   +-- farmers.json
|
+-- src/
|   +-- pages/
|   |   +-- Home.jsx
|   |
|   +-- components/
|   |   +-- NotificationButton.jsx
|   |
|   +-- style.css
|
+-- .gitignore
+-- LICENSE
+-- README.md
+-- index.html
+-- package.json
+-- vite.config.js
```

> The exact structure may evolve as the project continues to develop.

---

# Local Development

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Git

---

## 1. Clone the Repository

```bash
git clone https://github.com/singhshashank9280-prog/FasalRakshak.git

cd FasalRakshak
```

---

## 2. Install Frontend Dependencies

From the project root:

```bash
npm install
```

---

## 3. Install Backend Dependencies

```bash
cd server
npm install
```

---

## 4. Configure Environment Variables

Create:

```text
server/.env
```

Add:

```env
GEMINI_API_KEY=your_gemini_api_key

VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key

PORT=3000
```

Generate VAPID keys if required:

```bash
npx web-push generate-vapid-keys
```

> Never commit `.env`, API keys, or VAPID private keys to the repository.

---

## 5. Start the Gemini Backend

From the `server` directory:

```bash
npm start
```

The Gemini backend runs on:

```text
http://localhost:3000
```

---

## 6. Start the Notification Server

```bash
PORT=5000 npm run start:notify
```

The notification service runs on:

```text
http://localhost:5000
```

---

## 7. Start the Frontend

From the project root:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

# Offline Capability

FasalRakshak is designed to retain limited functionality when connectivity is unavailable.

```text
                    Browser
                       |
                       v
                Service Worker
                       |
             +---------+---------+
             |                   |
             v                   v
        Cached UI Shell     Local Farm Profile
                                  |
                                  v
                           Previously Saved Data
```

### Potentially available offline

* Cached application interface
* Static assets
* Previously loaded farm profile
* Previously loaded weather snapshot
* Previously loaded detection history

### Requires Internet Connectivity

* Gemini crop analysis
* Farmer Assistant
* Live weather
* IMD warning lookup
* Reverse geocoding
* Push notification delivery

---

# Privacy and Permissions

FasalRakshak requests browser permissions only when the corresponding feature requires them.

### Camera

Requested when the user chooses live camera capture.

### Location

Requested when the user chooses location-based services.

### Notifications

Requested only when the user explicitly enables weather notifications.

### API Credentials

Gemini API credentials and VAPID private keys are stored on the server and are not intended to be exposed to the client.

Production deployments should use HTTPS and appropriate server-side security controls.

---

# Innovation

The primary innovation of FasalRakshak is the combination of **AI-based crop-health analysis with hyperlocal weather-risk intelligence**.

```text
AI Crop Disease Detection
            +
Multilingual Farmer Assistant
            +
Detection History
            +
Official IMD District Warnings
            +
Push Notifications
            +
Soil + Season Crop Advisory
            |
            v
    Hyperlocal Crop Advisory
          Platform
```

Rather than focusing exclusively on image classification, FasalRakshak combines reactive crop-health analysis with proactive weather-risk awareness and agricultural guidance.

---

# Impact

FasalRakshak is designed to support:

* Earlier identification of potential crop-health problems.
* Faster awareness of severe weather affecting a farmer's district.
* Timely weather-risk notifications.
* Better crop selection based on soil and season.
* Improved access to agricultural guidance across language barriers.
* Historical tracking of crop-health observations.
* More informed field-level decisions.

---

# Future Scope

The platform can be extended with additional agricultural intelligence capabilities.

### Pest and Disease Outbreak Prediction

Historical detection data and regional trends could be used to identify potential pest or disease outbreaks.

### Voice-Based Farmer Assistant

Voice interaction could make the Farmer Assistant more accessible to users who prefer speaking over typing.

### Crop Market Information

Regional crop prices, mandi information, and market trends could be integrated into the platform.

### Expert Consultation

Farmers could connect with agricultural experts for difficult or high-risk cases.

### IoT-Based Soil Monitoring

Sensors could provide real-time:

* Soil moisture
* Soil temperature
* pH
* Nutrient measurements

### Satellite and Remote Sensing

Satellite imagery could be used to identify crop stress and monitor agricultural regions at a larger scale.

### SMS Fallback Alerts

SMS-based warnings could provide an additional communication channel for users with limited internet connectivity.

---

# Project Highlights

| Capability                       |    Status    |
| -------------------------------- | :----------: |
| AI Crop Disease Detection        |  Implemented |
| Live Camera Analysis             |  Implemented |
| AI Farmer Assistant              |  Implemented |
| 12-Language Support              |  Implemented |
| IMD District Warnings            |  Implemented |
| Push Weather Notifications       |  Implemented |
| Location Detection               |  Implemented |
| Live Weather                     |  Implemented |
| Soil-Based Crop Suggestions      |  Implemented |
| Season-Aware Recommendations     |  Implemented |
| Detection History                |  Implemented |
| Dark Mode                        |  Implemented |
| Responsive Interface             |  Implemented |
| Service Worker                   |  Implemented |
| Two-Service Backend              |  Implemented |
| Pest/Disease Outbreak Prediction | Future Scope |
| Voice Assistant                  | Future Scope |
| IoT Soil Monitoring              | Future Scope |
| Satellite Analysis               | Future Scope |

---

# Deployment

FasalRakshak is designed so that the frontend and backend services can be deployed independently.

## Frontend

Build the production frontend with:

```bash
npm run build
```

The generated Vite application can be deployed to a static hosting platform or CDN.

## Backend

The two Node.js services can be deployed independently on platforms such as:

* Render
* Railway
* Other Node.js-compatible hosting platforms

A process manager such as PM2 can be used for production deployments where appropriate.

---

# Screenshots

Screenshots can be added here to demonstrate the major parts of the application.

Recommended screenshots:

```text
docs/
|
+-- home.png
+-- disease-detection.png
+-- camera.png
+-- farmer-assistant.png
+-- weather.png
+-- imd-alerts.png
+-- crop-advisory.png
+-- history.png
+-- dark-mode.png
```

Example:

```markdown
![FasalRakshak Home](docs/home.png)
```

For the best presentation, place the most important screenshots near the beginning of the README rather than only at the bottom.

---

# Project Status

**Active Development**

The core FasalRakshak platform is implemented, including AI crop-health analysis, multilingual agricultural assistance, location-aware weather, IMD district warnings, push notifications, soil and season-based crop suggestions, and detection history.

Additional capabilities such as outbreak prediction, voice interaction, IoT integration, satellite analysis, and SMS fallback alerts remain part of the future roadmap.

---

# Repository

**GitHub:**
[FasalRakshak Repository](https://github.com/singhshashank9280-prog/FasalRakshak?utm_source=chatgpt.com)

**Live Demo:**
Coming soon

---

# License

This project is licensed under the **MIT License**.

See the `LICENSE` file for details.

---

## Vision

> **FasalRakshak aims to make crop-health assistance and weather-risk awareness more accessible by bringing AI-powered disease detection, multilingual agricultural guidance, official IMD alerts, and soil-based crop recommendations together in one hyperlocal platform.**
