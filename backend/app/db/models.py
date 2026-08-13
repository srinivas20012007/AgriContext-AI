import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from app.db.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    farms = relationship("Farm", back_populates="user", cascade="all, delete-orphan")

class Farm(Base):
    __tablename__ = "farms"

    id = Column(Integer, primary_key=True, index=True)
    farm_id_code = Column(String, unique=True, index=True, nullable=False) # e.g. FARM-2026-001
    farmer_name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    state = Column(String, nullable=True, default="Andhra Pradesh")
    district = Column(String, nullable=True, default="Kurnool")
    village = Column(String, nullable=True)
    latitude = Column(Float, nullable=True, default=15.8281)
    longitude = Column(Float, nullable=True, default=78.0373)
    farm_area = Column(Float, nullable=False) # acres
    soil_type = Column(String, nullable=False)
    irrigation_type = Column(String, nullable=False)
    previous_crop = Column(String, nullable=True)
    current_crop = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)

    user = relationship("User", back_populates="farms")
    soil_reports = relationship("SoilReport", back_populates="farm", cascade="all, delete-orphan")
    analyses = relationship("FarmAnalysis", back_populates="farm", cascade="all, delete-orphan")

class SoilReport(Base):
    __tablename__ = "soil_reports"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    ph = Column(Float, nullable=True)
    nitrogen = Column(Float, nullable=True)
    phosphorus = Column(Float, nullable=True)
    potassium = Column(Float, nullable=True)
    moisture = Column(Float, nullable=True)
    organic_carbon = Column(Float, nullable=True, default=0.65)
    electrical_conductivity = Column(Float, nullable=True, default=1.2) # dS/m
    extracted_via_ocr = Column(Integer, default=0) # 0 = manual, 1 = OCR
    verification_status = Column(String, default="VERIFIED") # PENDING, VERIFIED
    report_filename = Column(String, nullable=True)
    report_date = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    farm = relationship("Farm", back_populates="soil_reports")

class WeatherRecord(Base):
    __tablename__ = "weather_records"

    id = Column(Integer, primary_key=True, index=True)
    field_boundary_id = Column(Integer, ForeignKey("field_boundaries.id"), nullable=True)
    location = Column(String, nullable=False)
    latitude = Column(Float, nullable=True, default=15.8281)
    longitude = Column(Float, nullable=True, default=78.0373)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    rainfall = Column(Float, nullable=False)
    wind_speed = Column(Float, nullable=False)
    wind_direction = Column(Float, nullable=True, default=180.0)
    cloud_cover = Column(Float, nullable=True, default=15.0)
    rain_probability = Column(Float, nullable=True, default=10.0)
    condition = Column(String, nullable=False)
    data_type = Column(String, default="CURRENT") # CURRENT, HOURLY, FORECAST, HISTORICAL
    source_api = Column(String, default="Open-Meteo Telemetry API v1")
    status = Column(String, default="LIVE") # LIVE, STALE, UNAVAILABLE
    hourly_data = Column(JSON, nullable=True) # 24-hour forecast JSON
    forecast_data = Column(JSON, nullable=True) # 7-day forecast JSON
    historical_data = Column(JSON, nullable=True) # Day-by-day past records JSON
    retrieved_at = Column(DateTime, default=datetime.datetime.utcnow)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class FarmAnalysis(Base):
    __tablename__ = "farm_analyses"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    crop = Column(String, nullable=False)
    growth_stage = Column(String, nullable=False)
    planting_date = Column(String, nullable=True)
    
    # Combined inputs snapshot
    soil_snapshot = Column(JSON, nullable=False)
    weather_snapshot = Column(JSON, nullable=False)
    data_provenance = Column(JSON, nullable=True) # Tagged metadata for every value
    
    # Model 1 Output
    crop_suitability_top3 = Column(JSON, nullable=False) # list of {crop, probability, score}
    
    # Model 2 Output
    risk_score = Column(Float, nullable=False)
    risk_category = Column(String, nullable=False) # LOW, MEDIUM, HIGH
    risk_factors = Column(JSON, nullable=False)
    
    # Model 3 Output
    expected_yield = Column(Float, nullable=False) # tons/acre
    yield_min = Column(Float, nullable=False)
    yield_max = Column(Float, nullable=False)
    yield_confidence = Column(String, nullable=False)
    
    # SHAP explanations
    shap_explanations = Column(JSON, nullable=False)
    
    # Advanced Intelligence Snapshots
    ndvi_snapshot = Column(JSON, nullable=True)
    economics_snapshot = Column(JSON, nullable=True)
    rotation_snapshot = Column(JSON, nullable=True)
    
    # Advisory notes
    advisory = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    farm = relationship("Farm", back_populates="analyses")


