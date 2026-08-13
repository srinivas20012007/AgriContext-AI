from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

# Farm Schemas
class FarmCreate(BaseModel):
    farmer_name: str = Field(..., example="Rajesh Kumar")
    location: str = Field(..., example="Punjab, India")
    farm_area: float = Field(..., example=5.5)
    soil_type: str = Field(..., example="Loamy")
    irrigation_type: str = Field(..., example="Drip")
    previous_crop: Optional[str] = Field(None, example="Wheat")
    current_crop: str = Field(..., example="Tomato")

class FarmResponse(FarmCreate):
    id: int
    farm_id_code: str
    created_at: Any

    class Config:
        from_attributes = True

# Soil Schemas
class SoilReportInput(BaseModel):
    farm_id: int
    ph: float = Field(..., example=6.5)
    nitrogen: float = Field(..., example=85.0)
    phosphorus: float = Field(..., example=45.0)
    potassium: float = Field(..., example=50.0)
    moisture: float = Field(..., example=35.0)
    organic_carbon: Optional[float] = Field(0.65, example=0.65)

class SoilReportResponse(SoilReportInput):
    id: int
    extracted_via_ocr: int
    report_filename: Optional[str] = None
    created_at: Any

    class Config:
        from_attributes = True

# Weather Schemas
class WeatherForecastDay(BaseModel):
    date: str
    temp_max: float
    temp_min: float
    humidity: float
    rainfall_prob: float
    condition: str

class WeatherData(BaseModel):
    status: Optional[str] = "LIVE"
    source: Optional[str] = "Open-Meteo"
    timestamp: Optional[str] = None
    retrieved_at: Optional[str] = None
    data_type: Optional[str] = "RETRIEVED"
    location: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    temperature: Optional[float] = None
    feels_like: Optional[float] = None
    humidity: Optional[float] = None
    rainfall: Optional[float] = None
    rain_probability: Optional[float] = None
    wind_speed: Optional[float] = None
    wind_direction: Optional[float] = None
    cloud_cover: Optional[float] = None
    condition: Optional[str] = "Partly Cloudy"
    forecast: Optional[List[WeatherForecastDay]] = []
    error_message: Optional[str] = None


# Analysis & Prediction Schemas
class AnalysisRunRequest(BaseModel):
    farm_id: int
    crop: str = Field(..., example="Tomato")
    growth_stage: str = Field(..., example="Vegetative")
    planting_date: Optional[str] = Field(None, example="2026-06-15")
    soil_data: Optional[SoilReportInput] = None
    weather_location: Optional[str] = None

class CropSuitabilityItem(BaseModel):
    crop: str
    probability: float
    confidence_pct: float

class ShapFeature(BaseModel):
    feature: str
    feature_label: str
    value: float
    shap_value: float
    impact: str # "positive" or "negative" or "neutral"
    description: str

# Advanced Intelligence Schemas
class NDVISnapshot(BaseModel):
    mean_ndvi: float
    evi: float
    ndwi: float
    health_category: str
    grid_matrix: List[List[float]]
    historical_trend: List[Dict[str, Any]]
    recommendation: str

class EconomicsSnapshot(BaseModel):
    total_cost: float
    estimated_price_per_ton: float
    gross_revenue: float
    net_profit: float
    roi_percentage: float
    breakeven_yield_tons: float
    cost_breakdown: Dict[str, float]
    currency: str = "INR"

class RotationSeasonPlan(BaseModel):
    season: str
    crop: str
    crop_family: str
    purpose: str
    expected_nitrogen_fixation_kg: float

class RotationSnapshot(BaseModel):
    current_crop: str
    recovery_index: float
    rotation_plan: List[RotationSeasonPlan]
    benefits: List[str]

class EconomicsCalculateRequest(BaseModel):
    crop: str
    farm_area: float
    expected_yield: float
    seed_cost_per_acre: Optional[float] = None
    fertilizer_cost_per_acre: Optional[float] = None
    irrigation_cost_per_acre: Optional[float] = None
    labor_cost_per_acre: Optional[float] = None

class AnalysisRunResponse(BaseModel):
    analysis_id: int
    farm_id: int
    farm_id_code: str
    crop: str
    growth_stage: str
    
    # Model 1
    crop_suitability: List[CropSuitabilityItem]
    
    # Model 2
    risk_score: float
    risk_category: str # LOW, MEDIUM, HIGH
    risk_factors: List[str]
    
    # Model 3
    expected_yield: float
    yield_min: float
    yield_max: float
    yield_confidence: str
    
    # Explainable AI
    shap_explanations: Dict[str, List[ShapFeature]] # "suitability", "risk", "yield"
    
    # Snapshots
    soil_snapshot: Dict[str, Any]
    weather_snapshot: Dict[str, Any]
    ndvi_snapshot: Optional[NDVISnapshot] = None
    economics_snapshot: Optional[EconomicsSnapshot] = None
    rotation_snapshot: Optional[RotationSnapshot] = None
    
    # Advisory & Disclaimer
    advisory: str
    disclaimer: str

# Simulation Schema
class SimulationRequest(BaseModel):
    farm_id: int
    crop: str
    growth_stage: str
    base_rainfall: float
    base_temperature: float
    base_soil_moisture: float
    
    # Simulated parameters
    sim_rainfall: float
    sim_temperature: float
    sim_soil_moisture: float

class SimulationResponse(BaseModel):
    current_risk: float
    simulated_risk: float
    risk_delta: float
    
    current_yield: float
    simulated_yield: float
    yield_delta: float
    
    insights: List[str]

# Assistant Schema
class AssistantQuery(BaseModel):
    farm_id: Optional[int] = None
    analysis_id: Optional[int] = None
    question: str

class AssistantResponse(BaseModel):
    answer: str
    grounding_data: Dict[str, Any]
    disclaimer: str
