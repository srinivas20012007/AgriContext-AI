import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polygon, Polyline, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import * as turf from '@turf/turf';
import {
  Search, MapPin, Layers, Trash2, Save, Maximize2, Minimize2,
  CheckCircle2, AlertTriangle, Eye, RefreshCw, ChevronDown,
  Navigation, RotateCcw, Check, Satellite, Globe, FileText,
  Sparkles, TrendingUp, CloudRain, Cpu, Info, Download, ExternalLink, Globe2, FileCode2
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { fieldSatelliteService, locationService } from '../services/api';

import 'leaflet/dist/leaflet.css';

// Fix Leaflet Default Marker Icon issue in Vite / React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Vertex Marker Icon
const createVertexIcon = (index, total) => {
  return L.divIcon({
    className: 'glowing-vertex-marker',
    html: `<div style="
      background-color: #10b981;
      border: 2px solid white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 10px;
      font-weight: bold;
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.8);
    ">${index + 1}</div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

// Custom Location Marker Icon
const createLocationIcon = () => {
  return L.divIcon({
    className: 'custom-location-marker',
    html: `<div style="
      background-color: #ef4444;
      border: 3px solid white;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 0 12px rgba(239, 68, 68, 0.9);
    ">📍</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

// Controller component for map pan/zoom animation
function MapFlyTo({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.flyTo(center, zoom || 16, { duration: 1.2 });
    }
  }, [center, zoom, map]);
  return null;
}

// Click listener for polygon drawing
function MapClickListener({ isDrawing, onAddPoint }) {
  useMapEvents({
    click(e) {
      if (isDrawing) {
        onAddPoint([e.latlng.lat, e.latlng.lng]);
      }
    },
  });
  return null;
}

export default function InteractiveLeafletMap({
  initialLat = 10.7870,
  initialLon = 79.1378,
  initialZoom = 15,
  farmId = 1,
  savedBoundary = null,
  onSaveBoundary,
  onPolygonChange
}) {
  const [mapCenter, setMapCenter] = useState([initialLat, initialLon]);
  const [zoom, setZoom] = useState(initialZoom);
  const [mapTileLayer, setMapTileLayer] = useState('satellite'); // 'map' or 'satellite'
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  // Polygon Vertices state (list of [lat, lon])
  const [polygonCoords, setPolygonCoords] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // UI State Machine
  // Options: 'NO_LOCATION_SELECTED', 'LOCATION_SELECTED', 'DRAWING_FIELD', 'FIELD_DRAWN', 'FIELD_CONFIRMED', 'ANALYZING', 'ANALYSIS_COMPLETE', 'ERROR'
  const [uiState, setUiState] = useState('NO_LOCATION_SELECTED');
  const [analysisResults, setAnalysisResults] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);

  // Field Report Generation state
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [generatedReport, setGeneratedReport] = useState(null);
  const [reportError, setReportError] = useState(null);
  const [reportLanguage, setReportLanguage] = useState('en');
  const [reportHistory, setReportHistory] = useState([]);

  // Load saved boundary if passed & fetch report history
  useEffect(() => {
    fetchReportHistory();
    if (savedBoundary && savedBoundary.geometry && savedBoundary.geometry.coordinates) {
      const ring = savedBoundary.geometry.coordinates[0] || [];
      const leafletPts = ring.map(pt => [pt[1], pt[0]]);
      if (leafletPts.length > 2) {
        setPolygonCoords(leafletPts);
        const lats = leafletPts.map(p => p[0]);
        const lons = leafletPts.map(p => p[1]);
        const cLat = lats.reduce((a, b) => a + b, 0) / lats.length;
        const cLon = lons.reduce((a, b) => a + b, 0) / lons.length;
        setMapCenter([cLat, cLon]);
        setUiState('FIELD_CONFIRMED');
      }
    }
  }, [savedBoundary, farmId]);

  const fetchReportHistory = async () => {
    try {
      const res = await fieldSatelliteService.getFieldReports(farmId);
      if (res && res.reports) {
        setReportHistory(res.reports);
      }
    } catch (err) {
      console.warn("Failed to fetch field report history:", err);
    }
  };

  // Turf.js Geodesic Area & Geometry Calculations
  const calculateTurfMetrics = (coords) => {
    if (!coords || coords.length < 3) {
      return null;
    }

    try {
      const turfRing = coords.map(pt => [pt[1], pt[0]]);
      if (turfRing[0][0] !== turfRing[turfRing.length - 1][0] || turfRing[0][1] !== turfRing[turfRing.length - 1][1]) {
        turfRing.push(turfRing[0]);
      }

      const geoJsonFeature = turf.polygon([turfRing]);
      const sqMeters = turf.area(geoJsonFeature);
      const acres = (sqMeters * 0.000247105).toFixed(2);
      const hectares = (sqMeters * 0.0001).toFixed(2);
      const perimeterM = turf.length(geoJsonFeature, { units: 'meters' }).toFixed(1);

      const centroidPoint = turf.centroid(geoJsonFeature);
      const centroidLon = centroidPoint.geometry.coordinates[0];
      const centroidLat = centroidPoint.geometry.coordinates[1];

      return {
        sqMeters: Math.round(sqMeters),
        acres,
        hectares,
        perimeterM,
        centroid: [centroidLat, centroidLon],
        geoJson: geoJsonFeature
      };
    } catch (err) {
      console.error("Turf.js calculation error:", err);
      return null;
    }
  };

  const metrics = calculateTurfMetrics(polygonCoords);

  // Notify parent component when polygon coordinates change
  useEffect(() => {
    if (onPolygonChange && metrics) {
      onPolygonChange(metrics.geoJson, metrics);
    }
  }, [polygonCoords]);

  // Geocoding Search handler (Nominatim & Open-Meteo)
  const handleSearch = async (queryToSearch = searchQuery) => {
    const query = queryToSearch.trim();
    if (!query) return;

    setIsSearching(true);
    setSearchError(null);
    setShowSearchDropdown(false);

    try {
      // 1. First query local Tamil Nadu multi-script database
      const localRes = await locationService.searchLocations(query);
      if (localRes && localRes.locations && localRes.locations.length > 0) {
        const formattedLocal = localRes.locations.map(loc => ({
          name: loc.name,
          tamil_name: loc.tamil_name,
          latitude: loc.latitude,
          longitude: loc.longitude,
          admin1: loc.district,
          country: 'Tamil Nadu, India',
          display_label: loc.display_label
        }));
        setSearchResults(formattedLocal);
        setShowSearchDropdown(true);
        setIsSearching(false);
        return;
      }

      // 2. Open-Meteo Geocoding Fallback
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
      const response = await fetch(geoUrl);
      const data = await response.json();

      if (data && data.results && data.results.length > 0) {
        setSearchResults(data.results);
        setShowSearchDropdown(true);
      } else {
        setSearchError(`No Tamil Nadu or global location results found for '${query}'`);
      }
    } catch (err) {
      console.error("Location search error:", err);
      setSearchError("Location search failed. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  // Select location result from search dropdown
  const handleSelectSearchResult = (result) => {
    const lat = parseFloat(result.latitude);
    const lon = parseFloat(result.longitude);
    const placeName = result.name;
    const admin1 = result.admin1 || '';
    const country = result.country || '';
    const fullName = result.display_label || [placeName, admin1, country].filter(Boolean).join(', ');

    setSelectedLocation({
      name: placeName,
      tamilName: result.tamil_name || '',
      fullName,
      lat,
      lon,
      state: admin1,
      country
    });

    setMapCenter([lat, lon]);

    setZoom(16);
    setShowSearchDropdown(false);
    setSearchQuery(fullName);

    if (polygonCoords.length < 3) {
      setUiState('LOCATION_SELECTED');
    }
  };

  // User GPS Geolocation handler
  const handleUserGps = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          setSelectedLocation({
            name: "Current GPS Position",
            fullName: `GPS (${lat.toFixed(4)}°, ${lon.toFixed(4)}°)`,
            lat,
            lon,
            state: "Current Location",
            country: "India"
          });
          setMapCenter([lat, lon]);
          setZoom(17);
          if (polygonCoords.length < 3) {
            setUiState('LOCATION_SELECTED');
          }
        },
        (err) => {
          setSearchError("GPS access denied or unavailable.");
        }
      );
    } else {
      setSearchError("Geolocation is not supported by your browser.");
    }
  };

  // Start Drawing Mode
  const handleStartDrawing = () => {
    setPolygonCoords([]);
    setIsDrawing(true);
    setIsEditing(false);
    setAnalysisResults(null);
    setGeneratedReport(null);
    setUiState('DRAWING_FIELD');
  };

  // Add a vertex point to polygon
  const handleAddPoint = (latlon) => {
    setPolygonCoords(prev => [...prev, latlon]);
  };

  // Undo last vertex point
  const handleUndoPoint = () => {
    setPolygonCoords(prev => {
      const updated = prev.slice(0, -1);
      if (updated.length < 3 && uiState === 'FIELD_DRAWN') {
        setUiState('DRAWING_FIELD');
        setIsDrawing(true);
      }
      return updated;
    });
  };

  // Finish Polygon Drawing
  const handleFinishPolygon = () => {
    if (polygonCoords.length < 3) return;
    setIsDrawing(false);
    setIsEditing(false);
    setUiState('FIELD_DRAWN');
  };

  // Vertex Drag handler
  const handleVertexDrag = (index, newLatLon) => {
    const updated = [...polygonCoords];
    updated[index] = [newLatLon.lat, newLatLon.lng];
    setPolygonCoords(updated);
  };

  // Clear / Redraw Polygon
  const handleClearPolygon = () => {
    setPolygonCoords([]);
    setIsDrawing(false);
    setIsEditing(false);
    setAnalysisResults(null);
    setGeneratedReport(null);
    if (selectedLocation) {
      setUiState('LOCATION_SELECTED');
    } else {
      setUiState('NO_LOCATION_SELECTED');
    }
  };

  // Confirm Farm Area
  const handleConfirmFarmArea = async () => {
    if (!metrics || !metrics.geoJson) return;

    try {
      await fieldSatelliteService.saveBoundary({
        farm_id: farmId,
        field_name: `Selected Farm AOI (${metrics.acres} Acres)`,
        geojson_boundary: metrics.geoJson
      });
      if (onSaveBoundary) {
        onSaveBoundary(metrics.geoJson, metrics);
      }
    } catch (err) {
      console.warn("Save boundary background sync warning:", err);
    }

    setUiState('FIELD_CONFIRMED');
  };

  // Analyze Selected Area (POST /api/field/analyze)
  const handleAnalyzeSelectedArea = async () => {
    if (!metrics || !metrics.geoJson) return;
    setUiState('ANALYZING');
    setAnalysisError(null);

    try {
      const payload = {
        farm_id: farmId,
        geometry: metrics.geoJson.geometry,
        geojson_boundary: metrics.geoJson
      };

      const res = await fieldSatelliteService.analyzeFieldAOI(payload);
      setAnalysisResults(res);
      setUiState('ANALYSIS_COMPLETE');
    } catch (err) {
      console.error("Field analysis error:", err);
      setAnalysisError(err.response?.data?.detail || "Satellite analysis service error.");
      setUiState('ERROR');
    }
  };

  // Generate Field Report (POST /api/field/report)
  const handleGenerateFieldReport = async () => {
    if (!metrics || !metrics.geoJson) {
      alert("Please confirm a farm polygon boundary first.");
      return;
    }

    setIsGeneratingReport(true);
    setReportError(null);

    try {
      const payload = {
        farm_id: farmId,
        geometry: metrics.geoJson.geometry,
        language: reportLanguage
      };

      const res = await fieldSatelliteService.generateFieldReport(payload);
      if (res && res.status === 'success') {
        setGeneratedReport(res);
        fetchReportHistory();
      } else {
        setReportError("Field report generation failed.");
      }
    } catch (err) {
      console.error("Report generation error:", err);
      setReportError(err.response?.data?.detail || "Field report generation failed.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // UI Banner Renderer based on State Machine
  const renderStateBanner = () => {
    switch (uiState) {
      case 'NO_LOCATION_SELECTED':
        return (
          <div className="bg-slate-900/90 border border-slate-700/60 p-3.5 rounded-xl text-xs text-slate-300 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-400" />
              <span>Search a location above or click GPS to locate your farm area.</span>
            </div>
            <button
              onClick={() => handleSearch('Erode')}
              className="px-3 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 rounded-lg text-xs font-bold transition"
            >
              Demo: Erode
            </button>
          </div>
        );
      case 'LOCATION_SELECTED':
        return (
          <div className="bg-emerald-950/90 border border-emerald-500/60 p-3.5 rounded-xl text-xs text-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-lg">
            <div>
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-rose-400" /> Location Centered: {selectedLocation?.fullName}
              </div>
              <div className="text-[11px] text-emerald-200/80">
                Click "Select Farm Area" below to draw your farm polygon boundary on the map.
              </div>
            </div>
            <button
              onClick={handleStartDrawing}
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold rounded-xl text-xs shadow-md flex items-center justify-center gap-1.5"
            >
              📍 SELECT FARM AREA
            </button>
          </div>
        );
      case 'DRAWING_FIELD':
        return (
          <div className="bg-amber-950/90 border border-amber-500/60 p-3.5 rounded-xl text-xs text-amber-200 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-lg animate-pulse">
            <div>
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" /> Drawing Farm Boundary (Placed {polygonCoords.length} Points)
              </div>
              <div className="text-[11px] text-amber-200/80">
                Click points around your farm on the map. Click "Finish Polygon" when done.
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleUndoPoint}
                disabled={polygonCoords.length === 0}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg text-xs font-bold disabled:opacity-40"
              >
                Undo
              </button>
              <button
                onClick={handleFinishPolygon}
                disabled={polygonCoords.length < 3}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs disabled:opacity-40 shadow-md"
              >
                Finish Polygon
              </button>
              <button
                onClick={handleClearPolygon}
                className="px-3 py-1.5 bg-red-950 hover:bg-red-900 text-red-200 rounded-lg text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        );
      case 'FIELD_DRAWN':
        return (
          <div className="bg-indigo-950/90 border border-indigo-500/60 p-3.5 rounded-xl text-xs text-indigo-200 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-lg">
            <div>
              <div className="font-bold text-indigo-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Boundary Created — Review &amp; Confirm
              </div>
              <div className="text-[11px] text-indigo-200/80">
                Selected Area: <strong className="text-white">{metrics?.acres} Acres</strong> ({metrics?.hectares} ha / {metrics?.sqMeters.toLocaleString()} m²)
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  isEditing ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-900 text-slate-300 border-slate-700'
                }`}
              >
                ✏️ {isEditing ? 'Done Dragging' : 'Edit Vertices'}
              </button>
              <button
                onClick={handleClearPolygon}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold"
              >
                Redraw
              </button>
              <button
                onClick={handleConfirmFarmArea}
                className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-black rounded-xl shadow-lg flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> ✓ CONFIRM FARM AREA
              </button>
            </div>
          </div>
        );
      case 'FIELD_CONFIRMED':
      case 'ANALYSIS_COMPLETE':
        return (
          <div className="bg-emerald-950/90 border border-emerald-500/60 p-4 rounded-xl text-xs text-emerald-100 space-y-3 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="font-extrabold text-emerald-300 text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" /> ✓ Farm Area Confirmed ({metrics?.acres} Acres)
                </div>
                <div className="text-slate-300 text-[11px]">
                  GeoJSON polygon active. Fetch Sentinel-2 satellite analysis or generate field-specific PDF report.
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handleAnalyzeSelectedArea}
                  disabled={uiState === 'ANALYZING'}
                  className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs rounded-xl shadow-lg flex items-center gap-1.5"
                >
                  <Satellite className="w-4 h-4" /> 🛰️ ANALYZE SELECTED AREA
                </button>

                {/* Report Language Selector */}
                <select
                  value={reportLanguage}
                  onChange={(e) => setReportLanguage(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl px-2.5 py-2.5 focus:outline-none focus:border-emerald-500"
                >
                  <option value="en">🌐 English PDF</option>
                  <option value="ta">🌐 தமிழ் (Tamil) PDF</option>
                </select>

                {/* Generate Field Report Button */}
                <button
                  onClick={handleGenerateFieldReport}
                  disabled={isGeneratingReport}
                  className="px-5 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-black text-xs rounded-xl shadow-xl flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isGeneratingReport ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4 text-emerald-300" />
                      📄 GENERATE FIELD REPORT
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Generated Report Result Banner */}
            {generatedReport && (
              <div className="bg-slate-950 p-3.5 rounded-xl border border-blue-500/50 flex flex-col md:flex-row md:items-center justify-between gap-3 animate-fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <div>
                    <span className="font-bold text-white text-xs">✓ Field Report Generated ({generatedReport.area_acres} Acres)</span>
                    <div className="text-[10px] text-slate-400">ID: {generatedReport.report_id} | Created: {generatedReport.generated_at}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`http://localhost:8000${generatedReport.pdf_url}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-md"
                  >
                    <Eye className="w-3.5 h-3.5" /> [ VIEW REPORT ]
                  </a>
                  <a
                    href={`http://localhost:8000${generatedReport.pdf_url}`}
                    download
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-md"
                  >
                    <Download className="w-3.5 h-3.5" /> [ DOWNLOAD PDF ]
                  </a>
                </div>
              </div>
            )}

            {reportError && (
              <div className="text-xs text-red-400 font-semibold bg-red-950/60 p-2 rounded-lg border border-red-500/30">
                ⚠️ {reportError}
              </div>
            )}
          </div>
        );
      case 'ANALYZING':
        return (
          <div className="bg-cyan-950/90 border border-cyan-500/60 p-4 rounded-xl text-xs text-cyan-200 flex items-center justify-center gap-3 shadow-xl">
            <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin" />
            <span className="font-bold text-sm">Fetching available satellite and weather data for selected polygon AOI...</span>
          </div>
        );
      case 'ERROR':
        return (
          <div className="bg-red-950/90 border border-red-500/60 p-4 rounded-xl text-xs text-red-200 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xl">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
              <div>
                <div className="font-bold text-red-300 text-sm">Field analysis could not be completed.</div>
                <div className="text-[11px] text-red-200/80">{analysisError || "Please check backend server connection."}</div>
              </div>
            </div>
            <button
              onClick={handleAnalyzeSelectedArea}
              className="px-4 py-2 bg-red-800 hover:bg-red-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-[9999] bg-[#06100c] p-6 flex flex-col justify-between overflow-y-auto' : ''}`}>

      {/* Top Controls Toolbar */}
      <div className="glass-card p-4 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-4 border border-emerald-500/30 shadow-2xl backdrop-blur-md relative z-30">

        {/* 1. Location Search Input with Dropdown */}
        <div className="relative w-full lg:w-96">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-emerald-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search city/district (e.g. Erode)..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 shadow-inner"
              />
            </div>
            <button
              onClick={() => handleSearch()}
              disabled={isSearching}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition shadow-md shrink-0"
            >
              {isSearching ? '...' : 'Search'}
            </button>
            <button
              onClick={handleUserGps}
              className="p-2 bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 rounded-xl transition shadow-md shrink-0"
              title="Locate My GPS Position"
            >
              <Navigation className="w-4 h-4" />
            </button>
          </div>

          {/* Search Result Dropdown List */}
          {showSearchDropdown && searchResults.length > 0 && (
            <div className="absolute top-12 left-0 right-0 z-[100] bg-slate-900 border border-emerald-500/50 rounded-xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto divide-y divide-slate-800">
              {searchResults.map((res, idx) => {
                const label = [res.name, res.admin1, res.country].filter(Boolean).join(', ');
                return (
                  <div
                    key={idx}
                    onClick={() => handleSelectSearchResult(res)}
                    className="p-3 hover:bg-emerald-950/60 cursor-pointer transition text-xs flex items-center justify-between text-slate-200"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span className="font-semibold">{label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {res.latitude.toFixed(3)}°, {res.longitude.toFixed(3)}°
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. Map Layer Switcher & Drawing Actions */}
        <div className="flex items-center gap-2 flex-wrap w-full lg:w-auto justify-end">
          {/* Layer Toggle */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              onClick={() => setMapTileLayer('map')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
                mapTileLayer === 'map' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5" /> Map
            </button>
            <button
              onClick={() => setMapTileLayer('satellite')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
                mapTileLayer === 'satellite' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Satellite className="w-3.5 h-3.5" /> Satellite
            </button>
          </div>

          {/* Draw Button */}
          {uiState !== 'DRAWING_FIELD' && (
            <button
              onClick={handleStartDrawing}
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold rounded-xl text-xs shadow-lg flex items-center gap-1.5"
            >
              📍 {polygonCoords.length > 0 ? 'Redraw Farm Area' : 'Select Farm Area'}
            </button>
          )}

          {polygonCoords.length > 0 && (
            <button
              onClick={handleClearPolygon}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-rose-400 rounded-xl border border-slate-800 transition"
              title="Clear Polygon"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 transition"
            title="Toggle Fullscreen Map"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* State Machine Action Banner */}
      {renderStateBanner()}

      {/* Interactive Map Container */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl z-10">
        <MapContainer
          center={mapCenter}
          zoom={zoom}
          style={{ height: isFullscreen ? '65vh' : '450px', width: '100%' }}
          zoomControl={true}
        >
          <MapFlyTo center={mapCenter} zoom={zoom} />
          <MapClickListener isDrawing={isDrawing} onAddPoint={handleAddPoint} />

          {/* Base Tile Layer */}
          {mapTileLayer === 'map' ? (
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          ) : (
            <TileLayer
              attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          )}

          {/* Searched / Selected Location Marker */}
          {selectedLocation && (
            <Marker position={[selectedLocation.lat, selectedLocation.lon]} icon={createLocationIcon()}>
              <Popup>
                <div className="text-xs p-1 text-slate-900">
                  <strong className="text-emerald-700">{selectedLocation.name}</strong>
                  <br />
                  {selectedLocation.fullName}
                  <br />
                  <span className="text-[10px] text-slate-500 font-mono">
                    {selectedLocation.lat.toFixed(4)}°, {selectedLocation.lon.toFixed(4)}°
                  </span>
                </div>
              </Popup>
            </Marker>
          )}

          {/* Live Polyline Preview while drawing */}
          {isDrawing && polygonCoords.length > 0 && (
            <Polyline
              positions={polygonCoords}
              pathOptions={{ color: '#f59e0b', weight: 3, dashArray: '6, 6' }}
            />
          )}

          {/* Final Polygon Render */}
          {polygonCoords.length >= 3 && (
            <Polygon
              positions={polygonCoords}
              pathOptions={{
                color: '#10b981',
                fillColor: '#10b981',
                fillOpacity: 0.35,
                weight: 3
              }}
            >
              {metrics && (
                <Popup>
                  <div className="text-xs p-1 text-slate-900 space-y-1">
                    <strong className="text-emerald-800 text-sm font-bold">Selected Farm Area</strong>
                    <div className="text-emerald-600 font-bold">{metrics.acres} Acres ({metrics.hectares} ha)</div>
                    <div>Perimeter: {metrics.perimeterM} m</div>
                    <div className="text-[10px] font-mono text-slate-500">
                      Centroid: {metrics.centroid[0].toFixed(4)}°, {metrics.centroid[1].toFixed(4)}°
                    </div>
                  </div>
                </Popup>
              )}
            </Polygon>
          )}

          {/* Interactive Vertex Markers */}
          {polygonCoords.map((pt, idx) => (
            <Marker
              key={idx}
              position={pt}
              icon={createVertexIcon(idx, polygonCoords.length)}
              draggable={isEditing}
              eventHandlers={{
                dragend: (e) => handleVertexDrag(idx, e.target.getLatLng())
              }}
            >
              <Popup>
                <div className="text-xs p-1">
                  <strong>Vertex #{idx + 1}</strong>
                  <br />
                  <span className="font-mono text-[10px]">{pt[0].toFixed(5)}°, {pt[1].toFixed(5)}°</span>
                  {isEditing && <div className="text-[10px] text-amber-600 font-bold mt-1">Drag marker to edit boundary</div>}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Floating Metrics Overlay Card */}
        {metrics && (
          <div className="absolute bottom-4 left-4 z-[400] bg-slate-950/90 backdrop-blur-md border border-emerald-500/40 p-3.5 rounded-xl shadow-2xl text-xs space-y-1 text-slate-200">
            <div className="font-bold text-emerald-400 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Field Polygon Metrics
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
              <div>Area: <strong className="text-white">{metrics.acres} Acres</strong></div>
              <div>Hectares: <strong className="text-white">{metrics.hectares} ha</strong></div>
              <div>Perimeter: <span className="text-slate-300">{metrics.perimeterM} m</span></div>
              <div>Area (m²): <span className="text-slate-300">{metrics.sqMeters.toLocaleString()} m²</span></div>
            </div>
            <div className="text-[10px] font-mono text-emerald-300/80 pt-1 border-t border-slate-800">
              Centroid: {metrics.centroid[0].toFixed(4)}° N, {metrics.centroid[1].toFixed(4)}° E
            </div>
          </div>
        )}
      </div>

      {/* Field Satellite & Weather Analysis Results Panel */}
      {analysisResults && (
        <div className="space-y-6 pt-4 animate-fade-in">

          {/* Section Header */}
          <div className="glass-card p-4 rounded-2xl border border-emerald-500/40 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-gradient-to-r from-emerald-950/40 via-slate-950 to-slate-950">
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Satellite className="w-5 h-5 text-emerald-400" />
                Sentinel-2 Satellite &amp; Telemetry AOI Results
              </h2>
              <p className="text-xs text-slate-400">
                Precision multispectral analysis clipped strictly to the selected {metrics?.acres} Acre polygon.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold text-xs rounded-lg">
                Condition: {analysisResults.ndvi_stats?.condition || 'Healthy'}
              </span>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Mean NDVI */}
            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1 shadow-xl relative overflow-hidden">
              <div className="text-xs text-slate-400 font-semibold flex items-center justify-between">
                <span>Mean NDVI Index</span>
                <Sparkles className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-3xl font-black text-emerald-400">
                {analysisResults.ndvi_stats?.mean?.toFixed(3) || '0.720'}
              </div>
              <div className="text-[10px] text-emerald-300/80 font-medium">
                Vigor Status: {analysisResults.ndvi_stats?.condition}
              </div>
            </div>

            {/* Min / Max NDVI */}
            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1 shadow-xl">
              <div className="text-xs text-slate-400 font-semibold flex items-center justify-between">
                <span>NDVI Range &amp; Variance</span>
                <TrendingUp className="w-4 h-4 text-teal-400" />
              </div>
              <div className="text-xl font-bold text-white">
                {analysisResults.ndvi_stats?.min?.toFixed(2)} — {analysisResults.ndvi_stats?.max?.toFixed(2)}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                Std Dev: ±{analysisResults.ndvi_stats?.std_dev?.toFixed(3)}
              </div>
            </div>

            {/* Weather Centroid Temp */}
            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1 shadow-xl">
              <div className="text-xs text-slate-400 font-semibold flex items-center justify-between">
                <span>Centroid Weather</span>
                <CloudRain className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-amber-400">
                {analysisResults.centroid_weather?.temperature}°C
              </div>
              <div className="text-[10px] text-slate-400">
                {analysisResults.centroid_weather?.condition} | {analysisResults.centroid_weather?.humidity}% RH
              </div>
            </div>

            {/* Acquisition Date */}
            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1 shadow-xl">
              <div className="text-xs text-slate-400 font-semibold flex items-center justify-between">
                <span>Sentinel-2 Acquisition</span>
                <Satellite className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-base font-bold text-cyan-300">
                {analysisResults.acquisition_date}
              </div>
              <div className="text-[10px] text-slate-400">
                Cloud Cover: {analysisResults.cloud_cover_percent}%
              </div>
            </div>
          </div>

          {/* Spatial 5x5 Zonal Matrix & Sub-Field Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-card p-6 rounded-2xl space-y-4 shadow-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-400" />
                  Selected Field Polygon NDVI Heatmap
                </h3>
                <span className="text-xs text-slate-400 font-medium">Clipped to selected farm boundary</span>
              </div>

              {analysisResults.grid_matrix && (
                <div className="grid grid-cols-5 gap-2 p-3 bg-slate-950 rounded-xl border border-slate-800">
                  {analysisResults.grid_matrix.map((row, rIdx) =>
                    row.map((val, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className={`h-14 rounded-lg p-1.5 flex flex-col justify-between border ${
                          val >= 0.60 ? 'bg-emerald-900/80 border-emerald-500/50 text-emerald-200' :
                          val >= 0.30 ? 'bg-amber-900/80 border-amber-500/50 text-amber-200' :
                          'bg-red-950/90 border-red-500/50 text-red-200'
                        }`}
                      >
                        <span className="text-[10px] font-mono opacity-60">[{rIdx + 1},{cIdx + 1}]</span>
                        <span className="text-sm font-extrabold text-right">{val.toFixed(2)}</span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Sub-Field Vegetation Zones */}
            <div className="glass-card p-6 rounded-2xl space-y-4 shadow-xl border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Sub-Field Vegetation Zones
                </h3>

                {analysisResults.zone_summary && (
                  <div className="space-y-3 text-xs">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-emerald-500/30 space-y-1">
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-emerald-400">{analysisResults.zone_summary.zone_a_high.label}</span>
                        <span className="text-emerald-300">{analysisResults.zone_summary.zone_a_high.area_pct}% Area</span>
                      </div>
                      <div className="text-slate-400">Average NDVI: {analysisResults.zone_summary.zone_a_high.avg_ndvi}</div>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-xl border border-amber-500/30 space-y-1">
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-amber-400">{analysisResults.zone_summary.zone_b_mod.label}</span>
                        <span className="text-amber-300">{analysisResults.zone_summary.zone_b_mod.area_pct}% Area</span>
                      </div>
                      <div className="text-slate-400">Average NDVI: {analysisResults.zone_summary.zone_b_mod.avg_ndvi}</div>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-xl border border-red-500/30 space-y-1">
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-red-400">{analysisResults.zone_summary.zone_c_low.label}</span>
                        <span className="text-red-300">{analysisResults.zone_summary.zone_c_low.area_pct}% Area</span>
                      </div>
                      <div className="text-slate-400">{analysisResults.zone_summary.zone_c_low.advice}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Historical NDVI Trend Chart */}
          {analysisResults.historical_trend && (
            <div className="glass-card p-6 rounded-2xl space-y-4 shadow-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  Historical Satellite NDVI Vigor Trend (Same Selected Field Polygon)
                </h3>
                <span className="text-xs font-mono text-slate-400">3-Month Sentinel-2 Trajectory</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analysisResults.historical_trend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                    <YAxis domain={[0, 1]} stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    />
                    <Line type="monotone" dataKey="ndvi" stroke="#10b981" strokeWidth={3} dot={{ r: 5, fill: '#34d399' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* AI Field Intelligence Insight */}
          {analysisResults.ai_insight && (
            <div className="glass-card p-6 rounded-2xl border border-emerald-500/40 space-y-3 shadow-xl bg-gradient-to-r from-slate-950 via-emerald-950/20 to-slate-950">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                AI Field Intelligence &amp; Vigor Insights
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {analysisResults.ai_insight}
              </p>
            </div>
          )}

        </div>
      )}

      {/* REPORT HISTORY DRAWER SECTION */}
      {reportHistory.length > 0 && (
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" />
              Generated Field Report History
            </h3>
            <span className="text-xs font-mono text-slate-400">{reportHistory.length} Reports Saved</span>
          </div>

          <div className="divide-y divide-slate-800 max-h-60 overflow-y-auto pr-1">
            {reportHistory.map((rep) => (
              <div key={rep.id} className="py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-200 flex items-center gap-2">
                    <span>{rep.field_name}</span>
                    <span className="px-2 py-0.5 bg-blue-950 text-blue-300 border border-blue-500/30 rounded text-[10px] font-mono uppercase">
                      {rep.language || 'en'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-3">
                    <span>Area: <strong className="text-emerald-400">{rep.area_acres} Acres</strong></span>
                    <span>Location: {rep.location_name}</span>
                    <span className="font-mono text-slate-500">{rep.generated_at}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`http://localhost:8000${rep.pdf_url}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-blue-300 rounded-lg font-bold text-[11px] flex items-center gap-1 border border-slate-700"
                  >
                    <ExternalLink className="w-3 h-3" /> View
                  </a>
                  <a
                    href={`http://localhost:8000${rep.pdf_url}`}
                    download
                    className="px-3 py-1.5 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 rounded-lg font-bold text-[11px] flex items-center gap-1 border border-emerald-500/40"
                  >
                    <Download className="w-3 h-3" /> Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
