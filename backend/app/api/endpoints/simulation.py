from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import Farm
from app.schemas.schemas import SimulationRequest, SimulationResponse
from app.ml.predictor import predictor_service

router = APIRouter()

@router.post("", response_model=SimulationResponse)
def run_simulation(req: SimulationRequest, db: Session = Depends(get_db)):
    farm = db.query(Farm).filter(Farm.id == req.farm_id).first()
    soil_type = farm.soil_type if farm else "Loamy"
    irrigation_type = farm.irrigation_type if farm else "Drip"
    area = farm.farm_area if farm else 5.0

    # Current predictions
    curr_risk_res = predictor_service.predict_farm_risk(
        crop=req.crop, N=80, P=45, K=50, ph=6.5,
        temp=req.base_temperature, humidity=60, rainfall=req.base_rainfall,
        moisture=req.base_soil_moisture, growth_stage=req.growth_stage
    )
    curr_yield_res = predictor_service.predict_yield(
        crop=req.crop, soil_type=soil_type, irrigation_type=irrigation_type,
        farm_area=area, N=80, P=45, K=50, ph=6.5,
        temp=req.base_temperature, rainfall=req.base_rainfall,
        moisture=req.base_soil_moisture, growth_stage=req.growth_stage
    )

    # Simulated predictions
    sim_risk_res = predictor_service.predict_farm_risk(
        crop=req.crop, N=80, P=45, K=50, ph=6.5,
        temp=req.sim_temperature, humidity=60, rainfall=req.sim_rainfall,
        moisture=req.sim_soil_moisture, growth_stage=req.growth_stage
    )
    sim_yield_res = predictor_service.predict_yield(
        crop=req.crop, soil_type=soil_type, irrigation_type=irrigation_type,
        farm_area=area, N=80, P=45, K=50, ph=6.5,
        temp=req.sim_temperature, rainfall=req.sim_rainfall,
        moisture=req.sim_soil_moisture, growth_stage=req.growth_stage
    )

    c_risk = curr_risk_res['risk_score']
    s_risk = sim_risk_res['risk_score']
    r_delta = round(s_risk - c_risk, 1)

    c_yield = curr_yield_res['expected_yield']
    s_yield = sim_yield_res['expected_yield']
    y_delta = round(s_yield - c_yield, 2)

    insights = []
    if r_delta > 5:
        insights.append(f"Simulated environmental stress increases risk score by +{r_delta} points.")
    elif r_delta < -5:
        insights.append(f"Simulated favorable adjustment reduces risk score by {r_delta} points.")
    else:
        insights.append("Risk levels remain stable under current simulated parameters.")

    if y_delta > 0.2:
        insights.append(f"Optimized hydration increases projected crop yield by +{y_delta} tons/acre.")
    elif y_delta < -0.2:
        insights.append(f"Environmental deviation decreases projected crop yield by {y_delta} tons/acre.")

    return {
        'current_risk': c_risk,
        'simulated_risk': s_risk,
        'risk_delta': r_delta,
        'current_yield': c_yield,
        'simulated_yield': s_yield,
        'yield_delta': y_delta,
        'insights': insights
    }
