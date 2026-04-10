import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, BarChart3, TrendingUp, ShieldCheck, ChevronRight, ArrowRight, Zap, Globe, Users } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <BarChart3 className="w-6 h-6 text-primary-500" />,
      title: "Crop Recommendation",
      desc: "AI models suggest the most profitable crops based on your unique soil profile and budget."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-earth-500" />,
      title: "Price Prediction",
      desc: "Forecast market trends to know exactly when to sell for maximum profit margins."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-orange-500" />,
      title: "Risk Assessment",
      desc: "Understand farming risks before investing a single rupee. Data-driven peace of mind."
    }
  ];

  const stats = [
    { label: "Active Farmers", value: "10,000+" },
    { label: "Predictive Accuracy", value: "94%" },
    { label: "Profit Increase", value: "25% Avg" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary-100 selection:text-primary-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">AgriSmart</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Features</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">How it works</a>
            <Link to="/login" className="text-sm font-medium text-slate-900 hover:text-primary-600 transition-colors">Login</Link>
            <Link to="/register" className="bg-primary-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-primary-700 transition-all shadow-md shadow-primary-100 active:scale-95">
              Start Growing
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-earth-50 rounded-full blur-3xl opacity-40" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-bold mb-6">
                <Zap className="w-4 h-4" />
                <span>Next-Gen Farming Intelligence</span>
              </div>
              <h1 className="text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8">
                Smart Farming. <br />
                <span className="text-primary-600">Better Profits.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-lg mb-10">
                Empowering small farmers with data-driven strategy. Optimize your land, forecast market prices, and maximize your harvest with AI.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary-700 transition-all shadow-xl shadow-primary-200 group">
                  Get Your Strategy
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                  See Features
                </a>
              </div>
              
              <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-slate-200/60">
                {stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-3xl font-bold text-slate-900 mb-1">{s.value}</p>
                    <p className="text-sm text-slate-500 font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2000" 
                  alt="Modern Farming"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-8 top-1/2 p-6 bg-white rounded-2xl shadow-xl card-shadow border border-slate-100 z-20"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-50 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Profit Forecast</p>
                    <p className="text-xl font-bold text-green-600">+24.5%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-8 bottom-20 p-6 bg-white rounded-2xl shadow-xl card-shadow border border-slate-100 z-20"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-xl">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Tamil Nadu</p>
                    <p className="text-xs text-slate-500 font-medium">Regional Market Data</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything you need to succeed</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">We combine soil science with market data to give you the most accurate predictions possible.</p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-primary-200 hover:bg-white transition-all card-shadow group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-slate-100 group-hover:bg-primary-50 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it Works Section */}
      <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-500 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-earth-500 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-white mb-4">How AgriSmart Works</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Three simple steps to revolutionize your farming strategy and maximize your yield.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Input Your Data",
                desc: "Enter your land size, soil type, and budget. Our system connects to local weather and market APIs.",
                color: "bg-blue-500"
              },
              {
                step: "02",
                title: "AI Analysis",
                desc: "Our machine learning engine processes your data against historical trends and regional patterns.",
                color: "bg-primary-500"
              },
              {
                step: "03",
                title: "Strategy Reveal",
                desc: "Receive a personalized farming strategy including crop choice, risk score, and best selling time.",
                color: "bg-orange-500"
              }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center text-white font-bold text-xl mb-6 shadow-lg`}>
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                {i < 2 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-[2px] bg-gradient-to-r from-slate-700 to-transparent -ml-6 border-t border-dashed border-slate-600" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-20 p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl text-center">
            <h3 className="text-3xl font-bold text-white mb-6">Ready to see the difference?</h3>
            <Link to="/register" className="inline-flex items-center gap-2 px-10 py-4 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-xl shadow-primary-900/20 active:scale-95">
              Start Your Journey <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">AgriSmart</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 AgriSmart Farming Intelligence. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">How it works</a>
            <a href="#features" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Features</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
