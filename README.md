# FasalRakshak

> **AI-Powered Crop Disease Detection, Pest Reporting & Smart Agricultural Decision Support Platform**

**Project Status: Working Prototype**

FasalRakshak is a farmer-focused smart agriculture platform designed to help farmers identify potential crop diseases, report pest-related issues, access crop-health information, receive AI-assisted recommendations, and maintain detection history.

The platform also provides a dedicated **KVK Officer Dashboard** that enables agricultural officers to monitor farmer reports, review crop-health issues, analyze reported outbreaks, and support timely agricultural decision-making.

FasalRakshak combines **AI/ML-based crop disease detection, AI-assisted recommendations, farmer reporting, historical tracking, weather and location services, multilingual support, and an administrative monitoring dashboard** into a single integrated platform.

---

# Live Demo

**FasalRakshak:**

https://fasalrakshak-1.onrender.com/

# GitHub Repository

https://github.com/singhshashank9280-prog/FasalRakshak

---

# Overview

Farmers may face difficulties in identifying crop diseases, recognizing pest attacks, accessing reliable agricultural information, and communicating field-level crop-health problems to agricultural authorities.

FasalRakshak addresses these challenges by providing a digital platform where farmers can:

- Upload crop images for disease analysis.
- Capture crop images using a device camera.
- Detect potential crop diseases using AI/ML.
- Receive AI-assisted crop-health recommendations.
- View disease information and preventive measures.
- Maintain and review detection history.
- Report pest and crop-health problems.
- Access weather information.
- Use location-aware agricultural functionality.
- Interact with the platform using multilingual features.
- Access agricultural guidance and resources.

At the same time, KVK officers can use the administrative dashboard to monitor farmer-submitted reports and understand emerging crop-health problems.

---

# Current Implementation

The current working prototype provides:

- React-based farmer interface.
- Crop disease detection using TensorFlow.js / Teachable Machine.
- Gemini-powered AI assistance through the Node.js backend.
- Browser-based local model inference for supported detection scenarios.
- Crop image upload and camera capture.
- Detection history.
- Farmer pest and crop-health reporting.
- KVK Officer Dashboard.
- Farmer report visualization and filtering.
- Outbreak monitoring interface.
- AI prediction review interface.
- Advisory creation and preview interface.
- Weather and location functionality.
- Multilingual interface.
- Voice-oriented functionality.
- Responsive user interface.
- Render deployment.

Some dashboard components, such as outbreak prediction indicators, system-status indicators, and advisory broadcasting, are currently implemented as prototype/demo interfaces rather than production-grade predictive or communication systems.

---

# Key Features

## 1. AI-Based Crop Disease Detection

FasalRakshak provides browser-based crop disease detection using a trained machine-learning model.

### Capabilities

- Crop image upload.
- Live camera capture.
- Browser-based AI inference.
- Crop disease classification.
- Disease-specific information.
- AI-assisted recommendations.
- Preventive and management guidance.
- Extensible architecture for additional crops and diseases.

### Detection Flow

```text
Crop Image / Camera
        ↓
Image Processing
        ↓
AI / ML Model
        ↓
Disease Classification
        ↓
Disease Information
        ↓
AI-Assisted Recommendations
        ↓
Save Detection History
```

---

# 2. AI-Assisted Recommendations

After detecting a potential crop disease, FasalRakshak can provide AI-assisted recommendations to help users understand the detected issue and possible actions.

The recommendation layer can provide information about:

- Potential crop-health problems.
- Preventive practices.
- Basic management steps.
- Crop-health guidance.
- Follow-up actions.

AI-generated recommendations should be treated as preliminary assistance and verified with qualified agricultural experts when required.

---

# 3. Pest & Crop-Health Reporting

Farmers can report crop-health and pest-related problems through the platform.

A report can contain information such as:

- Crop.
- Pest or disease issue.
- Description.
- Location.
- Severity.
- Date.
- Supporting information or images.

### Current Farmer-to-KVK Prototype Workflow

In the current prototype, farmer reports are stored in browser local storage and can be displayed in the KVK Officer Dashboard on the same browser environment.

```text
Farmer
   ↓
Submit Pest / Crop-Health Report
   ↓
Browser Local Storage
   ↓
KVK Officer Dashboard
   ↓
View / Filter Reports
   ↓
Review & Analyze
```

