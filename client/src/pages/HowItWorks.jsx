import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Database, 
  Cpu, 
  TrendingUp, 
  Droplets, 
  Wind, 
  BarChart3,
  ChevronRight,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Database className="w-8 h-8 text-blue-400" />,
      title: "Data Accumulation",
      description: "We ingest data from multiple sources: your specific land parameters, real-time weather stations, and live market prices from mandi databases.",
      details: [
        "Soil composition analysis (N, P, K levels)",
        "Hyper-local weather forecasts (7-14 days)",
        "Historical crop yield data in your region",
        "Live market price fluctuations"
      ],
      color: "from-blue-500/20 to-blue-600/5"
    },
    {
      icon: <Cpu className="w-8 h-8 text-primary-400" />,
      title: "AI Analysis Engine",
      description: "Our proprietary machine learning microservice processes thousands of variables to find the perfect match for your specific conditions.",
      details: [
        "Random Forest classification for crop selection",
        "Time-series price prediction models",
        "Risk Assessment algorithms",
        "Resource optimization calculations"
      ],
      color: "from-primary-500/20 to-primary-600/5"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-orange-400" />,
      title: "Strategy Calibration",
      description: "The results are calibrated against your personal preferences—budget, risk appetite, and water availability—to ensure the plan is actionable.",
      details: [
        "ROI-focused investment planning",
        "Best selling time predictions",
        "Water stress mitigation plans",
        "Step-by-step planting guide"
      ],
      color: "from-orange-500/20 to-orange-600/5"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      <nav className="relative z-10 border-b border-white/10 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary-600 rounded-lg group-hover:bg-primary-500 transition-colors">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">AgriSmart</span>
          </Link>
          <Link to="/register" className="px-6 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition-all font-medium">
            Get Started
          </Link>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-white via-white to-slate-500 bg-clip-text text-transparent">
            Precision Farming <br />Powered by Intelligence
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            AgriSmart isn't just a recommendation tool. It's an end-to-end strategy engine that turns raw data into profitable harvests using state-of-the-art machine learning.
          </p>
        </motion.div>

        <div className="flex flex-col gap-32">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}
            >
              <div className="flex-1">
                <div className={`p-4 rounded-3xl bg-gradient-to-br ${step.color} border border-white/10 mb-8 w-fit`}>
                  {step.icon}
                </div>
                <h2 className="text-4xl font-bold mb-6">{step.title}</h2>
                <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                  {step.description}
                </p>
                <ul className="space-y-4">
                  {step.details.map((detail, dIndex) => (
                    <li key={dIndex} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-primary-500" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full flex justify-center">
                <div className="relative group w-full max-w-md aspect-square bg-slate-900 rounded-[3rem] border border-white/10 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-64 h-64 border border-dashed border-white/20 rounded-full flex items-center justify-center"
                  >
                    <div className="w-48 h-48 border border-white/10 rounded-full flex items-center justify-center">
                      <div className="w-32 h-32 bg-primary-600/20 rounded-full blur-2xl" />
                    </div>
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    {React.cloneElement(step.icon, { className: "w-24 h-24 text-white opacity-80" })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-16 rounded-[4rem] bg-gradient-to-br from-primary-600 to-primary-800 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Revolutionize Your Farm Today</h2>
            <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
              Join thousands of farmers who are using AgriSmart to increase their profits by an average of 35% per season.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="px-10 py-5 bg-white text-primary-900 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all hover:-translate-y-1">
                Establish Your Strategy
              </Link>
              <Link to="/" className="px-10 py-5 bg-primary-900/50 text-white rounded-2xl font-bold text-lg hover:bg-primary-900 transition-all">
                Return Home
              </Link>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary-500" />
            <span className="text-xl font-bold">AgriSmart</span>
          </div>
          <p className="text-slate-500">© 2026 AgriSmart Intelligence. For a greener tomorrow.</p>
        </div>
      </footer>
    </div>
  );
};

export default HowItWorks;
