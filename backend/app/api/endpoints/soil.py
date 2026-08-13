import os
import shutil
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import SoilReport, Farm
from app.schemas.schemas import SoilReportInput, SoilReportResponse
from app.services.soil_ocr import soil_ocr_service

router = APIRouter()

@router.post("", response_model=SoilReportResponse)
def create_soil_report(soil_in: SoilReportInput, db: Session = Depends(get_db)):
    farm = db.query(Farm).filter(Farm.id == soil_in.farm_id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm profile not found")
        
    db_soil = SoilReport(
        farm_id=soil_in.farm_id,
        ph=soil_in.ph,
        nitrogen=soil_in.nitrogen,
        phosphorus=soil_in.phosphorus,
        potassium=soil_in.potassium,
        moisture=soil_in.moisture,
        organic_carbon=soil_in.organic_carbon or 0.65,
        extracted_via_ocr=0
    )
    db.add(db_soil)
    db.commit()
    db.refresh(db_soil)
    return db_soil

@router.post("/verify")
def verify_soil_report(payload: dict, db: Session = Depends(get_db)):
    """
    Saves verified soil report parameters (type: MEASURED, source: Uploaded Soil Report).
    """
    farm_id = payload.get("farm_id", 1)
    farm = db.query(Farm).filter(Farm.id == farm_id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm profile not found")

    db_soil = SoilReport(
        farm_id=farm_id,
        ph=payload.get("ph"),
        nitrogen=payload.get("nitrogen"),
        phosphorus=payload.get("phosphorus"),
        potassium=payload.get("potassium"),
        moisture=payload.get("moisture"),
        organic_carbon=payload.get("organic_carbon"),
        electrical_conductivity=payload.get("electrical_conductivity", 1.2),
        extracted_via_ocr=payload.get("extracted_via_ocr", 1),
        verification_status="VERIFIED",
        report_filename=payload.get("report_filename", "soil_report.pdf"),
        report_date=payload.get("report_date", "2026-08-12")
    )
    db.add(db_soil)
    db.commit()
    db.refresh(db_soil)

    return {
        "status": "success",
        "message": "Soil report parameters verified and saved as MEASURED.",
        "soil_report": {
            "id": db_soil.id,
            "farm_id": db_soil.farm_id,
            "ph": db_soil.ph,
            "nitrogen": db_soil.nitrogen,
            "phosphorus": db_soil.phosphorus,
            "potassium": db_soil.potassium,
            "moisture": db_soil.moisture,
            "organic_carbon": db_soil.organic_carbon,
            "electrical_conductivity": db_soil.electrical_conductivity,
            "verification_status": db_soil.verification_status,
            "data_type": "MEASURED",
            "source": "Uploaded Soil Report",
            "report_date": db_soil.report_date
        }
    }

