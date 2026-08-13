import os
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FarmAnalysis, Farm
from app.services.pdf_generator import pdf_generator_service

router = APIRouter()

@router.post("/generate/{analysis_id}")
def generate_pdf_report(analysis_id: int, db: Session = Depends(get_db)):
    analysis = db.query(FarmAnalysis).filter(FarmAnalysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis record not found")
        
    farm = db.query(Farm).filter(Farm.id == analysis.farm_id).first()
    
    os.makedirs("reports", exist_ok=True)
    filename = f"Farm_Intelligence_Report_FARM-{analysis.farm_id:03d}_{analysis_id}.pdf"
    file_path = os.path.join("reports", filename)
    
    analysis_data = {
        'farm_id_code': farm.farm_id_code if farm else f"FARM-2026-{analysis.farm_id:03d}",
        'farmer_name': farm.farmer_name if farm else "Rajesh Kumar",
        'location': farm.location if farm else "Punjab, India",
        'crop': analysis.crop,
        'growth_stage': analysis.growth_stage,
        'risk_score': analysis.risk_score,
        'risk_category': analysis.risk_category,
        'expected_yield': analysis.expected_yield,
        'yield_min': analysis.yield_min,
        'yield_max': analysis.yield_max,
        'crop_suitability': analysis.crop_suitability_top3,
        'shap_explanations': analysis.shap_explanations,
        'soil_snapshot': analysis.soil_snapshot,
        'weather_snapshot': analysis.weather_snapshot,
        'advisory': analysis.advisory
    }
    
    pdf_generator_service.generate_report(analysis_data, file_path)
    
    return {
        "status": "success",
        "message": "PDF Farm Intelligence Report generated successfully.",
        "filename": filename,
        "download_url": f"/api/reports/download/{filename}"
    }

@router.get("/download/{filename}")
def download_pdf_report(filename: str):
    file_path = os.path.join("reports", filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="Report file not found")
    return FileResponse(file_path, media_type="application/pdf", filename=filename)