A persistent backend/database workflow is planned as a future enhancement.

---

# 4. KVK Officer Dashboard

FasalRakshak includes a dedicated dashboard for **KVK officers and agricultural administrators**.

The dashboard is designed as a monitoring and decision-support interface without relying on a traditional left sidebar.

### Dashboard capabilities

- Overview of reported crop-health issues.
- Farmer report monitoring.
- Pest and disease reports.
- Outbreak monitoring interface.
- Prediction review interface.
- Advisory creation and preview.
- Analytics and visualizations.
- Report filtering.
- Geographic and regional insights.
- Agricultural monitoring.

### Dashboard Navigation

```text
Overview
   │
   ├── Outbreaks
   ├── Reports
   ├── Predictions
   ├── Advisories
   └── Analytics
```

---

# 5. Farmer Reports for KVK Officers

The current prototype allows farmer-submitted reports to be displayed in the KVK Officer Dashboard through browser local storage.

### Current workflow

```text
                FasalRakshak
                     │
          ┌──────────┴──────────┐
          │                     │
       Farmer               KVK Officer
          │                     │
          ▼                     ▼
   Submit Pest Report      Open Dashboard
          │                     │
          ▼                     ▼
   Browser Storage ───────► View Reports
                                │
                                ▼
                         Review & Analyze
```

This prototype demonstrates the farmer-to-KVK information flow.

### Planned production workflow

```text
Farmer
   ↓
Backend API
   ↓
Persistent Database
   ↓
Authorized KVK Officer
   ↓
Dashboard
   ↓
Review / Decision Support
```

---

# 6. Detection History

FasalRakshak maintains a history of crop-health analyses performed by users.

### History capabilities

- Previous disease detection results.
- Earlier crop-health observations.
- Chronological detection records.
- Historical disease analysis.
- Review of previous crop observations.

Detection history can help users compare current observations with previous analyses.

---

# 7. Live Camera Capture

Farmers can capture crop images directly through their device camera.

```text
Open Camera
     ↓
Capture Crop Image
     ↓
Analyze Image
     ↓
Disease Detection
     ↓
AI-Assisted Recommendation
     ↓
Save Result
```

This provides a practical field-level workflow without requiring users to first save an image to their device.

---

# 8. Weather Information

FasalRakshak integrates location-aware weather functionality to provide environmental information relevant to agricultural activities.

Weather information can support:

- Irrigation planning.
- Field operations.
- Crop protection.
- Monitoring environmental conditions.
- Agricultural decision-making.

---

# 9. Location Services

The platform can use browser-based geolocation with user permission.

Location information can support:

- Location-aware weather.
- Region-specific agricultural functionality.
- Geographic crop-health analysis.
- Future outbreak and regional monitoring features.

---

# 10. Multilingual Support

FasalRakshak is designed with multilingual accessibility in mind.

The language interface allows users to access supported features in their preferred language.

This is particularly important for farmer-focused applications where language accessibility can significantly improve usability.

The architecture can be extended with additional Indian languages and voice-based interaction.

---

# 11. Voice Interaction

The application includes voice-oriented functionality to make agricultural assistance more accessible.

Potential use cases include:

- Voice-based interaction.
- Spoken agricultural queries.
- Accessibility for users with limited typing ability.
- Future multilingual voice assistance.

---

# 12. Agricultural Information

FasalRakshak provides crop-health and disease-related information to help farmers better understand potential problems.

Information can include:

- Disease identification.
- Symptoms.
- Preventive practices.
- Crop-health guidance.
- Management information.

The platform is designed to complement, rather than replace, professional agricultural advice.

---

# 13. Crop Calendar

FasalRakshak includes a crop-calendar-based agricultural monitoring interface.

The crop calendar can be used alongside:

- Crop growth stages.
- Weather information.
- Farmer reports.
- Disease observations.
- Pest activity.

This architecture can support future predictive outbreak monitoring.

---

# 14. Outbreak Monitoring

The KVK dashboard currently provides an **outbreak-monitoring and decision-support interface** using regional report indicators and demonstration prediction data.

The current dashboard includes:

