import os
import sys

# Add backend directory to sys.path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

from app.ml.predictor import predictor_service
from app.ml.explainer import explainer_service
from app.services.weather_service import weather_service
from app.services.pdf_generator import pdf_generator_service

def test():
    print("Testing ML Predictor Service...")
    crop_suit = predictor_service.predict_crop_suitability(80, 45, 50, 26.5, 62, 6.5, 25)
    print("  Model 1 (Crop Suitability Top 3):", crop_suit)
    
    risk_res = predictor_service.predict_farm_risk("Tomato", 80, 45, 50, 6.5, 26.5, 62, 25, 35, "Vegetative")
    print("  Model 2 (Farm Risk Index):", risk_res)
    
    yield_res = predictor_service.predict_yield("Tomato", "Loamy", "Drip", 5.5, 80, 45, 50, 6.5, 26.5, 25, 35, "Vegetative")
    print("  Model 3 (Yield Prediction):", yield_res)
    
    print("\nTesting SHAP Explainer...")
    shap_res = explainer_service.explain_all("Tomato", 80, 45, 50, 6.5, 26.5, 62, 25, 35, 5.5, "Loamy", "Drip")
    print("  SHAP Features Extracted:", len(shap_res['suitability']))

    print("\nTesting ReportLab PDF Generator...")
    os.makedirs("reports", exist_ok=True)
    pdf_path = os.path.join("reports", "Test_Farm_Intelligence_Report.pdf")
    
    test_analysis_data = {
        'farm_id_code': 'FARM-2026-101',
        'farmer_name': 'Rajesh Kumar',
        'location': 'Punjab, India',
        'crop': 'Tomato',
        'growth_stage': 'Vegetative',
        'risk_score': risk_res['risk_score'],
        'risk_category': risk_res['risk_category'],
        'expected_yield': yield_res['expected_yield'],
        'yield_min': yield_res['yield_min'],
        'yield_max': yield_res['yield_max'],
        'crop_suitability': crop_suit,
        'shap_explanations': shap_res,
        'soil_snapshot': {'ph': 6.5, 'nitrogen': 80, 'phosphorus': 45, 'potassium': 50, 'moisture': 35, 'organic_carbon': 0.65},
        'weather_snapshot': {'temperature': 26.5, 'humidity': 62, 'rainfall': 12.5, 'wind_speed': 8.5, 'condition': 'Partly Cloudy'},
        'advisory': 'Maintain regular drip irrigation schedules and monitor soil moisture weekly.'
    }
    
    pdf_generator_service.generate_report(test_analysis_data, pdf_path)
    print("  PDF Report Generated:", pdf_path, "Size:", os.path.getsize(pdf_path), "bytes")
    print("\nEnd-to-End System Integration Verification Passed!")

if __name__ == '__main__':
    test()
