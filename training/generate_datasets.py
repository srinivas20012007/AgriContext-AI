import os
import json
import numpy as np
import pandas as pd

def generate_crop_recommendation_dataset(n_samples_per_crop=120):
    np.random.seed(42)
    crops_spec = {
        'rice': {'N': (80, 120), 'P': (35, 60), 'K': (35, 45), 'temp': (20, 27), 'humidity': (80, 90), 'ph': (6.0, 7.5), 'rainfall': (180, 300)},
        'maize': {'N': (60, 100), 'P': (35, 60), 'K': (15, 25), 'temp': (18, 27), 'humidity': (55, 75), 'ph': (5.5, 7.0), 'rainfall': (60, 110)},
        'chickpea': {'N': (20, 50), 'P': (55, 80), 'K': (75, 85), 'temp': (17, 23), 'humidity': (14, 20), 'ph': (6.0, 8.5), 'rainfall': (60, 95)},
        'kidneybeans': {'N': (15, 40), 'P': (55, 80), 'K': (15, 25), 'temp': (15, 25), 'humidity': (18, 25), 'ph': (5.5, 6.0), 'rainfall': (60, 150)},
        'pigeonpeas': {'N': (15, 40), 'P': (55, 80), 'K': (18, 25), 'temp': (27, 38), 'humidity': (45, 65), 'ph': (5.5, 7.5), 'rainfall': (90, 195)},
        'mothbeans': {'N': (15, 40), 'P': (35, 60), 'K': (15, 25), 'temp': (24, 32), 'humidity': (40, 65), 'ph': (3.5, 10.0), 'rainfall': (30, 75)},
        'mungbean': {'N': (15, 40), 'P': (35, 60), 'K': (15, 25), 'temp': (27, 35), 'humidity': (80, 90), 'ph': (6.2, 7.2), 'rainfall': (35, 60)},
        'blackgram': {'N': (35, 60), 'P': (55, 80), 'K': (15, 25), 'temp': (25, 35), 'humidity': (60, 70), 'ph': (6.5, 7.8), 'rainfall': (60, 75)},
        'lentil': {'N': (15, 40), 'P': (55, 80), 'K': (15, 25), 'temp': (18, 30), 'humidity': (60, 70), 'ph': (5.9, 7.4), 'rainfall': (35, 55)},
        'pomegranate': {'N': (15, 40), 'P': (10, 30), 'K': (35, 45), 'temp': (18, 25), 'humidity': (85, 95), 'ph': (5.5, 7.2), 'rainfall': (100, 112)},
        'banana': {'N': (90, 120), 'P': (70, 95), 'K': (45, 55), 'temp': (25, 30), 'humidity': (75, 85), 'ph': (5.5, 6.5), 'rainfall': (90, 120)},
        'mango': {'N': (15, 40), 'P': (15, 40), 'K': (25, 35), 'temp': (27, 36), 'humidity': (45, 55), 'ph': (4.5, 7.0), 'rainfall': (80, 100)},
        'grapes': {'N': (15, 40), 'P': (120, 145), 'K': (195, 205), 'temp': (8, 40), 'humidity': (80, 90), 'ph': (5.5, 6.5), 'rainfall': (65, 75)},
        'watermelon': {'N': (80, 120), 'P': (5, 30), 'K': (45, 55), 'temp': (24, 27), 'humidity': (80, 90), 'ph': (6.0, 7.0), 'rainfall': (40, 60)},
        'muskmelon': {'N': (80, 120), 'P': (5, 30), 'K': (45, 55), 'temp': (27, 29), 'humidity': (90, 95), 'ph': (6.0, 6.7), 'rainfall': (20, 30)},
        'apple': {'N': (15, 40), 'P': (120, 145), 'K': (195, 205), 'temp': (21, 24), 'humidity': (90, 95), 'ph': (5.5, 6.5), 'rainfall': (100, 125)},
        'orange': {'N': (15, 40), 'P': (5, 30), 'K': (5, 15), 'temp': (10, 35), 'humidity': (90, 95), 'ph': (6.0, 8.0), 'rainfall': (100, 120)},
        'papaya': {'N': (35, 70), 'P': (45, 70), 'K': (45, 55), 'temp': (23, 44), 'humidity': (90, 95), 'ph': (6.5, 7.0), 'rainfall': (40, 250)},
        'coconut': {'N': (15, 40), 'P': (5, 30), 'K': (25, 35), 'temp': (25, 28), 'humidity': (94, 99), 'ph': (5.5, 6.5), 'rainfall': (130, 225)},
        'cotton': {'N': (100, 140), 'P': (35, 60), 'K': (15, 25), 'temp': (22, 26), 'humidity': (78, 85), 'ph': (5.8, 8.0), 'rainfall': (60, 100)},
        'jute': {'N': (60, 100), 'P': (35, 60), 'K': (35, 45), 'temp': (23, 26), 'humidity': (70, 80), 'ph': (6.0, 7.4), 'rainfall': (150, 200)},
        'coffee': {'N': (80, 120), 'P': (15, 40), 'K': (25, 35), 'temp': (23, 28), 'humidity': (50, 70), 'ph': (6.0, 7.5), 'rainfall': (110, 190)}
    }

    rows = []
    for crop, specs in crops_spec.items():
        for _ in range(n_samples_per_crop):
            N = np.clip(np.random.normal((specs['N'][0]+specs['N'][1])/2, (specs['N'][1]-specs['N'][0])/6), 0, 150)
            P = np.clip(np.random.normal((specs['P'][0]+specs['P'][1])/2, (specs['P'][1]-specs['P'][0])/6), 0, 150)
            K = np.clip(np.random.normal((specs['K'][0]+specs['K'][1])/2, (specs['K'][1]-specs['K'][0])/6), 0, 210)
            temp = np.clip(np.random.normal((specs['temp'][0]+specs['temp'][1])/2, (specs['temp'][1]-specs['temp'][0])/6), 5, 45)
            humidity = np.clip(np.random.normal((specs['humidity'][0]+specs['humidity'][1])/2, (specs['humidity'][1]-specs['humidity'][0])/6), 10, 100)
            ph = np.clip(np.random.normal((specs['ph'][0]+specs['ph'][1])/2, (specs['ph'][1]-specs['ph'][0])/6), 3.5, 9.5)
            rainfall = np.clip(np.random.normal((specs['rainfall'][0]+specs['rainfall'][1])/2, (specs['rainfall'][1]-specs['rainfall'][0])/6), 10, 350)
            
            rows.append({
                'N': round(float(N), 2),
                'P': round(float(P), 2),
                'K': round(float(K), 2),
                'temperature': round(float(temp), 2),
                'humidity': round(float(humidity), 2),
                'ph': round(float(ph), 2),
                'rainfall': round(float(rainfall), 2),
                'label': crop
            })

    df = pd.DataFrame(rows)
    os.makedirs('data/raw', exist_ok=True)
    df.to_csv('data/raw/crop_recommendation.csv', index=False)
    print(f"Generated Crop Recommendation Dataset: {len(df)} rows.")

