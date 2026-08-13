from fastapi import APIRouter
from app.core.district_data import DISTRICT_DATABASE
from typing import Dict, Any

router = APIRouter()

@router.get("", response_model=Dict[str, Any])
def get_all_districts():
    """
    Returns the comprehensive list of Indian states and districts (including all 38 Tamil Nadu districts)
    with exact coordinates, major crops, soil types, and regional mandis.
    """
    states_summary = {}
    total_districts = 0

    for state_name, districts_map in DISTRICT_DATABASE.items():
        states_summary[state_name] = []
        for dist_name, info in districts_map.items():
            total_districts += 1
            states_summary[state_name].append({
                "district": dist_name,
                "state": state_name,
                "latitude": info["lat"],
                "longitude": info["lon"],
                "major_crops": info["crops"],
                "soil_type": info["soil"],
                "mandi": info["mandi"]
            })

    return {
        "status": "success",
        "total_states": len(DISTRICT_DATABASE),
        "total_districts": total_districts,
        "states": list(DISTRICT_DATABASE.keys()),
        "districts_by_state": states_summary
    }
