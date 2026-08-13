from fastapi import APIRouter
from app.schemas.schemas import EconomicsCalculateRequest, EconomicsSnapshot
from app.services.economics_service import economics_service

router = APIRouter()

@router.post("/calculate", response_model=EconomicsSnapshot)
def calculate_economics(req: EconomicsCalculateRequest):
    res = economics_service.calculate_economics(
        crop=req.crop,
        farm_area=req.farm_area,
        expected_yield=req.expected_yield,
        custom_seed=req.seed_cost_per_acre,
        custom_fertilizer=req.fertilizer_cost_per_acre,
        custom_irrigation=req.irrigation_cost_per_acre,
        custom_labor=req.labor_cost_per_acre
    )
    return res