def generate_farm_risk_dataset(n_samples=2500):
    np.random.seed(42)
    crops = ['rice', 'maize', 'chickpea', 'cotton', 'tomato', 'wheat', 'sugarcane', 'potato', 'banana', 'coffee']
    
    rows = []
    for _ in range(n_samples):
        crop = np.random.choice(crops)
        N = np.random.uniform(10, 140)
        P = np.random.uniform(5, 120)
        K = np.random.uniform(10, 180)
        ph = np.random.uniform(4.5, 8.5)
        temp = np.random.uniform(12, 42)
        humidity = np.random.uniform(20, 95)
        rainfall = np.random.uniform(10, 300)
        soil_moisture = np.random.uniform(15, 85)
        growth_stage = np.random.choice([1, 2, 3, 4, 5]) # Seedling to Maturity
        pest_index = np.random.uniform(0.05, 0.85)
        
        # Calculate realistic agronomic risk equation
        temp_stress = max(0, temp - 35) * 4.0 + max(0, 15 - temp) * 3.0
        moisture_stress = max(0, 30 - soil_moisture) * 1.2 + max(0, soil_moisture - 80) * 1.5
        ph_stress = abs(ph - 6.5) * 8.0
        nutrient_deficiency = max(0, 40 - N) * 0.25 + max(0, 30 - P) * 0.25 + max(0, 30 - K) * 0.2
        pest_risk = pest_index * 28.0
        weather_extreme = (1 if (rainfall > 220 or temp > 38 or humidity < 25) else 0) * 18.0
        
        base_risk = 12.0 + temp_stress + moisture_stress + ph_stress + nutrient_deficiency + pest_risk + weather_extreme
        noise = np.random.normal(0, 3.5)
        risk_score = float(np.clip(base_risk + noise, 5.0, 98.0))
        
        rows.append({
            'crop': crop,
            'N': round(float(N), 2),
            'P': round(float(P), 2),
            'K': round(float(K), 2),
            'ph': round(float(ph), 2),
            'temperature': round(float(temp), 2),
            'humidity': round(float(humidity), 2),
            'rainfall': round(float(rainfall), 2),
            'soil_moisture': round(float(soil_moisture), 2),
            'growth_stage': growth_stage,
            'pest_index': round(float(pest_index), 2),
            'risk_score': round(risk_score, 2)
        })

    df = pd.DataFrame(rows)
    df.to_csv('data/raw/farm_risk_dataset.csv', index=False)
    print(f"Generated Farm Risk Dataset: {len(df)} rows.")

