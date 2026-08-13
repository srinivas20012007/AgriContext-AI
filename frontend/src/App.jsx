import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import FarmManagement from './pages/FarmManagement';
import SoilIntelligence from './pages/SoilIntelligence';
import WeatherIntelligence from './pages/WeatherIntelligence';
import SatelliteNDVI from './pages/SatelliteNDVI';
import SatelliteFieldIntelligence from './pages/SatelliteFieldIntelligence';
import FarmEconomics from './pages/FarmEconomics';

import CropRotation from './pages/CropRotation';
import MarketIntelligence from './pages/MarketIntelligence';
import FieldObservations from './pages/FieldObservations';
import AIAnalysis from './pages/AIAnalysis';
import WhatIfSimulator from './pages/WhatIfSimulator';
import FarmHistory from './pages/FarmHistory';
import FarmComparison from './pages/FarmComparison';
import AIAssistant from './pages/AIAssistant';
import ModelEvaluation from './pages/ModelEvaluation';
import AuditTrail from './pages/AuditTrail';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

import { WeatherProvider } from './context/WeatherContext';
import { farmService, weatherService, analysisService, reportService } from './services/api';

export default function App() {

  const [activeTab, setActiveTab] = useState('landing');
  const [farms, setFarms] = useState([]);
  const [activeFarm, setActiveFarm] = useState(null);
  const [weather, setWeather] = useState(null);
  const [userRole, setUserRole] = useState('Farmer');
  const [lang, setLang] = useState('en');
  const [soilData, setSoilData] = useState({
    ph: 6.5, nitrogen: 85.0, phosphorus: 45.0, potassium: 50.0, moisture: 35.0, organic_carbon: 0.65
  });
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Load farms on mount
  useEffect(() => {
    farmService.getFarms()
      .then((data) => {
        setFarms(data);
        if (data.length > 0) {
          setActiveFarm(data[0]);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // Fetch weather and run initial analysis when active farm changes
  useEffect(() => {
    if (activeFarm) {
      weatherService.getWeather(activeFarm.location)
        .then((wData) => setWeather(wData))
        .catch((err) => console.error(err));

      handleRunAnalysis(activeFarm);
    }
  }, [activeFarm]);

  const handleRunAnalysis = async (targetFarm = activeFarm) => {
    if (!targetFarm) return;
    setIsAnalyzing(true);
    try {
      const payload = {
        farm_id: targetFarm.id,
        crop: targetFarm.current_crop,
        growth_stage: 'Vegetative',
        soil_data: {
          farm_id: targetFarm.id,
          ...soilData
        },
        weather_location: targetFarm.location
      };
      const res = await analysisService.runAnalysis(payload);
      setAnalysis(res);
    } catch (err) {
      console.error("AI Analysis error:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCreateFarm = async (farmForm) => {
    try {
      const newFarm = await farmService.createFarm(farmForm);
      const updated = [...farms, newFarm];
      setFarms(updated);
      setActiveFarm(newFarm);
    } catch (err) {
      console.error(err);
    }
  };

  const handleGeneratePDF = async () => {
    if (!analysis) return;
    try {
      const res = await reportService.generatePDF(analysis.analysis_id);
      if (res.filename) {
        window.open(reportService.getDownloadUrl(res.filename), '_blank');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <WeatherProvider activeFarm={activeFarm}>
      <div className="min-h-screen bg-[#0b1612] text-slate-100 flex flex-col font-sans">
        <Navbar
          activeFarm={activeFarm}
          farms={farms}
          onSelectFarm={(farm) => setActiveFarm(farm)}
          onRunAnalysis={() => handleRunAnalysis()}
          isAnalyzing={isAnalyzing}
          userRole={userRole}
          onChangeRole={(role) => setUserRole(role)}
          lang={lang}
          onChangeLang={(l) => setLang(l)}
        />

        <div className="flex flex-1">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} />

          <main className="flex-1 overflow-y-auto pb-12">
            {activeTab === 'landing' && <Landing onStart={() => setActiveTab('dashboard')} />}
            {activeTab === 'dashboard' && (
              <Dashboard
                analysis={analysis}
                weather={weather}
                activeFarm={activeFarm}
                onRunAnalysis={() => handleRunAnalysis()}
                onGeneratePDF={handleGeneratePDF}
                onNavigate={(tab) => setActiveTab(tab)}
              />
            )}
            {activeTab === 'farms' && (
              <FarmManagement
                farms={farms}
                activeFarm={activeFarm}
                onSelectFarm={(f) => setActiveFarm(f)}
                onCreateFarm={handleCreateFarm}
              />
            )}
            {activeTab === 'soil' && (
              <SoilIntelligence
                activeFarm={activeFarm}
                soilData={soilData}
                onUpdateSoil={(newSoil) => {
                  setSoilData(newSoil);
                  handleRunAnalysis();
                }}
              />
            )}
            {activeTab === 'weather' && (
              <WeatherIntelligence activeFarm={activeFarm} />
            )}
            {activeTab === 'field-satellite' && (
              <SatelliteFieldIntelligence activeFarm={activeFarm} />
            )}
            {activeTab === 'ndvi' && (
              <SatelliteNDVI activeFarm={activeFarm} analysis={analysis} />
            )}

            {activeTab === 'economics' && (
              <FarmEconomics activeFarm={activeFarm} analysis={analysis} />
            )}
            {activeTab === 'rotation' && (
              <CropRotation activeFarm={activeFarm} analysis={analysis} />
            )}
            {activeTab === 'market' && (
              <MarketIntelligence activeFarm={activeFarm} />
            )}
            {activeTab === 'observations' && (
              <FieldObservations activeFarm={activeFarm} analysis={analysis} />
            )}
            {activeTab === 'analysis' && (
              <AIAnalysis analysis={analysis} onRunAnalysis={() => handleRunAnalysis()} lang={lang} />
            )}
            {activeTab === 'simulation' && (
              <WhatIfSimulator activeFarm={activeFarm} analysis={analysis} />
            )}
            {activeTab === 'history' && (
              <FarmHistory
                activeFarm={activeFarm}
                onSelectAnalysis={(selectedRec) => {
                  setAnalysis({
                    analysis_id: selectedRec.id,
                    farm_id: selectedRec.farm_id,
                    farm_id_code: activeFarm?.farm_id_code || 'FARM-2026-101',
                    crop: selectedRec.crop,
                    growth_stage: selectedRec.growth_stage,
                    crop_suitability: selectedRec.crop_suitability || [],
                    risk_score: selectedRec.risk_score,
                    risk_category: selectedRec.risk_category,
                    risk_factors: ["Sub-optimal pH balance", "High humidity risk"],
                    expected_yield: selectedRec.expected_yield,
                    yield_min: (selectedRec.expected_yield * 0.88).toFixed(2),
                    yield_max: (selectedRec.expected_yield * 1.12).toFixed(2),
                    yield_confidence: "High (XGBoost Regressor)",
                    shap_explanations: selectedRec.shap_explanations || {},
                    soil_snapshot: selectedRec.soil_snapshot || {},
                    weather_snapshot: selectedRec.weather_snapshot || {},
                    advisory: selectedRec.advisory
                  });
                  setActiveTab('dashboard');
                }}
              />
            )}
            {activeTab === 'comparison' && <FarmComparison farms={farms} />}
            {activeTab === 'assistant' && <AIAssistant activeFarm={activeFarm} analysis={analysis} />}
            {activeTab === 'metrics' && <ModelEvaluation />}
            {activeTab === 'audit' && <AuditTrail />}
            {activeTab === 'reports' && <Reports activeFarm={activeFarm} analysis={analysis} />}
            {activeTab === 'settings' && <Settings />}
          </main>
        </div>
      </div>
    </WeatherProvider>
  );
}
