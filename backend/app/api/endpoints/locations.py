from fastapi import APIRouter, Query
from app.core.tn_location_database import search_tn_locations, TN_DISTRICTS_DATA

router = APIRouter()

@router.get("/locations/search")
def search_locations(q: str = Query(..., min_length=1, description="Search location query in English or Tamil")):
    results = search_tn_locations(q)
    return {
        "status": "success",
        "query": q,
        "count": len(results),
        "locations": results
    }

@router.get("/locations/districts")
def get_districts():
    districts = [
        {
            "name": d["district"],
            "tamil_name": d["tamil"],
            "latitude": d["lat"],
            "longitude": d["lon"]
        } for d in TN_DISTRICTS_DATA
    ]
    return {
        "status": "success",
        "count": len(districts),
        "districts": districts
    }

@router.get("/locations/taluks")
def get_taluks(district: str = Query(..., description="District name")):
    taluks = []
    for d in TN_DISTRICTS_DATA:
        if d["district"].lower() == district.lower():
            for t in d.get("taluks", []):
                taluks.append({
                    "name": t["taluk"],
                    "tamil_name": t["tamil"],
                    "latitude": t["lat"],
                    "longitude": t["lon"],
                    "villages": t.get("villages", [])
                })
            break

    return {
        "status": "success",
        "district": district,
        "count": len(taluks),
        "taluks": taluks
    }
