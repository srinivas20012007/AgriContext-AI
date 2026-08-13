"""
Personalized Farm Calibration & Outcome Learning Engine
Calculates farm-specific historical yield bias correction factors based on past harvest records.
"""

from typing import Dict, Any, Optional
from sqlalchemy.orm import Session
from app.db.models import FarmCalibration, FarmerFeedback, FieldObservation, FarmAnalysis

class PersonalizedFarmLearner:
    @staticmethod
    def get_farm_calibration(db: Session, farm_id: int, crop: str) -> Dict[str, Any]:
        """
        Retrieves or calculates the historical bias adjustment factor for a specific farm and crop.
        Returns multiplier factor (e.g. 1.05 = farm historically produces +5% over standard model baseline).
        """
        calibration = db.query(FarmCalibration).filter(
            FarmCalibration.farm_id == farm_id,
            FarmCalibration.crop == crop
        ).first()

        if calibration:
            return {
                "bias_factor": round(calibration.bias_factor, 3),
                "sample_count": calibration.sample_count,
                "last_actual_yield": calibration.last_actual_yield,
                "is_calibrated": True,
                "note": f"Adjusted by {round((calibration.bias_factor - 1.0) * 100, 1)}% based on {calibration.sample_count} historical outcome log(s)."
            }

        # Check if there are past feedback or observation harvest records for this farm
        feedbacks = db.query(FarmerFeedback).filter(
            FarmerFeedback.farm_id == farm_id,
            FarmerFeedback.actual_yield.isnot(None)
        ).all()

        if not feedbacks:
            return {
                "bias_factor": 1.0,
                "sample_count": 0,
                "last_actual_yield": None,
                "is_calibrated": False,
                "note": "Standard baseline model (No past harvest logs for this plot yet)."
            }

        # Calculate average ratio of actual vs predicted
        total_ratio = 0.0
        count = 0
        last_actual = None

        for fb in feedbacks:
            if fb.actual_yield and fb.actual_yield > 0:
                # Find matching analysis expected yield
                analysis = db.query(FarmAnalysis).filter(FarmAnalysis.id == fb.analysis_id).first() if fb.analysis_id else None
                pred_yield = analysis.expected_yield if analysis and analysis.expected_yield > 0 else 3.5
                ratio = fb.actual_yield / pred_yield
                # Clamp ratio to reasonable boundaries (0.5 to 1.8)
                ratio = max(0.5, min(1.8, ratio))
                total_ratio += ratio
                count += 1
                last_actual = fb.actual_yield

        bias_factor = total_ratio / count if count > 0 else 1.0

        # Save or update calibration record
        new_cal = FarmCalibration(
            farm_id=farm_id,
            crop=crop,
            bias_factor=round(bias_factor, 3),
            sample_count=count,
            last_actual_yield=last_actual
        )
        db.add(new_cal)
        try:
            db.commit()
        except Exception:
            db.rollback()

        return {
            "bias_factor": round(bias_factor, 3),
            "sample_count": count,
            "last_actual_yield": last_actual,
            "is_calibrated": count > 0,
            "note": f"Adjusted by {round((bias_factor - 1.0) * 100, 1)}% from {count} logged harvest outcomes." if count > 0 else "Baseline."
        }
