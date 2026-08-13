# AgriContext AI – Context-Aware AI-Based Agricultural Decision Support System

> **Software-Only Academic Mini-Project**  
> *Notice: AgriContext AI provides AI-based decision support, risk indicators, explanations, and evidence-based insights. It does NOT issue medical, pesticide, or chemical prescriptions. Always consult qualified agricultural professionals for real-world decisions.*

---

## 🌟 Executive Summary

**AgriContext AI** is a production-style, software-only artificial intelligence agricultural decision-support web application. It combines crop information, soil-test data (with PDF/Image OCR extraction), real-time weather telemetry (Open-Meteo API), crop growth stage context, and historical observations to deliver personalized, explainable farm decision support.

---

## 🚀 Technology Stack

- **Frontend**: React (v18), Vite, Tailwind CSS (custom dark theme), Recharts (data visualizations), Lucide React (modern icon suite), Axios.
- **Backend**: Python 3.11, FastAPI, Pydantic v2, SQLAlchemy, SQLite (zero-config local database), Uvicorn.
- **Machine Learning & Explainable AI**: Python, Pandas, NumPy, Scikit-learn, XGBoost, LightGBM, SHAP (SHapley Additive exPlanations).
- **Document Processing**: `pypdf`, `pdfplumber`, regex OCR pattern extractor.
- **PDF Generation Engine**: ReportLab vector PDF generator (compiling 8-page analytics reports).

---

## 🧠 Core Machine Learning Models

| Model Name | Algorithm | Input Features | Output & Metrics |
| :--- | :--- | :--- | :--- |
| **Model 1: Crop Suitability** | **XGBoost Classifier** | N, P, K, pH, Temperature, Humidity, Rainfall | Top 3 suitable crops, probability confidence (Validation Accuracy: **99.24%**, F1: **0.9924**) |
| **Model 2: Farm Risk Index** | **XGBoost Regressor** | Weather, Soil, Crop, Growth Stage, Pest Index | Risk score 0–100, LOW/MEDIUM/HIGH risk category (Validation MAE: **3.53**, R²: **0.9265**) |
| **Model 3: Yield Prediction** | **XGBoost Regressor** | Crop, Soil, Irrigation, Area, NPK, pH, Weather | Expected yield (Tons/Acre), interval bounds (Validation MAE: **0.59**, R²: **0.9825**) |

---

## 📁 Project Architecture

```
d:\MINI\
├── backend/
│   ├── app/
│   │   ├── api/          # REST API endpoints (farms, soil, weather, analysis, simulation, etc.)
│   │   ├── core/         # Configuration & settings
│   │   ├── db/           # SQLAlchemy models & SQLite setup
│   │   ├── ml/           # XGBoost Predictor & SHAP Explainer services
│   │   ├── services/     # Weather, Soil OCR, ReportLab PDF & AI Assistant
│   │   ├── schemas/      # Pydantic schemas
│   │   └── main.py       # FastAPI application entrypoint
├── training/
│   ├── generate_datasets.py  # Synthetic benchmark dataset generator
│   └── train_models.py       # Model training & metrics exporter
├── models/
│   ├── crop_suitability_model.joblib
│   ├── farm_risk_model.joblib
│   ├── yield_prediction_model.joblib
│   └── metrics.json
├── frontend/             # React + Vite + Tailwind CSS app
├── requirements.txt
├── docker-compose.yml
└── README.md
```

---

## ⚡ Quick Start Guide

### 1. Prerequisites
- Python 3.11+
- Node.js v18+ and npm

### 2. Backend & ML Setup
```bash
# Create virtual environment
python -m venv venv
.\venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Generate benchmark datasets & train XGBoost models
python training/generate_datasets.py
python training/train_models.py

# Start FastAPI backend
uvicorn backend.app.main:app --reload --port 8000
```
Backend Swagger API documentation will be available at: `http://localhost:8000/docs`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend web application will run at: `http://localhost:5173`

---

## 📜 Agricultural Advisory Disclaimer
AgriContext AI is an artificial intelligence-based decision-support software application. All predictions, risk ratings, and feature attributions are statistical approximations intended for exploratory evaluation. Consult certified agronomists before taking real-world farming actions.
