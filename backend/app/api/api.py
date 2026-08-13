from fastapi import APIRouter
from app.api.endpoints import (
    farms, soil, weather, analysis, simulation, history, assistant,
    metrics, reports, ndvi, economics, rotation, market, feedback, observations, audit, field_satellite, districts, locations, crops
)

api_router = APIRouter()

api_router.include_router(farms.router, prefix="/farms", tags=["farms"])
api_router.include_router(soil.router, prefix="/soil", tags=["soil"])
api_router.include_router(weather.router, prefix="/weather", tags=["weather"])
api_router.include_router(analysis.router, prefix="/analysis", tags=["analysis"])
api_router.include_router(simulation.router, prefix="/simulation", tags=["simulation"])
api_router.include_router(history.router, prefix="/history", tags=["history"])
api_router.include_router(assistant.router, prefix="/assistant", tags=["assistant"])
api_router.include_router(metrics.router, prefix="/metrics", tags=["metrics"])
api_router.include_router(reports.router, prefix="/reports", tags=["reports"])
api_router.include_router(ndvi.router, prefix="/ndvi", tags=["ndvi"])
api_router.include_router(economics.router, prefix="/economics", tags=["economics"])
api_router.include_router(rotation.router, prefix="/rotation", tags=["rotation"])
api_router.include_router(market.router, prefix="/market", tags=["market"])
api_router.include_router(feedback.router, prefix="/feedback", tags=["feedback"])
api_router.include_router(observations.router, prefix="/observations", tags=["observations"])
api_router.include_router(audit.router, prefix="/audit", tags=["audit"])
api_router.include_router(field_satellite.router, prefix="/satellite/field", tags=["field-satellite"])
api_router.include_router(field_satellite.router, prefix="/field", tags=["field-satellite-alias"])
api_router.include_router(districts.router, prefix="/districts", tags=["districts"])
api_router.include_router(locations.router, prefix="", tags=["locations"])
api_router.include_router(crops.router, prefix="", tags=["crops"])





