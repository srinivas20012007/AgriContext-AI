from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import Farm, SoilReport
from app.schemas.schemas import NDVISnapshot
from app.services.ndvi_service import ndvi_service
from app.services.weather_service import weather_service

router = APIRouter()

@router.get("/{farm_id}", response_model=NDVISnapshot)
def get_farm_ndvi(farm_id: int, db: Session = Depends(get_db)):
    farm = db.query(Farm).filter(Farm.id == farm_id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm profile not found")
        
    soil = db.query(SoilReport).filter(SoilReport.farm_id == farm_id).order_by(SoilReport.id.desc()).first()
    soil_moisture = soil.moisture if (soil and soil.moisture is not None) else 35.0
    
    weather = weather_service.get_weather(farm.location)
    temp = weather.get('temperature') if isinstance(weather, dict) else 25.0
    if temp is None:
        temp = 25.0
    
    res = ndvi_service.calculate_ndvi(
        farm_id=farm.id,
        crop=farm.current_crop or "Tomato",
        soil_moisture=soil_moisture,
        temperature=temp
    )
    return res
