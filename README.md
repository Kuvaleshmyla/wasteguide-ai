# WasteGuide AI — Sustainable Waste Management Assistant

An AI-powered smart-city sustainability platform that classifies waste items, generates
disposal & recycling guidance, flags hazards, maps nearby collection centers, and tracks
scanning habits with analytics.

**Stack:** React.js (Vite) + Tailwind CSS · Flask (Python) · Firebase Firestore ·
Groq API (`llama-3.3-70b-versatile`) · Leaflet.js + OpenStreetMap · Chart.js

---

## Project structure

```
wasteguide-ai/
├── backend/     # Flask API (port 5000)
│   ├── app.py
│   ├── config.py
│   ├── data/centers.json          # sample collection-center dataset
│   ├── services/                  # Groq, Firestore, and centers logic
│   └── routes/                    # /api/classify, /api/history, /api/centers
└── frontend/    # React + Vite app (port 5173)
    └── src/
        ├── pages/                 # Scanner, Map, Dashboard, History
        ├── components/
        └── services/api.js        # Axios client
```

## 1. Prerequisites

- Python 3.10+
- Node.js 18+
- A free [Groq API key](https://console.groq.com/keys)
- A [Firebase](https://console.firebase.google.com) project with Firestore enabled

## 2. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

Edit `backend/.env`:

```
GROQ_API_KEY=your_groq_api_key_here
FIREBASE_CREDENTIALS_PATH=./firebase-credentials.json
FLASK_PORT=5000
FLASK_DEBUG=True
```

Get your Firebase service account key:

1. Firebase Console → Project Settings → Service Accounts → **Generate new private key**.
2. Save the downloaded file as `backend/firebase-credentials.json`.

Run the backend:

```bash
python app.py
```

The API is now live at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

> The AI classification endpoint (`/api/classify`) only needs `GROQ_API_KEY` to work.
> Firestore is used for scan history and analytics — if it isn't configured yet, the
> scanner still works, it just won't save history until credentials are added.

## 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app is now live at `http://localhost:5173`.

## 4. Collection center data

`backend/data/centers.json` ships with sample placeholder centers so the Map page works
out of the box. Replace the `lat` / `lng` / `address` / `phone` values with real
collection centers for your city (or migrate this into a Firestore collection later if
you want it editable without redeploying).

## 5. How each scenario maps to the code

| Scenario | Where it lives |
|---|---|
| Scan an item → category, hazard warning, disposal steps, eco suggestions | `POST /api/classify` → `services/groq_service.py` → `ScannerPage.jsx` |
| Recyclable item → recycling steps + auto-saved history | same endpoint + `services/firebase_service.py::save_scan` |
| Map of collection centers, color-coded by type | `GET /api/centers` → `MapPage.jsx` / `MapView.jsx` |
| Analytics dashboard (doughnut / line / bar + summary stats) | `GET /api/analytics` → `DashboardPage.jsx` |

## 6. Notes for your project report / viva

- **AI model:** Groq-hosted `llama-3.3-70b-versatile`, chosen for fast inference and
  reliable structured-output generation.
- **Prompt engineering:** a single system prompt enforces a strict JSON schema
  (`groq_service.py`) so the frontend never has to parse free text — category,
  recyclable/hazardous flags, disposal steps, recycling steps, eco suggestions, and the
  target facility type all come back as typed fields.
- **Data model:** Firestore stores one document per scan (item, category, recyclable,
  hazardous, timestamp, ...). The `/api/analytics` endpoint aggregates these on read, so
  no separate analytics table is needed.
- **No paid map API key required** — tiles come from the public OpenStreetMap tile
  server via Leaflet.js.

## 7. Troubleshooting

- **CORS errors in the browser console:** confirm the backend is running and
  `flask-cors` is installed (it's in `requirements.txt`).
- **"AI returned an unexpected format":** occasionally happens with any LLM; the
  classify route already retries parsing after stripping markdown fences — just
  re-submit the item.
- **Map markers don't appear:** check the browser console — `react-leaflet` needs
  `leaflet/dist/leaflet.css`, already linked in `index.html`.
