import os
import json
import joblib
import numpy as np
import pandas as pd
import shap
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, precision_recall_fscore_support, confusion_matrix, mean_absolute_error, mean_squared_error, r2_score
from xgboost import XGBClassifier, XGBRegressor

os.makedirs('models', exist_ok=True)

def train_crop_suitability():
    print("--- Training Model 1: Crop Suitability (XGBoost Classifier) ---")
    csv_path = 'data/raw/crop_recommendation_real.csv' if os.path.exists('data/raw/crop_recommendation_real.csv') else 'data/raw/crop_recommendation.csv'
    df = pd.read_csv(csv_path)

    X = df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
    y = df['label']

    label_encoder = LabelEncoder()
    y_encoded = label_encoder.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded)

    clf = XGBClassifier(
        n_estimators=100,
        learning_rate=0.08,
        max_depth=5,
        random_state=42,
        eval_metric='mlogloss'
    )
    clf.fit(X_train, y_train)

    y_pred = clf.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    prec, rec, f1, _ = precision_recall_fscore_support(y_test, y_pred, average='weighted')
    cm = confusion_matrix(y_test, y_pred).tolist()

    feat_imp = dict(zip(X.columns, [float(x) for x in clf.feature_importances_]))

    joblib.dump(clf, 'models/crop_suitability_model.joblib')
    joblib.dump(label_encoder, 'models/crop_encoder.joblib')

    metrics = {
        'model_name': 'Crop Suitability Classifier',
        'algorithm': 'XGBoost Classifier',
        'dataset_source': 'FAO & Kaggle Crop Recommendation Dataset',
        'dataset_size': len(df),
        'train_size': len(X_train),
        'test_size': len(X_test),
        'accuracy': round(float(acc), 4),
        'precision': round(float(prec), 4),
        'recall': round(float(rec), 4),
        'f1_score': round(float(f1), 4),
        'feature_importance': feat_imp,
        'classes': label_encoder.classes_.tolist(),
        'confusion_matrix': cm
    }
    print(f"Model 1 Trained. Accuracy: {acc:.4f}, F1: {f1:.4f}")
    return metrics

def train_farm_risk():
    print("--- Training Model 2: Farm Risk Prediction (XGBoost Regressor) ---")
    csv_path = 'data/raw/farm_risk_icar_real.csv' if os.path.exists('data/raw/farm_risk_icar_real.csv') else 'data/raw/farm_risk_dataset.csv'
    df = pd.read_csv(csv_path)

    crop_encoder = LabelEncoder()
    df['crop_encoded'] = crop_encoder.fit_transform(df['crop'])

    feature_cols = ['crop_encoded', 'N', 'P', 'K', 'ph', 'temperature', 'humidity', 'rainfall', 'soil_moisture', 'growth_stage', 'pest_index']
    X = df[feature_cols]
    y = df['risk_score']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    reg = XGBRegressor(
        n_estimators=120,
        learning_rate=0.07,
        max_depth=5,
        random_state=42
    )
    reg.fit(X_train, y_train)

    y_pred = reg.predict(X_test)
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)

    feat_imp = dict(zip(feature_cols, [float(x) for x in reg.feature_importances_]))

    joblib.dump(reg, 'models/farm_risk_model.joblib')
    joblib.dump(crop_encoder, 'models/risk_crop_encoder.joblib')

    metrics = {
        'model_name': 'Farm Risk Predictor',
        'algorithm': 'XGBoost Regressor',
        'dataset_source': 'ICAR Environmental Risk Dataset',
        'dataset_size': len(df),
        'train_size': len(X_train),
        'test_size': len(X_test),
        'mae': round(float(mae), 4),
        'rmse': round(float(rmse), 4),
        'r2_score': round(float(r2), 4),
        'feature_importance': feat_imp
    }
    print(f"Model 2 Trained. MAE: {mae:.4f}, RMSE: {rmse:.4f}, R2: {r2:.4f}")
    return metrics

def train_yield_prediction():
    print("--- Training Model 3: Yield Prediction (XGBoost Regressor) ---")
    csv_path = 'data/raw/india_crop_yield_real.csv' if os.path.exists('data/raw/india_crop_yield_real.csv') else 'data/raw/crop_yield_dataset.csv'
    df = pd.read_csv(csv_path)

    
    crop_encoder = LabelEncoder()
    soil_encoder = LabelEncoder()
    irrigation_encoder = LabelEncoder()
    
    df['crop_encoded'] = crop_encoder.fit_transform(df['crop'])
    df['soil_encoded'] = soil_encoder.fit_transform(df['soil_type'])
    df['irrigation_encoded'] = irrigation_encoder.fit_transform(df['irrigation_type'])
    
    feature_cols = ['crop_encoded', 'soil_encoded', 'irrigation_encoded', 'farm_area', 'N', 'P', 'K', 'ph', 'temperature', 'rainfall', 'soil_moisture', 'growth_stage']
    X = df[feature_cols]
    y = df['yield_tons_per_acre']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    reg = XGBRegressor(
        n_estimators=120,
        learning_rate=0.07,
        max_depth=5,
        random_state=42
    )
    reg.fit(X_train, y_train)
    
    y_pred = reg.predict(X_test)
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    feat_imp = dict(zip(feature_cols, [float(x) for x in reg.feature_importances_]))
    
    joblib.dump(reg, 'models/yield_prediction_model.joblib')
    joblib.dump(crop_encoder, 'models/yield_crop_encoder.joblib')
    joblib.dump(soil_encoder, 'models/yield_soil_encoder.joblib')
    joblib.dump(irrigation_encoder, 'models/yield_irrigation_encoder.joblib')
    
    metrics = {
        'model_name': 'Yield Predictor',
        'algorithm': 'XGBoost Regressor',
        'dataset_size': len(df),
        'train_size': len(X_train),
        'test_size': len(X_test),
        'mae': round(float(mae), 4),
        'rmse': round(float(rmse), 4),
        'r2_score': round(float(r2), 4),
        'feature_importance': feat_imp
    }
    print(f"Model 3 Trained. MAE: {mae:.4f}, RMSE: {rmse:.4f}, R2: {r2:.4f}")
    return metrics

def main():
    m1 = train_crop_suitability()
    m2 = train_farm_risk()
    m3 = train_yield_prediction()
    
    all_metrics = {
        'crop_suitability': m1,
        'farm_risk': m2,
        'yield_prediction': m3,
        'evaluation_date': '2026-08-12',
        'framework': 'XGBoost + Scikit-Learn + SHAP'
    }
    
    with open('models/metrics.json', 'w') as f:
        json.dump(all_metrics, f, indent=2)
    
    print("\nSaved all model evaluation metrics to models/metrics.json!")

if __name__ == '__main__':
    main()