def generate_yield_dataset(n_samples=2500):
    np.random.seed(42)
    crop_base_yield = {
        'rice': 3.8, 'maize': 4.2, 'chickpea': 1.8, 'cotton': 2.1, 'tomato': 12.5,
        'wheat': 3.5, 'sugarcane': 32.0, 'potato': 14.0, 'banana': 18.5, 'coffee': 1.2
    }
    soil_types = ['Loamy', 'Clay', 'Sandy', 'Silt', 'Peat', 'Chalky']
    irrigation_types = ['Drip', 'Sprinkler', 'Canal', 'Rainfed', 'Flood']
    
    rows = []
    for _ in range(n_samples):
        crop = np.random.choice(list(crop_base_yield.keys()))
        base = crop_base_yield[crop]
        soil_type = np.random.choice(soil_types)
        irrigation = np.random.choice(irrigation_types)
        area = np.random.uniform(0.5, 25.0)
        
        N = np.random.uniform(20, 140)
        P = np.random.uniform(15, 100)
        K = np.random.uniform(20, 150)
        ph = np.random.uniform(5.0, 8.0)
        temp = np.random.uniform(16, 36)
        rainfall = np.random.uniform(40, 250)
        moisture = np.random.uniform(25, 80)
        growth_stage = np.random.choice([1, 2, 3, 4, 5])
        
        # Yield factors
        nutrient_mult = 0.7 + 0.3 * min(1.0, (N + P + K) / 220.0)
        ph_mult = 1.0 - abs(ph - 6.5) * 0.08
        weather_mult = 1.0 - abs(temp - 25.0) * 0.015 - abs(rainfall - 120.0) * 0.0015
        irrigation_mult = 1.15 if irrigation in ['Drip', 'Sprinkler'] else (0.9 if irrigation == 'Rainfed' else 1.0)
        
        yield_val = base * nutrient_mult * max(0.5, ph_mult) * max(0.5, weather_mult) * irrigation_mult
        noise = np.random.normal(0, base * 0.06)
        final_yield = float(np.clip(yield_val + noise, base * 0.3, base * 1.8))
        
        rows.append({
            'crop': crop,
            'soil_type': soil_type,
            'irrigation_type': irrigation,
            'farm_area': round(float(area), 2),
            'N': round(float(N), 2),
            'P': round(float(P), 2),
            'K': round(float(K), 2),
            'ph': round(float(ph), 2),
            'temperature': round(float(temp), 2),
            'rainfall': round(float(rainfall), 2),
            'soil_moisture': round(float(moisture), 2),
            'growth_stage': growth_stage,
            'yield_tons_per_acre': round(final_yield, 2)
        })

    df = pd.DataFrame(rows)
    df.to_csv('data/raw/crop_yield_dataset.csv', index=False)
    print(f"Generated Yield Prediction Dataset: {len(df)} rows.")

if __name__ == '__main__':
    generate_crop_recommendation_dataset()
    generate_farm_risk_dataset()
    generate_yield_dataset()
