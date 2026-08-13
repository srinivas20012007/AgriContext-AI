import os
import uuid
import datetime
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FieldBoundary, SatelliteFieldAnalysis, Farm, SoilReport, FieldReport, ReportSnapshot

from app.core.geometry_utils import compute_polygon_metrics
from app.services.satellite_service import satellite_service
from app.services.weather_service import weather_service
from app.services.field_report_generator import FieldReportGenerator
from app.ml.predictor import ml_predictor

router = APIRouter()

@router.post("/boundary")
def save_field_boundary(payload: dict, db: Session = Depends(get_db)):
    farm_id = payload.get("farm_id", 1)
    field_name = payload.get("field_name", "Custom Field Plot")
    geojson = payload.get("geojson_boundary")

    if not geojson:
        raise HTTPException(status_code=400, detail="Missing GeoJSON polygon boundary.")

    coords = []
    if geojson.get("geometry"):
        coords = geojson["geometry"].get("coordinates", [[]])[0]
    elif geojson.get("coordinates"):
        coords = geojson.get("coordinates")[0]

    geo_metrics = compute_polygon_metrics(coords)

    db_boundary = FieldBoundary(
        farm_id=farm_id,
        field_name=field_name,
        geojson_boundary=geojson,
        area_acres=geo_metrics["area_acres"],
        area_hectares=geo_metrics["area_hectares"],
        perimeter_meters=geo_metrics["perimeter_meters"],
        centroid_lat=geo_metrics["centroid_lat"],
        centroid_lon=geo_metrics["centroid_lon"],
        bounding_box=geo_metrics["bounding_box"]
    )
    db.add(db_boundary)
    db.commit()
    db.refresh(db_boundary)

    return {
        "status": "success",
        "message": "Field boundary polygon saved successfully.",
        "field_boundary": {
            "id": db_boundary.id,
            "farm_id": db_boundary.farm_id,
            "field_name": db_boundary.field_name,
            "area_acres": db_boundary.area_acres,
            "area_hectares": db_boundary.area_hectares,
            "perimeter_meters": db_boundary.perimeter_meters,
            "centroid_lat": db_boundary.centroid_lat,
            "centroid_lon": db_boundary.centroid_lon,
            "bounding_box": db_boundary.bounding_box
        }
    }

@router.post("/analyze")
def analyze_field_polygon(payload: dict, db: Session = Depends(get_db)):
    farm_id = payload.get("farm_id", 1)
    geojson = payload.get("geometry") or payload.get("geojson_boundary")
    acquisition_date = payload.get("acquisition_date")

    if not geojson:
        raise HTTPException(status_code=400, detail="Missing GeoJSON geometry polygon for analysis.")

    # Wrap in GeoJSON Feature if raw Geometry passed
    if "type" in geojson and geojson["type"] == "Polygon" and "geometry" not in geojson:
        geojson = {
            "type": "Feature",
            "geometry": geojson
        }

    analysis_res = satellite_service.analyze_polygon_field(geojson, acquisition_date)

    # Persist analysis record
    db_analysis = SatelliteFieldAnalysis(
        farm_id=farm_id,
        acquisition_date=analysis_res["acquisition_date"],
        satellite_source=analysis_res["source"],
        cloud_cover_pct=analysis_res["cloud_cover_percent"],
        mean_ndvi=analysis_res["ndvi_stats"]["mean"],
        min_ndvi=analysis_res["ndvi_stats"]["min"],
        max_ndvi=analysis_res["ndvi_stats"]["max"],
        std_ndvi=analysis_res["ndvi_stats"]["std_dev"],
        field_condition=analysis_res["ndvi_stats"]["condition"],
        zones_json=analysis_res["grid_matrix"],
        historical_comparison=analysis_res["historical_trend"],
        weather_correlation=analysis_res["centroid_weather"],
        ai_insight=analysis_res["ai_insight"],
        data_type=analysis_res["data_type"]
    )
    db.add(db_analysis)
    db.commit()
    db.refresh(db_analysis)

    analysis_res["id"] = db_analysis.id
    return analysis_res