- Regional outbreak indicators.
- Risk levels.
- Report counts.
- AI confidence indicators.
- Contributing-factor visualizations.
- Prediction review controls.

The current outbreak prediction values shown in the dashboard are prototype/demo indicators and are not yet generated by a dedicated production outbreak-prediction ML model.

### Planned predictive workflow

```text
Farmer Reports
      +
Weather Data
      +
Crop Calendar
      +
Historical Data
      ↓
Outbreak Prediction Model
      ↓
KVK Officer Dashboard
      ↓
Early Agricultural Advisory
```

This architecture can be extended with a trained regional outbreak forecasting model.

---

# AI & Machine Learning

FasalRakshak uses a hybrid AI/ML architecture for crop disease analysis.

## AI Architecture

```text
                   Crop Image
                       │
             ┌─────────┴─────────┐
             │                   │
             ▼                   ▼
       Online Mode          Offline Mode
             │                   │
             ▼                   ▼
     Gemini-powered        Local ML Model
        analysis
             │                   │
             └─────────┬─────────┘
                       ▼
                Disease Analysis
                       │
                       ▼
              Crop Health Result
                       │
                       ▼
              AI Recommendations
                       │
                       ▼
                History / Guidance
```

The project architecture can use online AI services when connectivity is available while maintaining browser-based model functionality for supported local inference scenarios.

---

# Machine Learning Model

The browser-based ML component uses a trained model with files such as:

| File | Purpose |
|---|---|
| `model.json` | Model architecture and configuration |
| `metadata.json` | Model metadata and class information |
| `weights.bin` | Trained model weights |

The model can perform inference directly within the browser.

This reduces dependency on remote inference for supported model-based detection functionality.

---

# Hybrid Detection

FasalRakshak uses a hybrid detection approach.

```text
                Image
                  ↓
          Check Connectivity
                  │
          ┌───────┴───────┐
          │               │
       Online           Offline
          │               │
          ▼               ▼
   Gemini Backend     Local ML Model
          │               │
          └───────┬───────┘
                  ▼
            Final Result
```

### Online Mode

When online, the system can communicate with the Node.js/Express backend, which provides Gemini-powered functionality.

### Offline Mode

When supported resources and the local model are available, the browser can perform model-based inference without requiring a remote inference request.

---

# System Workflow

```text
                         ┌─────────────────────┐
                         │    FasalRakshak     │
                         │ Smart Farming       │
                         │ Platform            │
                         └──────────┬──────────┘
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
          ▼                         ▼                         ▼
       Farmer                  AI / ML                    KVK Officer
          │                         │                         │
          ▼                         ▼                         ▼
   Upload / Camera          Disease Detection          Admin Dashboard
          │                         │                         │
          ▼                         ▼                         ▼
    Pest Reporting          Recommendations            Reports
          │                         │                         │
          └──────────────┐          │          ┌──────────────┘
                         ▼          ▼          ▼
                 Browser / Backend Services
                              │
                ┌─────────────┼─────────────┐
                │             │             │
                ▼             ▼             ▼
             History       Weather       Location
                │             │             │
                └─────────────┼─────────────┘
                              ▼
                    Agricultural Decision
                           Support
```

---

# KVK Officer Workflow

```text
KVK Officer Login
        ↓
Admin Dashboard
        ↓
Overview
        ↓
Reports / Outbreaks / Predictions
        ↓
Select Farmer Report
        ↓
Review Crop / Pest / Location
        ↓
Analyze Issue
        ↓
Provide / Manage Advisory
```

---

# Advisory Management

The KVK dashboard currently provides an advisory creation, preview, and approval interface.

Officers can configure:

- Target region.
- Crop.
- Threat/disease.
- Language.
- Delivery channels.
- Advisory preview.

The current broadcast action is a prototype interface and does not represent production SMS, IVR, or push-notification delivery.

### Prototype workflow

```text
AI Prediction
      ↓
Officer Review
      ↓
Approve / Modify / Override
      ↓
Create Advisory
      ↓
Preview
      ↓
Prototype Broadcast Action
```

---

# Technology Stack

## Frontend

- **React**
- **JavaScript**
- **HTML5**
- **CSS3**
- **React Router**
- **Browser APIs**
- **Responsive UI**

