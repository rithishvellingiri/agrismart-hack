import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../utils/api';
import { 
  Sprout, IndianRupee, MapPin, Droplets, Info, ChevronRight, 
  BarChart3, PieChart, Activity, Sun, CloudRain, Wind, Thermometer,
  ArrowUpRight, TrendingUp, AlertCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, AreaChart, Area 
} from 'recharts';

const Dashboard = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    landSize: '',
    budget: '',
    soilType: 'Alluvial',
    waterAvailability: 'Good',
    riskPreference: 'Medium',
    location: 'Tamil Nadu'
  });

  const soilTypes = ['Alluvial', 'Black', 'Red', 'Laterite', 'Desert', 'Mountain'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const dataToSubmit = {
        ...formData,
        landSize: parseFloat(formData.landSize),
        budget: parseFloat(formData.budget)
      };
      const res = await axios.post(`${API_BASE_URL}/api/recommendation`, dataToSubmit, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching recommendations. Make sure backend and ML services are running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50/50 p-4 md:p-8">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Farmer Dashboard</h1>
          <p className="text-slate-500 mt-1 font-medium">Empowering your harvest with AI-driven intelligence.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary-600" />
          </div>
          <div className="pr-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Location</p>
            <p className="text-sm font-bold text-slate-900">{formData.location}, India</p>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column: Inputs & Weather */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-3 text-slate-800">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Activity className="w-5 h-5 text-primary-600" />
              </div>
              Input Parameters
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wide">Land Size (Acres)</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                    <Activity className="w-5 h-5" />
                  </div>
                  <input
                    type="number"
                    required
                    value={formData.landSize}
                    onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:bg-white focus:border-primary-500 outline-none transition-all font-medium"
                    placeholder="e.g. 5"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wide">Budget (₹)</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                    <IndianRupee className="w-5 h-5" />
                  </div>
                  <input
                    type="number"
                    required
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:bg-white focus:border-primary-500 outline-none transition-all font-medium"
                    placeholder="e.g. 50000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wide">Soil Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {soilTypes.slice(0, 4).map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormData({ ...formData, soilType: t })}
                      className={`py-3 rounded-xl text-xs font-bold transition-all border ${
                        formData.soilType === t 
                        ? 'bg-primary-600 text-white border-primary-600 shadow-lg shadow-primary-100' 
                        : 'bg-white text-slate-500 border-slate-100 hover:border-primary-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wide">Risk Tolerance</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Low', 'Medium', 'High'].map(level => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFormData({...formData, riskPreference: level})}
                      className={`py-3 rounded-xl text-xs font-bold transition-all ${
                        formData.riskPreference === level 
                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-100' 
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-primary-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-700 transition-all shadow-xl shadow-primary-200 disabled:opacity-50 mt-8 group"
              >
                {loading ? 'Analyzing Data...' : 'Generate AI Strategy'}
                {!loading && <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          </div>

          {/* Enhanced Weather Widget */}
          <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-200/50 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl font-bold">Local Weather</h3>
                  <p className="text-blue-100/80 text-sm font-medium">Optimal conditions for {result?.results[0]?.cropName || 'sowing'}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                  <Sun className="w-8 h-8 text-yellow-300 animate-pulse" />
                </div>
              </div>

              <div className="flex items-center gap-6 mb-8">
                <span className="text-6xl font-black tracking-tighter">32°</span>
                <div className="space-y-1">
                  <p className="text-sm font-bold flex items-center gap-2">
                    <CloudRain className="w-4 h-4 text-blue-200" />
                    10% Rain
                  </p>
                  <p className="text-sm font-bold flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-200" />
                    45% Humidity
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 bg-black/10 p-4 rounded-2xl backdrop-blur-sm">
                {['Mon', 'Tue', 'Wed', 'Thu'].map((day, i) => (
                  <div key={day} className="text-center">
                    <p className="text-[10px] opacity-70 uppercase font-black mb-1">{day}</p>
                    {i === 1 ? <CloudRain className="w-5 h-5 mx-auto text-blue-300" /> : <Sun className="w-5 h-5 mx-auto text-yellow-300" />}
                    <p className="text-sm font-bold mt-1">{30 + i}°</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Results & Analytics */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white h-[700px] rounded-[3rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-12 transition-colors hover:border-primary-200 group"
              >
                <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-primary-50 transition-colors">
                  <Sprout className="w-12 h-12 text-slate-300 group-hover:text-primary-400 transition-colors" />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-4">Ready to Grow?</h3>
                <p className="text-slate-500 max-w-md text-lg font-medium leading-relaxed">
                  Enter your farm details on the left to generate a personalized AI farming strategy.
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8 pb-12"
              >
                {/* AI Insight Header */}
                <div className="bg-primary-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-primary-200 relative overflow-hidden group">
                  <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="max-w-xl">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md">
                        <TrendingUp className="w-4 h-4" /> AI Strategy Analysis
                      </div>
                      <h3 className="text-4xl font-black leading-tight mb-4">{result.summary}</h3>
                      <button className="flex items-center gap-2 text-primary-100 font-bold hover:text-white transition-colors">
                        View Detailed Report <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="hidden lg:block">
                      <div className="w-32 h-32 bg-white/20 rounded-[2.5rem] backdrop-blur-xl flex items-center justify-center border border-white/30">
                        <Sprout className="w-16 h-16 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations List */}
                <div className="grid md:grid-cols-3 gap-6">
                  {result.results.map((crop, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:border-primary-200 transition-all group"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <h4 className="text-xl font-bold text-slate-900">{crop.cropName}</h4>
                        <div className={`p-2 rounded-lg ${idx === 0 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                          {idx === 0 ? 'Best Choice' : `#${idx + 1}`}
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Expected Profit</p>
                          <p className="text-xl font-black text-primary-600">₹{crop.expectedProfit.toLocaleString()}</p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Risk Factor</p>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${crop.riskScore > 0.6 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                              {crop.riskScore > 0.6 ? 'High Risk' : 'Low Risk'}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                             <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${crop.riskScore * 100}%` }}
                              className={`h-full ${crop.riskScore > 0.6 ? 'bg-red-500' : 'bg-primary-500'}`} 
                             />
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase">Yield Ton/Acre</p>
                            <p className="text-sm font-bold text-slate-800">{crop.yieldEstimate}</p>
                          </div>
                          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary-500 transition-all" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Charts & Analytics */}
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold text-slate-800">Profit Projection</h3>
                      <BarChart3 className="w-5 h-5 text-primary-500" />
                    </div>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={result.results} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3d8c41" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#3d8c41" stopOpacity={0.2}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                          <XAxis dataKey="cropName" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                          <Tooltip 
                            cursor={{ fill: '#f1f5f9' }}
                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                          />
                          <Bar dataKey="expectedProfit" radius={[8, 8, 0, 0]} fill="url(#colorProfit)">
                            {result.results.map((entry, index) => (
                              <Cell key={`cell-${index}`} fillOpacity={1 - index * 0.2} fill="#3d8c41" />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold text-slate-800">Budget Allocation</h3>
                      <PieChart className="w-5 h-5 text-earth-500" />
                    </div>
                    <div className="space-y-6">
                      {Object.entries(result.results[0].investmentBreakdown).map(([item, amount], i) => (
                        <div key={item} className="space-y-2">
                          <div className="flex justify-between items-center px-1">
                            <div className="flex items-center gap-3">
                              <div className={`w-3 h-3 rounded-full ${['bg-primary-500', 'bg-earth-400', 'bg-orange-400', 'bg-blue-400'][i % 4]}`} />
                              <span className="text-sm font-bold text-slate-600">{item}</span>
                            </div>
                            <span className="text-sm font-black text-slate-900">₹{amount.toLocaleString()}</span>
                          </div>
                          <div className="w-full h-3 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${(amount / result.inputs.budget) * 100}%` }}
                              className={`h-full rounded-full ${['bg-primary-500', 'bg-earth-400', 'bg-orange-400', 'bg-blue-400'][i % 4]}`}
                              transition={{ duration: 1, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                      ))}
                      
                      <div className="mt-8 p-6 bg-slate-50 rounded-2xl flex items-center gap-4">
                        <AlertCircle className="w-6 h-6 text-slate-400" />
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                          Allocation based on {result.inputs.soilType} soil and {result.inputs.waterAvailability.toLowerCase()} water availability.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