@router.get("/history/{farm_id}")
def get_field_history(farm_id: int, db: Session = Depends(get_db)):
    records = db.query(SatelliteFieldAnalysis).filter(SatelliteFieldAnalysis.farm_id == farm_id).order_by(SatelliteFieldAnalysis.created_at.desc()).all()
    return {
        "farm_id": farm_id,
        "count": len(records),
        "history": [
            {
                "id": r.id,
                "acquisition_date": r.acquisition_date,
                "mean_ndvi": r.mean_ndvi,
                "field_condition": r.field_condition,
                "satellite_source": r.satellite_source,
                "created_at": r.created_at.strftime("%Y-%m-%d %H:%M")
            }
            for r in records
        ]
    }

@router.post("/report")
def generate_field_report(payload: dict, db: Session = Depends(get_db)):
    farm_id = payload.get("farm_id", 1)
    geojson = payload.get("geometry") or payload.get("geojson_boundary")
    language = payload.get("language", "en")

    if not geojson:
        raise HTTPException(status_code=400, detail="Missing GeoJSON polygon boundary for field report.")

    # Extract polygon coordinates
    coords = []
    if geojson.get("geometry"):
        coords = geojson["geometry"].get("coordinates", [[]])[0]
    elif geojson.get("coordinates"):
        coords = geojson.get("coordinates")[0]

    if not coords or len(coords) < 3:
        raise HTTPException(status_code=400, detail="Invalid farm polygon boundary: At least 3 coordinate points required.")

    geo_metrics = compute_polygon_metrics(coords)
    c_lat = geo_metrics["centroid_lat"]
    c_lon = geo_metrics["centroid_lon"]

    # Retrieve Farm profile
    farm = db.query(Farm).filter(Farm.id == farm_id).first()
    if not farm:
        farm_dict = {
            "farm_id_code": f"FARM-2026-F{farm_id}",
            "farmer_name": "Rajesh Kumar",
            "location": "Thanjavur, Tamil Nadu, India",
            "district": "Thanjavur",
            "state": "Tamil Nadu",
            "latitude": c_lat,
            "longitude": c_lon,
            "farm_area": geo_metrics["area_acres"],
            "current_crop": "Sugarcane",
            "growth_stage": "Vegetative",
            "soil_type": "Loamy",
            "irrigation_type": "Drip"
        }
    else:
        farm_dict = {
            "farm_id_code": farm.farm_id_code,
            "farmer_name": farm.farmer_name,
            "location": farm.location,
            "district": farm.district or "Thanjavur",
            "state": farm.state or "Tamil Nadu",
            "latitude": c_lat,
            "longitude": c_lon,
            "farm_area": geo_metrics["area_acres"],
            "current_crop": farm.current_crop,
            "growth_stage": "Vegetative",
            "soil_type": farm.soil_type,
            "irrigation_type": farm.irrigation_type
        }

    # Fetch Centroid Open-Meteo Weather Telemetry
    weather = weather_service.get_weather(location=farm_dict["location"], lat=c_lat, lon=c_lon)

    # Fetch Soil Data
    soil_rec = db.query(SoilReport).filter(SoilReport.farm_id == farm_id).order_by(SoilReport.id.desc()).first()
    if soil_rec:
        soil_dict = {
            "ph": soil_rec.ph or 6.5,
            "nitrogen": soil_rec.nitrogen or 85.0,
            "phosphorus": soil_rec.phosphorus or 45.0,
            "potassium": soil_rec.potassium or 50.0,
            "moisture": soil_rec.moisture or 35.0,
            "organic_carbon": soil_rec.organic_carbon or 0.65,
            "electrical_conductivity": soil_rec.electrical_conductivity or 1.2,
            "report_date": soil_rec.report_date or "2026-08-10"
        }
    else:
        soil_dict = {
            "ph": 6.5, "nitrogen": 85.0, "phosphorus": 45.0, "potassium": 50.0,
            "moisture": 35.0, "organic_carbon": 0.65, "electrical_conductivity": 1.2,
            "report_date": "2026-08-10"
        }

    # Run Sentinel-2 Multispectral Polygon Analysis
    feature_geojson = geojson if "type" in geojson and geojson["type"] == "Feature" else {"type": "Feature", "geometry": geojson}
    sat_res = satellite_service.analyze_polygon_field(feature_geojson)

    # Run XGBoost AI Model Predictions
    input_data = {
        "crop": farm_dict["current_crop"],
        "ph": soil_dict["ph"],
        "nitrogen": soil_dict["nitrogen"],
        "phosphorus": soil_dict["phosphorus"],
        "potassium": soil_dict["potassium"],
        "temperature": weather.get("temperature", 26.5),
        "rainfall": weather.get("rainfall", 12.5),
        "humidity": weather.get("humidity", 62.0),
        "growth_stage": "Vegetative"
    }
    ai_preds = ml_predictor.predict_all(input_data)

    # Compile Full Report Data Payload
    report_data = {
        "farm": farm_dict,
        "field_metrics": {
            "area_acres": geo_metrics["area_acres"],
            "area_hectares": geo_metrics["area_hectares"],
            "perimeter_meters": geo_metrics["perimeter_meters"],
            "centroid": [c_lat, c_lon],
            "bounding_box": geo_metrics["bounding_box"],
            "coordinates": coords
        },
        "weather": weather,
        "soil": soil_dict,
        "satellite": sat_res,
        "ai_predictions": ai_preds,
        "shap_explanations": ai_preds.get("shap_explanations", {}),
        "data_provenance": {
            "weather": {"source": "Open-Meteo API v1", "timestamp": weather.get("timestamp"), "type": "RETRIEVED"},
            "soil": {"source": "Uploaded Soil Report", "timestamp": soil_dict.get("report_date"), "type": "MEASURED"},
            "satellite": {"source": sat_res.get("source"), "timestamp": sat_res.get("acquisition_date"), "type": "DERIVED"},
            "ai_models": {"source": "AgriContext XGBoost Suite", "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"), "type": "PREDICTED"}
        }
    }

    # Generate PDF File
    reports_dir = os.path.join(os.getcwd(), "reports")
    os.makedirs(reports_dir, exist_ok=True)
    
    unique_id = uuid.uuid4().hex[:8].upper()
    report_code = f"REP-2026-FARM{farm_id}-{unique_id}"
    pdf_filename = f"{report_code}.pdf"
    pdf_file_path = os.path.join(reports_dir, pdf_filename)

    FieldReportGenerator.generate_pdf(report_data, pdf_file_path, language=language)

    # Persist in FieldReport DB table
    db_report = FieldReport(
        report_id=report_code,
        farm_id=farm_id,
        field_name=f"{geo_metrics['area_acres']} Acre Field Plot ({farm_dict['location']})",
        geojson_boundary=geojson,
        area_acres=geo_metrics["area_acres"],
        area_hectares=geo_metrics["area_hectares"],
        perimeter_meters=geo_metrics["perimeter_meters"],
        centroid_lat=c_lat,
        centroid_lon=c_lon,
        location_name=farm_dict["location"],
        language=language,
        file_path=pdf_file_path,
        data_snapshot=report_data,
        model_version="v2.4-XGBoost"
    )
    db.add(db_report)

    # Immutable ReportSnapshot
    db_snapshot = ReportSnapshot(
        report_id=report_code,
        field_id=farm_id,
        farmer_name=farm_dict["farmer_name"],
        farm_name=farm_dict.get("farm_id_code", "Farm 01"),
        field_name=f"{geo_metrics['area_acres']} Acre Field Plot",
        location=farm_dict["location"],
        centroid_lat=c_lat,
        centroid_lon=c_lon,
        area_acres=geo_metrics["area_acres"],
        polygon_geojson=geojson,
        weather_snapshot=weather,
        satellite_snapshot=sat_res,
        ndvi_snapshot={"mean_ndvi": sat_res.get("mean_ndvi"), "zones": sat_res.get("zones_json")},
        soil_snapshot=soil_dict,
        ai_snapshot=ai_preds,
        model_version="v2.4-XGBoost"
    )
    db.add(db_snapshot)

    db.commit()
    db.refresh(db_report)

    return {
        "status": "success",
        "message": "Field Intelligence PDF Report generated successfully.",
        "report_id": db_report.report_id,
        "farm_id": farm_id,
        "area_acres": geo_metrics["area_acres"],
        "location": farm_dict["location"],
        "pdf_url": f"/api/field/report/download/{db_report.report_id}",
        "generated_at": db_report.created_at.strftime("%Y-%m-%d %H:%M UTC")
    }