## Backend

- **Node.js**
- **Express.js**
- **CORS**
- **dotenv**
- **REST API architecture**

## Artificial Intelligence

- **Google Gemini API**
- **Teachable Machine**
- **TensorFlow.js**
- Browser-based ML inference

## Application Features

- Farmer authentication interface.
- KVK Officer/Admin Dashboard.
- Crop disease detection.
- Pest reporting.
- Detection history.
- Weather services.
- Location services.
- Multilingual interface.
- Camera capture.
- Voice functionality.

## Deployment

- **Render**
- **GitHub**

---

# Project Architecture

```text
FasalRakshak/
│
├── src/
│   ├── components/
│   ├── Pages/
│   ├── Services/
│   ├── data/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── public/
│
├── package.json
├── vite.config.js
└── README.md
```

> The exact structure may evolve as new features are added.

---

# Application Routes

The React application contains dedicated routes for major platform features.

```text
/
├── Home
├── Disease Detection
├── History
├── Camera
├── Voice
├── Language
├── About
└── Admin Dashboard
```

The KVK Officer dashboard is available through:

```text
/admin-dashboard
```

> Route names may evolve as authentication and additional application features are integrated.

---

# Local Setup

## 1. Clone the Repository

```bash
git clone https://github.com/singhshashank9280-prog/FasalRakshak.git
cd FasalRakshak
```

## 2. Install Frontend Dependencies

```bash
npm install
```

## 3. Start the React Application

```bash
npm run dev
```

The development server will provide a local URL such as:

```text
http://localhost:5173
```

---

# Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create an environment file:

```text
server/.env
```

Add the required API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the backend:

```bash
npm start
```

The backend uses `server.js` as its entry point.

Alternatively:

```bash
node server.js
```

> Never commit API keys or other sensitive credentials to GitHub.

---

# Environment Variables

The backend uses environment variables for sensitive configuration.

Example:

```env
GEMINI_API_KEY=your_gemini_api_key
```

For local development, the key can be stored in:

```text
server/.env
```

For production deployment, configure the variable through the hosting platform.

### Production configuration

```text
Local Development
      │
      ▼
server/.env
      │
      └── GEMINI_API_KEY

Production
      │
      ▼
Render Environment Variables
      │
      └── GEMINI_API_KEY
```

The API key must never be committed to GitHub.

---

# Deployment

FasalRakshak is deployed using **Render**.

## Production Application

```text
https://fasalrakshak-1.onrender.com/
```

The current deployment uses Render for the frontend application and a separate Node/Express backend service for Gemini-powered functionality.

### Deployment Architecture

```text
                    GitHub
                       │
                       ▼
                 FasalRakshak
                       │
          ┌────────────┴────────────┐
          │                         │
          ▼                         ▼
    React Frontend             Node / Express
       on Render                Backend
          │                         │
          │                         ▼
          │                    Gemini API
          │
          ▼
   Farmer / KVK Officer
```

The frontend communicates with the deployed backend through the configured environment variable for the Gemini server URL.

---

# Security

FasalRakshak follows basic security practices including:

- API keys should be stored in environment variables.
- Sensitive credentials should not be committed to GitHub.
- Production applications should use HTTPS.
- Browser permissions should be requested only when required.
- User input should be validated on the server.
- AI-generated recommendations should not be treated as guaranteed diagnoses.
- Critical agricultural decisions should be verified with qualified experts.
- Production deployments should use appropriate authentication and authorization controls for protected KVK functionality.

---

# Privacy & Permissions

The application may request browser permissions depending on the feature being used.

### Camera

Camera permission is required when the user chooses live crop-image capture.

### Location

Location permission may be required for location-aware weather and agricultural functionality.

All browser permissions require user approval.

---

# Problem Statement

Farmers can experience difficulty in identifying crop diseases and pests, accessing timely agricultural information, and communicating field-level crop-health problems to agricultural authorities.

At the same time, agricultural officers may lack a centralized platform for monitoring farmer reports and identifying emerging crop-health patterns.

FasalRakshak aims to address both sides of this problem through an integrated platform connecting:

```text
Farmers
   +
AI / ML
   +
Pest Reporting
   +
Weather
   +
Location
   +
Detection History
   +
KVK Officers
   ↓
Agricultural Decision Support
```

