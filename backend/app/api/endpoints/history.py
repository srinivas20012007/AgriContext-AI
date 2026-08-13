import datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FarmAnalysis, Farm

router = APIRouter()

@router.get("/{farm_id}")
def get_farm_history(farm_id: int, db: Session = Depends(get_db)):
    farm = db.query(Farm).filter(Farm.id == farm_id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm profile not found")
        
    analyses = db.query(FarmAnalysis).filter(FarmAnalysis.farm_id == farm_id).order_by(FarmAnalysis.created_at.desc()).all()
    
    records = []
    trends = []
    
    for a in analyses:
        date_str = a.created_at.strftime("%Y-%m-%d %H:%M") if a.created_at else datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M")
        date_short = a.created_at.strftime("%b %d") if a.created_at else datetime.datetime.utcnow().strftime("%b %d")
        
        w_snap = a.weather_snapshot if isinstance(a.weather_snapshot, dict) else {}
        
        item = {
            'id': a.id,
            'farm_id': a.farm_id,
            'crop': a.crop,
            'growth_stage': a.growth_stage,
            'risk_score': a.risk_score,
            'risk_category': a.risk_category,
            'expected_yield': a.expected_yield,
            'date': date_str,
            'soil_snapshot': a.soil_snapshot or {},
            'weather_snapshot': w_snap,
            'crop_suitability': a.crop_suitability_top3 or [],
            'shap_explanations': a.shap_explanations or {},
            'advisory': a.advisory or ""
        }
        records.append(item)
        trends.append({
            'date': date_short,
            'risk_score': a.risk_score,
            'expected_yield': a.expected_yield,
            'temperature': w_snap.get('temperature', 26.5),
            'rainfall': w_snap.get('rainfall', 12.5)
        })
        
    return {
        'farm_id_code': farm.farm_id_code,
        'farmer_name': farm.farmer_name,
        'history': records,
        'trends': trends[::-1] # chronological order
    }
