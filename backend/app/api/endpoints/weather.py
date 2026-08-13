from fastapi import APIRouter, Query, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FieldBoundary, WeatherRecord
from app.services.weather_service import weather_service
import datetime

router = APIRouter()

@router.get("/current")
def get_current_weather(
    field_id: int = Query(None, description="Field boundary ID"),
    latitude: float = Query(None, description="Exact field centroid latitude"),
    longitude: float = Query(None, description="Exact field centroid longitude"),
    location: str = Query(None, description="Location name string"),
    db: Session = Depends(get_db)
):
    """
    Single Source of Truth Weather Endpoint.
    Fetches real-time, 24-hour hourly, 7-day daily forecast, and historical weather from Open-Meteo for exact centroid coordinates.
    """
    lat, lon = latitude, longitude

    if field_id and (lat is None or lon is None):
        field_obj = db.query(FieldBoundary).filter(FieldBoundary.id == field_id).first()
        if field_obj:
            lat = field_obj.centroid_lat
            lon = field_obj.centroid_lon
            location = location or field_obj.field_name

    data = weather_service.get_weather(location=location or "Selected Field Centroid", lat=lat, lon=lon)
    return data

@router.post("/sync")
def sync_weather_record(
    field_id: int = Query(..., description="Field boundary ID"),
    db: Session = Depends(get_db)
):
    """
    Triggers backend weather sync and saves weather snapshot into database.
    """
    field_obj = db.query(FieldBoundary).filter(FieldBoundary.id == field_id).first()
    if not field_obj:
        return {"status": "error", "message": f"Field boundary with ID {field_id} not found."}

    data = weather_service.get_weather(
        location=field_obj.field_name,
        lat=field_obj.centroid_lat,
        lon=field_obj.centroid_lon
    )

    if data.get("status") == "LIVE":
        w_rec = WeatherRecord(
            field_boundary_id=field_obj.id,
            location=data["location"],
            latitude=data["latitude"],
            longitude=data["longitude"],
            temperature=data["temperature"],
            humidity=data["humidity"],
            rainfall=data["rainfall"],
            wind_speed=data["wind_speed"],
            wind_direction=data["wind_direction"],
            cloud_cover=data["cloud_cover"],
            rain_probability=data["rain_probability"],
            condition=data["condition"],
            data_type="CURRENT",
            source_api=data["source"],
            status="LIVE",
            hourly_data=data.get("hourly"),
            forecast_data=data.get("forecast"),
            historical_data=data.get("history"),
            retrieved_at=datetime.datetime.utcnow()
        )
        db.add(w_rec)
        db.commit()
        db.refresh(w_rec)

    return {
        "status": "success",
        "message": f"Weather telemetry synchronized for field '{field_obj.field_name}'",
        "weather": data
    }