class ModelPrediction(Base):
    __tablename__ = "model_predictions"

    id = Column(Integer, primary_key=True, index=True)
    model_name = Column(String, nullable=False)
    input_data = Column(JSON, nullable=False)
    output_data = Column(JSON, nullable=False)
    execution_time_ms = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AnalysisHistory(Base):
    __tablename__ = "analysis_history"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    analysis_id = Column(Integer, ForeignKey("farm_analyses.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    analysis_id = Column(Integer, ForeignKey("farm_analyses.id"), nullable=False)
    file_path = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class FarmerFeedback(Base):
    __tablename__ = "farmer_feedback"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    analysis_id = Column(Integer, ForeignKey("farm_analyses.id"), nullable=True)
    rating = Column(Integer, nullable=False) # 1 to 5
    actual_yield = Column(Float, nullable=True) # Actual observed yield in tons/acre
    comments = Column(Text, nullable=True)
    helpfulness_vote = Column(String, default="UP") # UP or DOWN
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class FieldObservation(Base):
    __tablename__ = "field_observations"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    category = Column(String, nullable=False) # Pest, Disease, Irrigation, Growth, Harvest
    notes = Column(Text, nullable=False)
    severity = Column(String, default="LOW") # LOW, MEDIUM, HIGH, CRITICAL
    photo_url = Column(String, nullable=True)
    yield_outcome = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AIAuditLog(Base):
    __tablename__ = "ai_audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(Integer, nullable=True)
    model_version = Column(String, nullable=False, default="v2.4-XGBoost")
    user_role = Column(String, nullable=False, default="Farmer") # Farmer, Admin, Researcher
    action = Column(String, nullable=False, default="INFERENCE")
    input_snapshot = Column(JSON, nullable=False)
    output_snapshot = Column(JSON, nullable=False)
    execution_time_ms = Column(Float, nullable=False)
    anomaly_flags = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class RecommendationFeedback(Base):
    __tablename__ = "recommendation_feedback"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(Integer, ForeignKey("farm_analyses.id"), nullable=False)
    recommendation_title = Column(String, nullable=False)
    status = Column(String, nullable=False) # ACCEPTED, REJECTED, MODIFIED
    reason = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class FarmCalibration(Base):
    __tablename__ = "farm_calibrations"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False, unique=True)
    crop = Column(String, nullable=False)
    bias_factor = Column(Float, nullable=False, default=1.0) # Multiply yield by this factor
    sample_count = Column(Integer, nullable=False, default=1)
    last_actual_yield = Column(Float, nullable=True)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow)

class MarketPrice(Base):
    __tablename__ = "market_prices"

    id = Column(Integer, primary_key=True, index=True)
    commodity = Column(String, nullable=False)
    mandi_name = Column(String, nullable=False)
    state = Column(String, nullable=False)
    min_price = Column(Float, nullable=False) # INR/Quintal
    max_price = Column(Float, nullable=False)
    modal_price = Column(Float, nullable=False)
    trend = Column(String, default="STABLE") # RISING, FALLING, STABLE
    distance_km = Column(Float, default=12.5)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow)

class FieldBoundary(Base):
    __tablename__ = "field_boundaries"

    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=True)
    field_name = Column(String, nullable=False, default="Custom Drawn Field")
    geojson_boundary = Column(JSON, nullable=False)
    area_acres = Column(Float, nullable=False)
    area_hectares = Column(Float, nullable=False)
    perimeter_meters = Column(Float, nullable=False)
    centroid_lat = Column(Float, nullable=False)
    centroid_lon = Column(Float, nullable=False)
    bounding_box = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class SatelliteFieldAnalysis(Base):
    __tablename__ = "satellite_field_analyses"

    id = Column(Integer, primary_key=True, index=True)
    field_boundary_id = Column(Integer, ForeignKey("field_boundaries.id"), nullable=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=True)
    acquisition_date = Column(String, nullable=False)
    satellite_source = Column(String, default="Sentinel-2 L2A Copernicus")
    cloud_cover_pct = Column(Float, default=2.1)
    mean_ndvi = Column(Float, nullable=False)
    min_ndvi = Column(Float, nullable=False)
    max_ndvi = Column(Float, nullable=False)
    std_ndvi = Column(Float, nullable=False)
    field_condition = Column(String, nullable=False) # Healthy, Moderate, Low
    zones_json = Column(JSON, nullable=False) # 5x5 zonal raster breakdown
    historical_comparison = Column(JSON, nullable=True)
    weather_correlation = Column(JSON, nullable=True)
    ai_insight = Column(Text, nullable=False)
    data_type = Column(String, default="RETRIEVED/DERIVED")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class FieldReport(Base):
    __tablename__ = "field_reports"

    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(String, unique=True, index=True, nullable=False) # e.g. REP-2026-FARM1-0813
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    field_boundary_id = Column(Integer, ForeignKey("field_boundaries.id"), nullable=True)
    field_name = Column(String, nullable=False, default="Selected Farm Area")
    geojson_boundary = Column(JSON, nullable=False)
    area_acres = Column(Float, nullable=False)
    area_hectares = Column(Float, nullable=False)
    perimeter_meters = Column(Float, nullable=False)
    centroid_lat = Column(Float, nullable=False)
    centroid_lon = Column(Float, nullable=False)
    location_name = Column(String, nullable=False)
    language = Column(String, default="en") # en or ta
    file_path = Column(String, nullable=False)
    data_snapshot = Column(JSON, nullable=False)
    model_version = Column(String, default="v2.4-XGBoost")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class ReportSnapshot(Base):
    __tablename__ = "report_snapshots"

    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(String, unique=True, index=True, nullable=False)
    field_id = Column(Integer, nullable=True)
    farmer_name = Column(String, nullable=False)
    farm_name = Column(String, nullable=False)
    field_name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    centroid_lat = Column(Float, nullable=False)
    centroid_lon = Column(Float, nullable=False)
    area_acres = Column(Float, nullable=False)
    polygon_geojson = Column(JSON, nullable=False)
    weather_snapshot = Column(JSON, nullable=False)
    satellite_snapshot = Column(JSON, nullable=False)
    ndvi_snapshot = Column(JSON, nullable=False)
    soil_snapshot = Column(JSON, nullable=False)
    ai_snapshot = Column(JSON, nullable=False)
    model_version = Column(String, default="v2.4-XGBoost")
    generated_at = Column(DateTime, default=datetime.datetime.utcnow)




