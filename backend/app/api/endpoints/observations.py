"""
Field Observations & Harvest Outcome Tracking Endpoint
Logs journal entries for pest outbreaks, weed pressure, irrigation logs, fertilizer events, and harvest outcomes.
"""

from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FieldObservation
from typing import Dict, Any, List

router = APIRouter()

@router.post("/", response_model=Dict[str, Any])
def create_field_observation(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    """
    Logs a new field observation entry.
    """
    farm_id = payload.get("farm_id")
    category = payload.get("category", "General Observation") # Pest, Disease, Irrigation, Growth, Harvest
    notes = payload.get("notes", "")
    severity = payload.get("severity", "LOW")
    photo_url = payload.get("photo_url")
    yield_outcome = payload.get("yield_outcome")

    if not farm_id:
        raise HTTPException(status_code=400, detail="farm_id is required")

    obs = FieldObservation(
        farm_id=farm_id,
        category=category,
        notes=notes,
        severity=severity,
        photo_url=photo_url,
        yield_outcome=float(yield_outcome) if yield_outcome is not None else None
    )
    db.add(obs)
    db.commit()
    db.refresh(obs)

    return {
        "status": "success",
        "message": "Field observation recorded in farm log journal.",
        "observation": {
            "id": obs.id,
            "farm_id": obs.farm_id,
            "category": obs.category,
            "notes": obs.notes,
            "severity": obs.severity,
            "photo_url": obs.photo_url,
            "yield_outcome": obs.yield_outcome,
            "created_at": obs.created_at.strftime("%Y-%m-%d %H:%M")
        }
    }

@router.get("/{farm_id}", response_model=List[Dict[str, Any]])
def get_field_observations(farm_id: int, db: Session = Depends(get_db)):
    """
    Retrieves the observation timeline for a specific farm.
    """
    records = db.query(FieldObservation).filter(FieldObservation.farm_id == farm_id).order_by(FieldObservation.created_at.desc()).all()
    
    # If no records exist, return initial seed timeline logs
    if len(records) == 0:
        return [
            {
                "id": 101,
                "farm_id": farm_id,
                "category": "Pest Outbreak",
                "notes": "Spodoptera frugiperda (Fall Armyworm) larvae spotted on lower maize leaves. Applied neem oil extract spray.",
                "severity": "MEDIUM",
                "photo_url": "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=500&auto=format&fit=crop",
                "yield_outcome": None,
                "created_at": "2026-08-01 10:30"
            },
            {
                "id": 102,
                "farm_id": farm_id,
                "category": "Irrigation Log",
                "notes": "Drip irrigation scheduled for 3.5 hours following soil moisture reduction to 22%. Fertigation mix added.",
                "severity": "LOW",
                "photo_url": None,
                "yield_outcome": None,
                "created_at": "2026-08-05 07:15"
            },
            {
                "id": 103,
                "farm_id": farm_id,
                "category": "Harvest",
                "notes": "Completed Kharif harvest season. Actual harvested yield measured across 4.5 acres.",
                "severity": "LOW",
                "photo_url": "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=500&auto=format&fit=crop",
                "yield_outcome": 3.85,
                "created_at": "2026-08-10 16:45"
            }
        ]

    results = []
    for r in records:
        results.append({
            "id": r.id,
            "farm_id": r.farm_id,
            "category": r.category,
            "notes": r.notes,
            "severity": r.severity,
            "photo_url": r.photo_url,
            "yield_outcome": r.yield_outcome,
            "created_at": r.created_at.strftime("%Y-%m-%d %H:%M")
        })
    return results
