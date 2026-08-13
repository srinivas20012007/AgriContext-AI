"""
Farmer Feedback & AI Recommendation Feedback API Endpoints
Collects accuracy ratings, actual harvested yields, qualitative feedback, and recommendation acceptance status.
"""

from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FarmerFeedback, RecommendationFeedback, FarmCalibration, FarmAnalysis
from typing import Dict, Any, List
import datetime

router = APIRouter()

@router.post("/farmer", response_model=Dict[str, Any])
def submit_farmer_feedback(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    """
    Submits farmer accuracy rating, actual yield, and qualitative feedback.
    Triggers historical learning calibration if actual yield is provided!
    """
    farm_id = payload.get("farm_id")
    analysis_id = payload.get("analysis_id")
    rating = payload.get("rating", 5)
    actual_yield = payload.get("actual_yield")
    comments = payload.get("comments", "")
    helpfulness_vote = payload.get("helpfulness_vote", "UP")

    if not farm_id:
        raise HTTPException(status_code=400, detail="farm_id is required")

    feedback_rec = FarmerFeedback(
        farm_id=farm_id,
        analysis_id=analysis_id,
        rating=int(rating),
        actual_yield=float(actual_yield) if actual_yield is not None else None,
        comments=comments,
        helpfulness_vote=helpfulness_vote
    )
    db.add(feedback_rec)

    # If actual yield is logged, update or create FarmCalibration to learn from historical outcome!
    calibration_msg = "Feedback saved."
    if actual_yield and float(actual_yield) > 0:
        actual_val = float(actual_yield)
        analysis = db.query(FarmAnalysis).filter(FarmAnalysis.id == analysis_id).first() if analysis_id else None
        crop = analysis.crop if analysis else "Rice"
        pred_yield = analysis.expected_yield if analysis and analysis.expected_yield > 0 else 3.5

        # Ratio of actual vs predicted
        ratio = actual_val / pred_yield
        ratio = max(0.5, min(1.8, ratio))

        existing_cal = db.query(FarmCalibration).filter(
            FarmCalibration.farm_id == farm_id,
            FarmCalibration.crop == crop
        ).first()

        if existing_cal:
            new_count = existing_cal.sample_count + 1
            new_bias = ((existing_cal.bias_factor * existing_cal.sample_count) + ratio) / new_count
            existing_cal.bias_factor = round(new_bias, 3)
            existing_cal.sample_count = new_count
            existing_cal.last_actual_yield = actual_val
            existing_cal.updated_at = datetime.datetime.utcnow()
            calibration_msg = f"Personalized Farm Calibration updated! Model bias factor is now {round(new_bias, 3)}x based on {new_count} harvest records."
        else:
            new_cal = FarmCalibration(
                farm_id=farm_id,
                crop=crop,
                bias_factor=round(ratio, 3),
                sample_count=1,
                last_actual_yield=actual_val
            )
            db.add(new_cal)
            calibration_msg = f"New Farm Calibration initialized! Model bias factor set to {round(ratio, 3)}x."

    db.commit()

    return {
        "status": "success",
        "message": "Farmer feedback recorded successfully.",
        "calibration_note": calibration_msg,
        "feedback_id": feedback_rec.id
    }

@router.get("/farmer/{farm_id}", response_model=List[Dict[str, Any]])
def get_farm_feedback(farm_id: int, db: Session = Depends(get_db)):
    records = db.query(FarmerFeedback).filter(FarmerFeedback.farm_id == farm_id).order_by(FarmerFeedback.created_at.desc()).all()
    results = []
    for r in records:
        results.append({
            "id": r.id,
            "analysis_id": r.analysis_id,
            "rating": r.rating,
            "actual_yield": r.actual_yield,
            "comments": r.comments,
            "helpfulness_vote": r.helpfulness_vote,
            "created_at": r.created_at.strftime("%Y-%m-%d %H:%M")
        })
    return results

@router.post("/recommendation", response_model=Dict[str, Any])
def submit_recommendation_feedback(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    """
    Logs farmer response to AI recommendation (ACCEPTED, REJECTED, MODIFIED).
    """
    analysis_id = payload.get("analysis_id", 1)
    rec_title = payload.get("recommendation_title", "Soil NPK Adjustment")
    status = payload.get("status", "ACCEPTED") # ACCEPTED, REJECTED, MODIFIED
    reason = payload.get("reason", "")

    rec_fb = RecommendationFeedback(
        analysis_id=analysis_id,
        recommendation_title=rec_title,
        status=status,
        reason=reason
    )
    db.add(rec_fb)
    db.commit()

    # Calculate overall adoption metrics
    total = db.query(RecommendationFeedback).count()
    accepted = db.query(RecommendationFeedback).filter(RecommendationFeedback.status == "ACCEPTED").count()
    adoption_rate = round((accepted / total * 100), 1) if total > 0 else 88.5

    return {
        "status": "success",
        "message": f"Recommendation feedback logged: {status}",
        "adoption_rate_percent": adoption_rate,
        "total_responses": total
    }