---

# Proposed Solution

FasalRakshak provides a centralized digital agricultural assistance platform where:

1. Farmers can upload or capture crop images.
2. AI/ML models can identify potential crop diseases.
3. Farmers can receive AI-assisted crop-health guidance.
4. Farmers can report pest and crop-health problems.
5. Previous detection results can be reviewed through history.
6. Weather and location information can provide environmental context.
7. KVK officers can monitor farmer-submitted reports.
8. Officers can review reported crop-health issues through the dashboard.
9. Outbreak-monitoring and prediction-review features can support agricultural monitoring.
10. The platform can be extended with expert advisories and regional analytics.

---

# Innovation

The key innovation of FasalRakshak is the integration of **farmer-level AI assistance with KVK-level agricultural monitoring**.

Rather than functioning only as a crop disease classifier, the platform connects:

```text
             Farmer
                │
        Crop Observation
                │
       ┌────────┴────────┐
       │                 │
       ▼                 ▼
 AI Disease Detection  Pest Report
       │                 │
       └────────┬────────┘
                ▼
         FasalRakshak
                │
       ┌────────┼────────┐
       │        │        │
       ▼        ▼        ▼
    History  Weather   Location
                │
                ▼
        KVK Officer Dashboard
                │
                ▼
       Monitoring & Advisory
```

This creates a bridge between **individual farmer observations and institutional agricultural decision-making**.

---

# Impact

FasalRakshak is designed to contribute toward:

- Earlier identification of potential crop diseases.
- Faster reporting of pest and crop-health problems.
- Improved farmer access to agricultural information.
- AI-assisted crop-health guidance.
- Better historical tracking of crop observations.
- Improved visibility for KVK officers.
- Centralized monitoring of farmer reports.
- Potential early identification of regional crop-health trends.
- Better agricultural decision support.
- Increased accessibility to digital agricultural technologies.

---

# Future Scope

The platform can be extended with:

- Persistent cloud-based farmer reports.
- Secure role-based authentication and authorization.
- Real-time KVK notification system.
- Production-grade regional pest outbreak prediction.
- Advanced crop-health analytics.
- More crop and disease classes.
- Multilingual AI voice assistant.
- Expert consultation.
- Automated agricultural advisories.
- Real-time SMS delivery.
- IVR integration.
- Push-notification delivery.
- IoT-based soil monitoring.
- Soil moisture and nutrient analysis.
- Smart irrigation recommendations.
- Fertilizer recommendations.
- Satellite and remote-sensing integration.
- Crop price and market information.
- Farmer community features.
- Regional disease heatmaps.
- Advanced ML-based outbreak forecasting.

---

# Project Highlights

- **AI-powered crop disease detection**
- **Hybrid online/offline detection architecture**
- **AI-assisted crop-health recommendations**
- **Farmer pest and crop-health reporting**
- **KVK Officer Dashboard**
- **Farmer-to-KVK reporting prototype**
- **Detection history**
- **Live camera crop analysis**
- **Weather-aware functionality**
- **Location services**
- **Multilingual support**
- **Voice-oriented interaction**
- **Crop calendar architecture**
- **Outbreak monitoring interface**
- **Browser-based machine-learning inference**
- **React-based responsive interface**
- **Node.js and Express backend**
- **Gemini API integration**
- **Render deployment**

---

# Project Vision

> **FasalRakshak aims to bridge the gap between farmers, artificial intelligence, and agricultural institutions by providing accessible crop-health assistance to farmers while giving KVK officers better visibility into reported pest and disease problems.**

The long-term vision is to evolve FasalRakshak from a crop disease detection application into a **complete agricultural decision-support ecosystem** connecting farmers, AI, environmental data, historical observations, and agricultural experts.

---

# Acknowledgement

FasalRakshak was developed with the objective of applying modern web technologies, artificial intelligence, machine learning, and digital agricultural services to practical farming challenges.

The platform brings together **AI/ML-based crop disease detection, farmer reporting, AI-assisted recommendations, historical tracking, weather and location services, and KVK-level monitoring** into a unified agricultural technology platform.

---

# License

This project is licensed under the **MIT License**.

See the `LICENSE` file for details.
