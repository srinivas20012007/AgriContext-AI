from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FarmAnalysis
from app.schemas.schemas import AssistantQuery, AssistantResponse
from app.services.assistant_service import assistant_service

router = APIRouter()

@router.post("/ask", response_model=AssistantResponse)
def ask_assistant(query: AssistantQuery, db: Session = Depends(get_db)):
    analysis_data = {}
    if query.analysis_id:
        analysis = db.query(FarmAnalysis).filter(FarmAnalysis.id == query.analysis_id).first()
        if analysis:
            analysis_data = {
                'farm_id_code': f"FARM-2026-{analysis.farm_id:03d}",
                'crop': analysis.crop,
                'growth_stage': analysis.growth_stage,
                'risk_score': analysis.risk_score,
                'risk_category': analysis.risk_category,
                'risk_factors': analysis.risk_factors,
                'expected_yield': analysis.expected_yield,
                'yield_min': analysis.yield_min,
                'yield_max': analysis.yield_max,
                'crop_suitability': analysis.crop_suitability_top3
            }
            
    if not analysis_data:
        # Default analysis fallback
        analysis_data = {
            'farm_id_code': "FARM-2026-101",
            'crop': "Tomato",
            'growth_stage': "Vegetative",
            'risk_score': 45.0,
            'risk_category': "MEDIUM",
            'risk_factors': ["Sub-optimal pH balance", "High humidity risk"],
            'expected_yield': 3.2,
            'yield_min': 2.8,
            'yield_max': 3.6,
            'crop_suitability': [{'crop': 'Tomato', 'confidence_pct': 91.0}]
        }
        
    res = assistant_service.answer_question(query.question, analysis_data)
    return res