@router.get("/fields/{field_id}/advisory")
def get_field_advisory(field_id: int, db: Session = Depends(get_db)):
    """
    Field Intelligence Endpoint for 'WHAT SHOULD I DO IN THIS FIELD?'
    """
    from app.services.field_advisor_service import field_advisor_service
    from app.db.models import FieldBoundary, SoilReport

    field_obj = db.query(FieldBoundary).filter(FieldBoundary.id == field_id).first()
    if not field_obj:
        raise HTTPException(status_code=404, detail="Field boundary not found")

    weather = weather_service.get_weather(
        location=field_obj.field_name,
        lat=field_obj.centroid_lat,
        lon=field_obj.centroid_lon
    )

    feature_geojson = {"type": "Feature", "geometry": field_obj.geojson_boundary}
    sat_res = satellite_service.analyze_polygon_field(feature_geojson)

    soil_rec = db.query(SoilReport).filter(SoilReport.farm_id == (field_obj.farm_id or 1)).order_by(SoilReport.created_at.desc()).first()
    soil_dict = {
        "ph": soil_rec.ph if soil_rec and soil_rec.ph else 6.5,
        "nitrogen": soil_rec.nitrogen if soil_rec and soil_rec.nitrogen else 60.0,
        "phosphorus": soil_rec.phosphorus if soil_rec and soil_rec.phosphorus else 30.0,
        "potassium": soil_rec.potassium if soil_rec and soil_rec.potassium else 40.0
    }

    advisory = field_advisor_service.generate_field_advisory(
        field_name=field_obj.field_name,
        crop="Paddy / Sugarcane",
        growth_stage="Vegetative",
        area_acres=field_obj.area_acres,
        weather=weather,
        soil=soil_dict,
        ndvi=sat_res
    )

    return advisory


