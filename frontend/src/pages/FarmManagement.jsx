import React, { useState } from 'react';
import { Tractor, Plus, MapPin, Layers, CheckCircle2, Compass, Globe } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import InteractiveLeafletMap from '../components/InteractiveLeafletMap';

export default function FarmManagement({ farms, activeFarm, onSelectFarm, onCreateFarm }) {
  const [activeSubTab, setActiveSubTab] = useState('profiles'); // 'profiles' | 'location'
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    farmer_name: '',
    location: 'Thanjavur, Tamil Nadu, India',
    farm_area: 2.5,
    latitude: 10.7870,
    longitude: 79.1378,
    soil_type: 'Loamy',
    irrigation_type: 'Drip',
    previous_crop: 'Paddy',
    current_crop: 'Sugarcane'
  });

  const handlePolygonChange = ({ metrics }) => {
    if (metrics && metrics.acres && parseFloat(metrics.acres) > 0) {
      setFormData(prev => ({
        ...prev,
        farm_area: parseFloat(metrics.acres),
        latitude: metrics.centroid[0],
        longitude: metrics.centroid[1]
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateFarm(formData);
    setShowModal(false);
    setFormData({
      farmer_name: '',
      location: 'Punjab, India',
      farm_area: 5.0,
      soil_type: 'Loamy',
      irrigation_type: 'Drip',
      previous_crop: 'Wheat',
      current_crop: 'Tomato'
    });
  };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Tractor className="w-6 h-6 text-emerald-400" />
            Farmer Profile &amp; Location Management
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage farm profiles, location search, field boundary polygons, and multispectral analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Sub-tab Navigation */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              onClick={() => setActiveSubTab('profiles')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition ${
                activeSubTab === 'profiles' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tractor className="w-3.5 h-3.5" /> Farm Profiles
            </button>
            <button
              onClick={() => setActiveSubTab('location')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition ${
                activeSubTab === 'location' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-rose-400" /> Location &amp; Boundary Map
            </button>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" /> Add Farm Profile
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Farm Profiles Cards */}
      {activeSubTab === 'profiles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {farms.map((f) => {
            const isSelected = activeFarm?.id === f.id;
            return (
              <div
                key={f.id}
                onClick={() => onSelectFarm(f)}
                className={`glass-card p-6 rounded-2xl cursor-pointer glass-card-hover relative border-2 flex flex-col justify-between space-y-4 ${
                  isSelected ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-800'
                }`}
              >
                <div>
                  {isSelected && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/40">
                      <CheckCircle2 className="w-3 h-3" /> Active Selection
                    </div>
                  )}

                  <div className="text-xs font-bold text-emerald-400 tracking-wider uppercase mb-1">
                    {f.farm_id_code}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{f.farmer_name}</h3>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center gap-1.5 text-slate-400 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" /> {f.location}
                    </div>
                    <div className="flex justify-between bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Farm Area:</span>
                      <span className="font-semibold text-white">{f.farm_area} Acres</span>
                    </div>
                    <div className="flex justify-between bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Soil Type:</span>
                      <span className="font-semibold text-white">{f.soil_type}</span>
                    </div>
                    <div className="flex justify-between bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Irrigation:</span>
                      <span className="font-semibold text-white">{f.irrigation_type}</span>
                    </div>
                    <div className="flex justify-between bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Current Crop:</span>
                      <span className="font-bold text-emerald-400">{f.current_crop}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectFarm(f);
                    setActiveSubTab('location');
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-500/40 text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow"
                >
                  <MapPin className="w-3.5 h-3.5 text-rose-400" /> Open Location &amp; Boundary Map
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Sub-Tab 2: Farmer Profile Location & Field Boundary Map */}
      {activeSubTab === 'location' && (
        <div className="space-y-4">
          <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-emerald-400" />
              <div>
                <h2 className="text-sm font-bold text-white">Farmer Profile → Location &amp; Field Boundary Selection</h2>
                <p className="text-xs text-slate-400">
                  Active Farm: <strong className="text-emerald-400">{activeFarm?.farmer_name || 'Rajesh Kumar'}</strong> ({activeFarm?.location || 'Tamil Nadu'})
                </p>
              </div>
            </div>
          </div>

          <InteractiveLeafletMap
            initialLat={activeFarm?.latitude || 10.7870}
            initialLon={activeFarm?.longitude || 79.1378}
            farmId={activeFarm?.id || 1}
            savedBoundary={activeFarm?.geojson_boundary}
            onPolygonChange={handlePolygonChange}
          />
        </div>
      )}

      {/* Modal for Creating New Farm Profile */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card bg-[#0d1f18] p-6 rounded-2xl max-w-lg w-full border border-emerald-500/40 space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold text-white">Create New Farm Profile</h2>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Farmer Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Kumar"
                  value={formData.farmer_name}
                  onChange={(e) => setFormData({ ...formData, farmer_name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">State</label>
                  <select
                    value={formData.state || 'Tamil Nadu'}
                    onChange={(e) => {
                      const selState = e.target.value;
                      const defaultDist = selState === 'Tamil Nadu' ? 'Thanjavur' : (selState === 'Andhra Pradesh' ? 'Kurnool' : 'Davangere');
                      setFormData({ ...formData, state: selState, district: defaultDist, location: `${defaultDist}, ${selState}, India` });
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500 font-bold"
                  >
                    <option value="Tamil Nadu">Tamil Nadu (38 Districts)</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Punjab">Punjab</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">District</label>
                  <select
                    value={formData.district || 'Thanjavur'}
                    onChange={(e) => {
                      const selDist = e.target.value;
                      const st = formData.state || 'Tamil Nadu';
                      setFormData({ ...formData, district: selDist, location: `${selDist}, ${st}, India` });
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500 font-bold"
                  >
                    {(formData.state === 'Tamil Nadu' || !formData.state) && (
                      <>
                        <option value="Thanjavur">Thanjavur (Paddy / Delta)</option>
                        <option value="Coimbatore">Coimbatore (Cotton / Coconut)</option>
                        <option value="Madurai">Madurai (Paddy / Chillies)</option>
                        <option value="Tiruchirappalli">Tiruchirappalli (Banana / Sugarcane)</option>
                        <option value="Salem">Salem (Tapioca / Mango)</option>
                        <option value="Erode">Erode (Turmeric Mandi Hub)</option>
                        <option value="Tirunelveli">Tirunelveli (Paddy / Banana)</option>
                      </>
                    )}
                    {formData.state === 'Andhra Pradesh' && (
                      <option value="Kurnool">Kurnool (Paddy / Cotton)</option>
                    )}
                    {formData.state === 'Punjab' && (
                      <option value="Ludhiana">Ludhiana (Wheat)</option>
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Soil Type</label>
                  <select
                    value={formData.soil_type}
                    onChange={(e) => setFormData({ ...formData, soil_type: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Loamy">Loamy</option>
                    <option value="Clay">Clay</option>
                    <option value="Sandy">Sandy</option>
                    <option value="Silt">Silt</option>
                    <option value="Peat">Peat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Irrigation System</label>
                  <select
                    value={formData.irrigation_type}
                    onChange={(e) => setFormData({ ...formData, irrigation_type: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Drip">Drip Irrigation</option>
                    <option value="Sprinkler">Sprinkler</option>
                    <option value="Canal">Canal</option>
                    <option value="Rainfed">Rainfed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Previous Crop</label>
                  <input
                    type="text"
                    value={formData.previous_crop}
                    onChange={(e) => setFormData({ ...formData, previous_crop: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Current Crop</label>
                  <input
                    type="text"
                    required
                    value={formData.current_crop}
                    onChange={(e) => setFormData({ ...formData, current_crop: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-500 shadow-md shadow-emerald-900/40"
                >
                  Save Farm Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
