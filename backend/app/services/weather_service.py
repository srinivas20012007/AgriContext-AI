import requests
import datetime
from typing import Dict, Any, Tuple

class WeatherService:
    @staticmethod
    def geocode_location(location_name: str) -> Tuple[float, float, str]:
        """
        Converts location name to Latitude, Longitude, and Formatted Name via Open-Meteo Geocoding API.
        """
        try:
            geo_url = f"https://geocoding-api.open-meteo.com/v1/search?name={requests.utils.quote(location_name)}&count=1&language=en&format=json"
            resp = requests.get(geo_url, timeout=3.5)
            if resp.status_code == 200:
                results = resp.json().get('results', [])
                if results:
                    first = results[0]
                    lat = float(first.get('latitude', 11.3400))
                    lon = float(first.get('longitude', 77.7172))
                    name = f"{first.get('name')}, {first.get('admin1', '')}, {first.get('country', '')}".strip(', ')
                    return lat, lon, name
        except Exception as e:
            print(f"Geocoding lookup error for '{location_name}': {e}")
        
        # Known district coordinates lookup from district_data.py
        from app.core.district_data import DISTRICT_DATABASE

        clean_key = location_name.lower().split(',')[0].strip()
        for state, districts in DISTRICT_DATABASE.items():
            for dist_name, dist_info in districts.items():
                if dist_name.lower() == clean_key or clean_key in dist_name.lower():
                    return dist_info["lat"], dist_info["lon"], f"{dist_name}, {state}, India"

        return 11.3400, 77.7172, location_name


    @staticmethod
    def get_weather(location: str = "Erode, Tamil Nadu, India", lat: float = None, lon: float = None) -> Dict[str, Any]:
        """
        Single Source of Truth for Weather Telemetry.
        Fetches real-time, 24-hour hourly, 7-day daily forecast, and 5-day historical weather from Open-Meteo by Latitude and Longitude.
        """
        if lat is None or lon is None:
            lat, lon, formatted_name = WeatherService.geocode_location(location)
        else:
            formatted_name = location or f"Selected Field ({lat:.4f}, {lon:.4f})"

        now_str = datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        try:
            url = (
                f"https://api.open-meteo.com/v1/forecast?"
                f"latitude={lat}&longitude={lon}"
                f"&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,showers,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m"
                f"&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,rain,cloud_cover,wind_speed_10m"
                f"&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,relative_humidity_2m_mean,precipitation_sum"
                f"&past_days=5"
                f"&timezone=auto"
            )
            resp = requests.get(url, timeout=5.0)
            if resp.status_code == 200:
                data = resp.json()
                current = data.get('current', {})
                hourly_raw = data.get('hourly', {})
                daily_raw = data.get('daily', {})

                raw_temp = float(current.get('temperature_2m', 26.5))
                raw_feels = float(current.get('apparent_temperature', raw_temp))
                raw_hum = float(current.get('relative_humidity_2m', 62.0))
                raw_rain = float(current.get('precipitation', 0.0)) + float(current.get('rain', 0.0)) + float(current.get('showers', 0.0))
                raw_wind = float(current.get('wind_speed_10m', 8.5))
                raw_wind_dir = float(current.get('wind_direction_10m', 180.0))
                raw_cloud = float(current.get('cloud_cover', 15.0))
                weather_code = int(current.get('weather_code', 0))

                # Range Validation
                if not (-50 <= raw_temp <= 60):
                    raise ValueError(f"Corrupted temperature value: {raw_temp}°C")

                # WMO Weather Interpretation Code Map
                wmo_map = {
                    0: "Clear / Sunny", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast",
                    45: "Foggy", 48: "Depositing Rime Fog", 51: "Light Drizzle", 53: "Moderate Drizzle",
                    61: "Slight Rain", 63: "Moderate Rain", 65: "Heavy Rain", 80: "Slight Showers",
                    81: "Moderate Showers", 82: "Violent Showers", 95: "Thunderstorms"
                }
                condition = wmo_map.get(weather_code, "Partly Cloudy")

                # 1. Parse 24-Hour Hourly Weather Array
                hourly_list = []
                h_times = hourly_raw.get('time', [])
                h_temps = hourly_raw.get('temperature_2m', [])
                h_hums = hourly_raw.get('relative_humidity_2m', [])
                h_pops = hourly_raw.get('precipitation_probability', [])
                h_rains = hourly_raw.get('rain', [])
                h_clouds = hourly_raw.get('cloud_cover', [])
                h_winds = hourly_raw.get('wind_speed_10m', [])

                for i in range(min(24, len(h_times))):
                    hourly_list.append({
                        'time': h_times[i],
                        'temperature': round(float(h_temps[i]), 1) if i < len(h_temps) else 25.0,
                        'humidity': round(float(h_hums[i]), 1) if i < len(h_hums) else 60.0,
                        'rain_probability': round(float(h_pops[i]), 1) if i < len(h_pops) else 10.0,
                        'rain_mm': round(float(h_rains[i]), 1) if i < len(h_rains) else 0.0,
                        'cloud_cover': round(float(h_clouds[i]), 1) if i < len(h_clouds) else 15.0,
                        'wind_speed': round(float(h_winds[i]), 1) if i < len(h_winds) else 10.0
                    })

                # 2. Parse Daily Forecast Array
                forecast = []
                times = daily_raw.get('time', [])
                max_t = daily_raw.get('temperature_2m_max', [])
                min_t = daily_raw.get('temperature_2m_min', [])
                hum_m = daily_raw.get('relative_humidity_2m_mean', [])
                pop = daily_raw.get('precipitation_probability_max', [])
                precip_sum = daily_raw.get('precipitation_sum', [])

                for i in range(len(times)):
                    forecast.append({
                        'date': times[i],
                        'temp_max': round(float(max_t[i]), 1) if i < len(max_t) else 30.0,
                        'temp_min': round(float(min_t[i]), 1) if i < len(min_t) else 20.0,
                        'humidity': round(float(hum_m[i]), 1) if i < len(hum_m) else 60.0,
                        'rainfall_prob': round(float(pop[i]), 1) if i < len(pop) else 20.0,
                        'precipitation_sum_mm': round(float(precip_sum[i]), 1) if i < len(precip_sum) else 0.0,
                        'condition': "Rain Expected" if (i < len(pop) and pop[i] > 50) else "Clear / Sunny"
                    })

                # Separate historical (past days) vs current & forecast
                today_str = datetime.datetime.utcnow().strftime("%Y-%m-%d")
                historical_list = [f for f in forecast if f['date'] < today_str]
                daily_forecast_list = [f for f in forecast if f['date'] >= today_str]

                rain_prob_today = daily_forecast_list[0]['rainfall_prob'] if len(daily_forecast_list) > 0 else 10.0

                return {
                    'status': 'LIVE',
                    'source': 'Open-Meteo Telemetry API v1',
                    'timestamp': now_str,
                    'retrieved_at': now_str,
                    'data_type': 'RETRIEVED',
                    'location': formatted_name,
                    'latitude': round(lat, 4),
                    'longitude': round(lon, 4),
                    'temperature': round(raw_temp, 1),
                    'feels_like': round(raw_feels, 1),
                    'humidity': round(raw_hum, 1),
                    'rainfall': round(raw_rain, 1),
                    'rain_probability': round(rain_prob_today, 1),
                    'wind_speed': round(raw_wind, 1),
                    'wind_direction': round(raw_wind_dir, 1),
                    'cloud_cover': round(raw_cloud, 1),
                    'condition': condition,
                    'hourly': hourly_list,
                    'forecast': daily_forecast_list,
                    'history': historical_list,
                    'api_endpoint': url,
                    'error_message': None
                }
        except Exception as e:
            print(f"Open-Meteo Live API Error: {e}")

        # Explicit UNAVAILABLE status in Live Mode (No fake values)
        return {
            'status': 'UNAVAILABLE',
            'source': 'Open-Meteo Telemetry API v1',
            'timestamp': now_str,
            'retrieved_at': now_str,
            'data_type': 'RETRIEVED',
            'location': formatted_name,
            'latitude': round(lat, 4) if lat else None,
            'longitude': round(lon, 4) if lon else None,
            'temperature': None,
            'feels_like': None,
            'humidity': None,
            'rainfall': None,
            'rain_probability': None,
            'wind_speed': None,
            'wind_direction': None,
            'cloud_cover': None,
            'condition': 'Live weather unavailable',
            'hourly': [],
            'forecast': [],
            'history': [],
            'api_endpoint': f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}",
            'error_message': 'Live Open-Meteo weather API is currently unreachable. Click refresh to retry.'
        }

weather_service = WeatherService()
