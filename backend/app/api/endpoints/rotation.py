from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import Farm
from app.schemas.schemas import RotationSnapshot
from app.services.rotation_service import rotation_service

router = APIRouter()

@router.get("/{farm_id}", response_model=RotationSnapshot)
def get_crop_rotation(farm_id: int, db: Session = Depends(get_db)):
    farm = db.query(Farm).filter(Farm.id == farm_id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm profile not found")
        
    res = rotation_service.generate_rotation_plan(current_crop=farm.current_crop)
    return res
