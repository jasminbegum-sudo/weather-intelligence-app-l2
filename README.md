# Weather Intelligence App (Level 2)

An AI-native weather forecast dashboard built using Google AI Studio App Build, React, and Vite, with continuous deployment managed through Cloudflare Pages.

## Live Deployment
🔗 **Live Software Artifact:** [https://weather-intelligence-app-l2.jasmin-begum.workers.dev/](https://weather-intelligence-app-l2.jasmin-begum.workers.dev/)

---

## Architecture & API Integration
This application provides real-time surface temperatures, a 7-day weather outlook, and actionable planning recommendations. It relies exclusively on keyless, public data endpoints:
* **Open-Meteo Geocoding API:** Resolves user city search queries into geographic latitude and longitude coordinates.
* **Open-Meteo Forecast API:** Fetches current weather conditions and 7-day daily weather code aggregations.

---

## Build & Deployment Configuration
* **Source Control:** Generated code exported directly from Google AI Studio App Build to GitHub (`jasminbegum-sudo/weather-intelligence-app-l2`).
* **Hosting Platform:** Cloudflare Pages (Unified Workers/Pages deployment engine).
* **Framework Preset:** Vite / React
* **Build Command:** `bun run build`
* **Output Directory:** `dist`
* **Deploy Command:** `npx wrangler deploy`

---

## Security & Responsible AI Compliance
* **Data Privacy:** This application utilizes only public weather data. No employee data, customer PII, or proprietary company information is collected or processed.
* **Keyless Architecture:** No Google Cloud Platform (GCP) Secrets, private API keys, Gemini API keys, or Firebase projects were utilized during build or deployment.
* **Infosec Compliance:** The Cloudflare deployment environment is dedicated strictly and exclusively to this coursework submission.
