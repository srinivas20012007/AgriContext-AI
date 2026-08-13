import random
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import Farm
from app.schemas.schemas import FarmCreate, FarmResponse

router = APIRouter()

@router.post("", response_model=FarmResponse, status_code=status.HTTP_201_CREATED)
def create_farm(farm_in: FarmCreate, db: Session = Depends(get_db)):
    code = f"FARM-2026-{random.randint(100, 999)}"
    db_farm = Farm(
        farm_id_code=code,
        farmer_name=farm_in.farmer_name,
        location=farm_in.location,
        farm_area=farm_in.farm_area,
        soil_type=farm_in.soil_type,
        irrigation_type=farm_in.irrigation_type,
        previous_crop=farm_in.previous_crop,
        current_crop=farm_in.current_crop
    )
    db.add(db_farm)
    db.commit()
    db.refresh(db_farm)
    return db_farm

@router.get("", response_model=List[FarmResponse])
def list_farms(db: Session = Depends(get_db)):
    farms = db.query(Farm).all()
    if not farms:
        # Seed default demo farm if table is empty
        demo_farm = Farm(
            farm_id_code="FARM-2026-101",
            farmer_name="Rajesh Kumar",
            location="Punjab, India",
            farm_area=8.5,
            soil_type="Loamy",
            irrigation_type="Drip",
            previous_crop="Wheat",
            current_crop="Tomato"
        )
        db.add(demo_farm)
        db.commit()
        db.refresh(demo_farm)
        return [demo_farm]
    return farms

@router.get("/{farm_id}", response_model=FarmResponse)
def get_farm(farm_id: int, db: Session = Depends(get_db)):
    farm = db.query(Farm).filter(Farm.id == farm_id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm profile not found")
    return farm
