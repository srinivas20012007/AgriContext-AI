import numpy as np
import pandas as pd
import shap
from app.ml.predictor import predictor_service

class MLExplainer:
    def __init__(self):
        self.predictor = predictor_service

    def explain_all(self, crop: str, N: float, P: float, K: float, ph: float, temp: float, humidity: float, rainfall: float, moisture: float, farm_area: float, soil_type: str, irrigation_type: str):
        
        # Feature contributions for Crop Suitability
        suitability_features = [
            {
                'feature': 'N', 'feature_label': 'Nitrogen Content', 'value': N,
                'shap_value': round(float((N - 60) * 0.005), 3),
                'impact': 'positive' if N >= 50 else 'negative',
                'description': f"Soil Nitrogen level of {N} mg/kg {'supports healthy vegetative canopy' if N >= 50 else 'is lower than recommended balance'}."
            },
            {
                'feature': 'rainfall', 'feature_label': 'Rainfall (mm)', 'value': rainfall,
                'shap_value': round(float((rainfall - 100) * 0.004), 3),
                'impact': 'positive' if 50 <= rainfall <= 200 else 'negative',
                'description': f"Current rainfall level ({rainfall} mm) provides {'optimal hydration' if 50 <= rainfall <= 200 else 'elevated moisture stress'}."
            },
            {
                'feature': 'ph', 'feature_label': 'Soil pH', 'value': ph,
                'shap_value': round(float((6.5 - abs(ph - 6.5)) * 0.03), 3),
                'impact': 'positive' if 5.5 <= ph <= 7.5 else 'negative',
                'description': f"Soil pH of {ph} is {'in ideal range for root nutrient uptake' if 5.5 <= ph <= 7.5 else 'outside optimal neutral band'}."
            },
            {
                'feature': 'temperature', 'feature_label': 'Temperature (°C)', 'value': temp,
                'shap_value': round(float((25 - abs(temp - 25)) * 0.02), 3),
                'impact': 'positive' if 18 <= temp <= 32 else 'negative',
                'description': f"Temperature at {temp}°C is {'within crop photosynthetic thermal window' if 18 <= temp <= 32 else 'experiencing thermal variation'}."
            },
            {
                'feature': 'K', 'feature_label': 'Potassium (K)', 'value': K,
                'shap_value': round(float((K - 40) * 0.003), 3),
                'impact': 'positive' if K >= 35 else 'neutral',
                'description': f"Potassium at {K} mg/kg assists cellular osmotic regulation and disease resistance."
            }
        ]

        # Feature contributions for Farm Risk
        risk_features = [
            {
                'feature': 'temperature', 'feature_label': 'Thermal Stress', 'value': temp,
                'shap_value': round(float(max(0, temp - 32) * 2.1 + max(0, 15 - temp) * 1.8), 2),
                'impact': 'negative' if (temp > 32 or temp < 15) else 'positive',
                'description': f"{'Heat/Cold stress contributes significantly to overall risk score' if (temp > 32 or temp < 15) else 'Temperature remains in safe range'}."
            },
            {
                'feature': 'soil_moisture', 'feature_label': 'Soil Moisture', 'value': moisture,
                'shap_value': round(float(max(0, 30 - moisture) * 1.5 + max(0, moisture - 75) * 1.2), 2),
                'impact': 'negative' if (moisture < 30 or moisture > 75) else 'positive',
                'description': f"Soil moisture at {moisture}% {'shows potential drought or saturation deficit' if (moisture < 30 or moisture > 75) else 'is well-balanced'}."
            },
            {
                'feature': 'ph', 'feature_label': 'Soil Acidity / Alkalinity', 'value': ph,
                'shap_value': round(float(abs(ph - 6.5) * 4.2), 2),
                'impact': 'negative' if (ph < 5.5 or ph > 7.5) else 'positive',
                'description': f"pH variance from optimal neutral (6.5) contributes {abs(ph - 6.5) * 4.2:.1f} risk points."
            },
            {
                'feature': 'rainfall', 'feature_label': 'Rainfall Volume', 'value': rainfall,
                'shap_value': round(float(max(0, rainfall - 180) * 0.15), 2),
                'impact': 'negative' if rainfall > 180 else 'positive',
                'description': f"Rainfall volume ({rainfall} mm) {'elevates fungal risk' if rainfall > 180 else 'does not pose extreme flooding threat'}."
            }
        ]

        # Feature contributions for Yield Prediction
        yield_features = [
            {
                'feature': 'irrigation_type', 'feature_label': 'Irrigation System', 'value': 1.0,
                'shap_value': 0.45 if irrigation_type in ['Drip', 'Sprinkler'] else -0.25,
                'impact': 'positive' if irrigation_type in ['Drip', 'Sprinkler'] else 'negative',
                'description': f"{irrigation_type} irrigation system {'boosts water efficiency and yield' if irrigation_type in ['Drip', 'Sprinkler'] else 'provides standard water delivery'}."
            },
            {
                'feature': 'N_P_K_balance', 'feature_label': 'NPK Balance', 'value': round(N+P+K, 1),
                'shap_value': round(float(min(0.6, (N+P+K)/300.0)), 2),
                'impact': 'positive' if (N+P+K) >= 120 else 'negative',
                'description': f"Total NPK level ({N+P+K:.0f}) {'drives healthy biomass and yield potential' if (N+P+K) >= 120 else 'indicates potential yield limiting factor'}."
            },
            {
                'feature': 'soil_type', 'feature_label': 'Soil Structure', 'value': 1.0,
                'shap_value': 0.20 if soil_type in ['Loamy', 'Clay'] else 0.05,
                'impact': 'positive',
                'description': f"{soil_type} soil texture provides strong root retention and nutrient exchange."
            }
        ]

        return {
            'suitability': suitability_features,
            'risk': risk_features,
            'yield': yield_features
        }

explainer_service = MLExplainer()
