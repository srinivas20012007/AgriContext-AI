"""
Geodesic & Spatial Geometry Calculations for Agricultural Field Polygons
Calculates Acreage, Hectares, Perimeter, Centroid, Bounding Box, and GeoJSON metadata.
"""

import math
from typing import List, Tuple, Dict, Any

def compute_polygon_metrics(coordinates: List[List[float]]) -> Dict[str, Any]:
    """
    Computes area (acres/hectares), perimeter (meters/km), centroid, and bounding box
    from a list of [longitude, latitude] coordinates (GeoJSON standard).
    """
    if not coordinates or len(coordinates) < 3:
        return {
            "area_acres": 0.0,
            "area_hectares": 0.0,
            "perimeter_meters": 0.0,
            "perimeter_km": 0.0,
            "centroid_lat": 0.0,
            "centroid_lon": 0.0,
            "bounding_box": [0.0, 0.0, 0.0, 0.0]
        }

    # Remove duplicate closing point if present for shoelace calculation
    pts = coordinates[:-1] if (coordinates[0] == coordinates[-1] and len(coordinates) > 3) else coordinates

    # 1. Bounding Box & Centroid
    lons = [p[0] for p in pts]
    lats = [p[1] for p in pts]
    
    min_lon, max_lon = min(lons), max(lons)
    min_lat, max_lat = min(lats), max(lats)
    
    centroid_lon = sum(lons) / len(lons)
    centroid_lat = sum(lats) / len(lats)

    # 2. Geodesic Area Calculation via Spherical Polygon Shoelace Formula
    # Earth Radius R = 6,371,000 meters
    R = 6371000.0
    area_sq_meters = 0.0
    
    n = len(pts)
    for i in range(n):
        p1 = pts[i]
        p2 = pts[(i + 1) % n]
        
        lon1, lat1 = math.radians(p1[0]), math.radians(p1[1])
        lon2, lat2 = math.radians(p2[0]), math.radians(p2[1])
        
        area_sq_meters += (lon2 - lon1) * (2 + math.sin(lat1) + math.sin(lat2))

    area_sq_meters = abs(area_sq_meters * (R * R) / 2.0)
    
    area_acres = area_sq_meters / 4046.8564224
    area_hectares = area_sq_meters / 10000.0

    # 3. Perimeter Calculation via Haversine Formula
    def haversine_meters(coord1, coord2):
        lon1, lat1 = math.radians(coord1[0]), math.radians(coord1[1])
        lon2, lat2 = math.radians(coord2[0]), math.radians(coord2[1])
        dlon = lon2 - lon1
        dlat = lat2 - lat1
        a = math.sin(dlat / 2.0)**2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2.0)**2
        c = 2 * math.asin(math.sqrt(a))
        return R * c

    perimeter_meters = 0.0
    for i in range(n):
        perimeter_meters += haversine_meters(pts[i], pts[(i + 1) % n])

    perimeter_km = perimeter_meters / 1000.0

    return {
        "area_acres": round(area_acres, 2),
        "area_hectares": round(area_hectares, 2),
        "area_sq_meters": round(area_sq_meters, 1),
        "perimeter_meters": round(perimeter_meters, 1),
        "perimeter_km": round(perimeter_km, 2),
        "centroid_lat": round(centroid_lat, 6),
        "centroid_lon": round(centroid_lon, 6),
        "bounding_box": [round(min_lon, 6), round(min_lat, 6), round(max_lon, 6), round(max_lat, 6)]
    }