@router.get("/reports/{farm_id}")
def get_farm_field_reports(farm_id: int, db: Session = Depends(get_db)):
    reports = db.query(FieldReport).filter(FieldReport.farm_id == farm_id).order_by(FieldReport.created_at.desc()).all()
    return {
        "farm_id": farm_id,
        "count": len(reports),
        "reports": [
            {
                "id": r.id,
                "report_id": r.report_id,
                "field_name": r.field_name,
                "area_acres": r.area_acres,
                "centroid_lat": r.centroid_lat,
                "centroid_lon": r.centroid_lon,
                "location_name": r.location_name,
                "language": r.language,
                "pdf_url": f"/api/field/report/download/{r.report_id}",
                "generated_at": r.created_at.strftime("%b %d, %Y %H:%M")
            }
            for r in reports
        ]
    }

@router.get("/report/download/{report_id}")
def download_field_report(report_id: str, db: Session = Depends(get_db)):
    report = db.query(FieldReport).filter(FieldReport.report_id == report_id).first()
    if not report or not os.path.exists(report.file_path):
        raise HTTPException(status_code=404, detail="Field report PDF file not found.")

    return FileResponse(
        path=report.file_path,
        media_type="application/pdf",
        filename=f"AgriContext_Field_Report_{report_id}.pdf"
    )
