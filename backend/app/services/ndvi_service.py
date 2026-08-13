import math
import random
from typing import Dict, Any, List

class NDVIService:
    def calculate_ndvi(self, farm_id: int, crop: str, soil_moisture: float = 35.0, temperature: float = 25.0) -> Dict[str, Any]:
        """
        Generates simulated Sentinel-2 / Landsat-8 style NDVI (Normalized Difference Vegetation Index),
        EVI (Enhanced Vegetation Index), NDWI (Normalized Difference Water Index),
        5x5 geospatial canopy health grid, and 6-month historical trend line.
        """
        # Base seed for deterministic yet distinct farm values
        seed_val = (farm_id * 37 + len(crop) * 13) % 100
        
        # Calculate mean NDVI based on soil moisture and temperature context
        base_ndvi = 0.65 + (soil_moisture - 30) * 0.005 + (seed_val % 15) * 0.01 - (abs(temperature - 25) * 0.008)
        mean_ndvi = max(0.20, min(0.92, round(base_ndvi, 3)))
        
        # EVI calculation (Enhanced Vegetation Index)
        evi = max(0.15, min(0.85, round(mean_ndvi * 0.82 + 0.04, 3)))
        
        # NDWI calculation (Normalized Difference Water Index)
        ndwi = max(-0.2, min(0.6, round((soil_moisture - 20) / 50.0 - 0.1, 3)))
        
        # Health Category classification
        if mean_ndvi >= 0.70:
            health_category = "Dense & Healthy Canopy"
            recommendation = "Canopy vigor is optimal. Maintain current irrigation and nitrogen management."
        elif mean_ndvi >= 0.50:
            health_category = "Moderate Vegetation Vigor"
            recommendation = "Canopy density is steady. Monitor for localized nutrient deficiencies or early stress."
        elif mean_ndvi >= 0.35:
            health_category = "Sparse Canopy / Early Growth"
            recommendation = "Low leaf area index detected. Consider micro-dosing nitrogen fertilizer and weed management."
        else:
            health_category = "Severe Vegetation Stress"
            recommendation = "Significant canopy moisture/pest stress. Immediate soil test and pathogen inspection advised."
            
        # 5x5 Spatial Canopy Health Grid (values around mean_ndvi)
        grid = []
        for r in range(5):
            row = []
            for c in range(5):
                # Distort edges slightly
                spatial_factor = math.sin((r + 1) * 0.8) * math.cos((c + 1) * 0.8) * 0.05
                val = round(max(0.15, min(0.95, mean_ndvi + spatial_factor + (random.Random(r*5+c+seed_val).uniform(-0.04, 0.04)))), 3)
                row.append(val)
            grid.append(row)
            
        # 6-Month Historical Trend
        months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug"]
        historical_trend = []
        for i, m in enumerate(months):
            # Growth curve pattern
            phase = math.sin((i + 1) / 6.0 * math.pi)
            hist_val = round(max(0.2, min(0.88, 0.25 + phase * (mean_ndvi - 0.2))), 3)
            historical_trend.append({"month": m, "ndvi": hist_val, "benchmark": round(hist_val * 0.9, 3)})
            
        return {
            "mean_ndvi": mean_ndvi,
            "evi": evi,
            "ndwi": ndwi,
            "health_category": health_category,
            "grid_matrix": grid,
            "historical_trend": historical_trend,
            "recommendation": recommendation
        }

ndvi_service = NDVIService()
