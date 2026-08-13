"""
Input Data Validation & Anomaly Checking Module
Performs rule-based verification on soil parameters, weather data, and crop specifications.
"""

from typing import Dict, Any, List

# Normal agronomic bounds
SOIL_BOUNDS = {
    "ph": {"min": 4.0, "max": 9.5, "optimal_min": 6.0, "optimal_max": 7.5, "unit": "pH"},
    "nitrogen": {"min": 10.0, "max": 250.0, "optimal_min": 60.0, "optimal_max": 140.0, "unit": "kg/ha"},
    "phosphorus": {"min": 5.0, "max": 150.0, "optimal_min": 25.0, "optimal_max": 75.0, "unit": "kg/ha"},
    "potassium": {"min": 10.0, "max": 200.0, "optimal_min": 35.0, "optimal_max": 95.0, "unit": "kg/ha"},
    "moisture": {"min": 5.0, "max": 90.0, "optimal_min": 20.0, "optimal_max": 50.0, "unit": "%"},
    "organic_carbon": {"min": 0.1, "max": 3.0, "optimal_min": 0.5, "optimal_max": 1.2, "unit": "%"}
}

WEATHER_BOUNDS = {
    "temperature": {"min": 5.0, "max": 50.0, "unit": "°C"},
    "humidity": {"min": 10.0, "max": 100.0, "unit": "%"},
    "rainfall": {"min": 0.0, "max": 500.0, "unit": "mm"}
}

class InputValidator:
    @staticmethod
    def validate_inputs(soil_data: Dict[str, Any], weather_data: Dict[str, Any]) -> Dict[str, Any]:
        anomalies: List[Dict[str, Any]] = []
        warnings: List[str] = []
        is_valid = True

        # Check Soil parameters
        for param, bounds in SOIL_BOUNDS.items():
            if param in soil_data and soil_data[param] is not None:
                val = float(soil_data[param])
                if val < bounds["min"] or val > bounds["max"]:
                    is_valid = False
                    anomalies.append({
                        "parameter": param,
                        "type": "OUT_OF_RANGE",
                        "value": val,
                        "expected_range": f"{bounds['min']} - {bounds['max']} {bounds['unit']}",
                        "severity": "CRITICAL" if val < 0 or val > bounds["max"] * 1.5 else "HIGH",
                        "message": f"Extremely unusual {param} value ({val} {bounds['unit']}) detected."
                    })
                elif val < bounds["optimal_min"] or val > bounds["optimal_max"]:
                    warnings.append(f"{param.capitalize()} ({val} {bounds['unit']}) is outside optimal range ({bounds['optimal_min']}-{bounds['optimal_max']}).")

        # Check Weather parameters
        for param, bounds in WEATHER_BOUNDS.items():
            if param in weather_data and weather_data[param] is not None:
                val = float(weather_data[param])
                if val < bounds["min"] or val > bounds["max"]:
                    anomalies.append({
                        "parameter": param,
                        "type": "WEATHER_EXTREME",
                        "value": val,
                        "expected_range": f"{bounds['min']} - {bounds['max']} {bounds['unit']}",
                        "severity": "HIGH",
                        "message": f"Extreme weather parameter {param}: {val} {bounds['unit']}."
                    })

        anomaly_score = len(anomalies) * 25
        status = "PASSED" if len(anomalies) == 0 else ("WARNING" if is_valid else "FAILED")

        return {
            "status": status,
            "is_valid": is_valid,
            "anomaly_score": min(anomaly_score, 100),
            "anomaly_count": len(anomalies),
            "anomalies": anomalies,
            "warnings": warnings,
            "recommendation": "All values within valid physical bounds." if status == "PASSED" else "Review input parameters before applying critical decisions."
        }
