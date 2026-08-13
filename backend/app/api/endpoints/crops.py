from fastapi import APIRouter, Query
from app.core.crop_database import CROP_DATABASE, search_crops, recommend_crops

router = APIRouter()

@router.get("/crops")
def get_all_crops():
    return {
        "status": "success",
        "count": len(CROP_DATABASE),
        "crops": CROP_DATABASE
    }

@router.get("/crops/search")
def search_crop_list(q: str = Query("", description="Crop search query in English, Tamil, or Scientific name")):
    results = search_crops(q)
    return {
        "status": "success",
        "query": q,
        "count": len(results),
        "crops": results
    }

@router.get("/crops/recommend")
def recommend_suitable_crops(
    district: str = Query("Erode", description="District name"),
    soil_ph: float = Query(6.5, description="Soil pH value"),
    temp: float = Query(28.0, description="Temperature °C"),
    water_avail: str = Query("Medium", description="Water availability")
):
    recs = recommend_crops(district=district, soil_ph=soil_ph, temp=temp, water_avail=water_avail)
    return {
        "status": "success",
        "district": district,
        "soil_ph": soil_ph,
        "temperature": temp,
        "recommendations": recs
    }
