import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { History as HistoryIcon, Search, Filter, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import { API_BASE_URL } from '../utils/api';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/history`);
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const filteredHistory = history.filter(item => 
    item.summary.toLowerCase().includes(filter.toLowerCase()) || 
    item.inputs.soilType.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) return <div className="p-8">Loading history...</div>;

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-8">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Strategy History</h1>
          <p className="text-slate-500">Review and compare your previous AI recommendations.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search history..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none w-full md:w-64"
          />
        </div>
      </header>

      {filteredHistory.length === 0 ? (
        <div className="bg-white p-20 rounded-3xl border border-slate-200 text-center flex flex-col items-center">
            <HistoryIcon className="w-12 h-12 text-slate-200 mb-4" />
            <h3 className="text-xl font-bold text-slate-400">No records found</h3>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredHistory.map((item, idx) => (
            <motion.div 
              key={item._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 card-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.summary}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {item.inputs.soilType} Soil</span>
                    <span className="flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {item.inputs.riskPreference} Risk</span>
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {item.results.slice(0, 2).map((r, i) => (
                  <div key={i} className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium">
                    {r.cropName} (₹{r.expectedProfit.toLocaleString()})
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
