import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  BarChart3, 
  AlertCircle, 
  Target, 
  Zap, 
  ShieldCheck, 
  Search, 
  Download, 
  Factory, 
  Lightbulb,
  Menu,
  X,
  ChevronRight,
  Database,
  LineChart,
  Cpu,
  Layers,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DEMO_URL = "https://any-horizon-io-t-forecaster-zero-sh.vercel.app/";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Solution', href: '#solution' },
    { name: 'Features', href: '#features' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Technology', href: '#tech' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">H</div>
          <span className="text-xl font-bold tracking-tight text-text-dark">HorizonCast AI</span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-text-light hover:text-primary transition-colors">
              {link.name}
            </a>
          ))}
          <a 
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm"
          >
            Try Live Demo
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-text-dark">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-t border-border-gray shadow-xl"
          >
            <div className="px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-text-dark hover:bg-primary-light hover:text-primary rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full mt-4 bg-primary text-white px-6 py-3 rounded-lg font-semibold text-center"
              >
                Try Live Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden bg-white">
    {/* Background Pattern */}
    <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
      <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light text-primary text-xs font-bold uppercase tracking-wider mb-6"
        >
          <Zap size={14} /> Zero-Shot Forecasting Platform
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold text-text-dark tracking-tight leading-[1.1]"
        >
          Predictive Intelligence for the <span className="text-primary">Industrial Edge</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 text-xl text-text-light leading-relaxed max-w-2xl mx-auto"
        >
          Transform raw IoT sensor data into strategic operational foresight. 
          HorizonCast AI delivers zero-shot, probabilistic forecasting to master uncertainty and drive proactive decisions.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 flex flex-col sm:flex-row justify-center gap-5"
        >
          <a 
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
          >
            Try the Live Demo <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="https://docs.google.com/document/d/1nbdWcx-iiZ-A4WQklzHUl-9nvLfBHXl7VlejTbWQLqk/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-border-gray text-text-dark hover:bg-primary-light px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
          >
            View Documentation
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

const Problem = () => (
  <section className="py-24 bg-white border-y border-border-gray">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">The Challenge</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text-dark mb-6 leading-tight">
            Operational Blind Spots in Manufacturing and Utilities
          </h3>
          <p className="text-lg text-text-light leading-relaxed mb-8">
            Modern industrial environments generate massive volumes of sensor data, yet most organizations remain reactive. Traditional tools struggle with the inherent noise and irregularity of IoT streams.
          </p>
          <div className="space-y-6">
            {[
              { title: "Sensor Irregularities", desc: "Missing values and irregular sampling intervals break standard forecasting models." },
              { title: "Reactive Decision-Making", desc: "Acting only after failures occur leads to costly downtime and emergency repairs." },
              { title: "Peak Load Volatility", desc: "Sudden demand spikes in energy grids strain infrastructure without early warning." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center mt-1">
                  <AlertCircle size={14} />
                </div>
                <div>
                  <h4 className="font-bold text-text-dark">{item.title}</h4>
                  <p className="text-text-light text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-video bg-primary-light rounded-2xl shadow-2xl border border-border-gray overflow-hidden p-8 flex flex-col justify-center">
             <div className="space-y-4">
                <div className="h-2 w-3/4 bg-white rounded-full animate-pulse"></div>
                <div className="h-2 w-1/2 bg-white rounded-full animate-pulse delay-75"></div>
                <div className="h-2 w-5/6 bg-white rounded-full animate-pulse delay-150"></div>
                <div className="pt-8 flex items-end gap-2 h-32">
                  <div className="w-full bg-red-400 h-1/2 rounded-t-md"></div>
                  <div className="w-full bg-red-400 h-3/4 rounded-t-md"></div>
                  <div className="w-full bg-red-500 h-full rounded-t-md"></div>
                  <div className="w-full bg-red-400 h-2/3 rounded-t-md"></div>
                  <div className="w-full bg-red-300 h-1/3 rounded-t-md"></div>
                </div>
                <div className="text-center text-xs font-bold text-red-600 uppercase tracking-widest mt-4">Unplanned Downtime Detected</div>
             </div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  </section>
);

const Solution = () => (
  <section id="solution" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Our Solution</h2>
        <h3 className="text-3xl md:text-5xl font-bold text-text-dark mb-6">Mastering Uncertainty with Zero-Shot Intelligence</h3>
        <p className="text-lg text-text-light leading-relaxed">
          HorizonCast AI eliminates the need for expensive model training. Our platform leverages foundation models to provide instant, probabilistic foresight for any IoT stream.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { 
            icon: <Zap className="text-amber-500" />, 
            title: "Zero-Shot Forecasting", 
            desc: "No training required. Our pre-trained foundation models recognize patterns across diverse industrial domains instantly." 
          },
          { 
            icon: <LineChart className="text-primary" />, 
            title: "Probabilistic Outputs", 
            desc: "Don't just get a number. View P10, P50, and P90 estimates to understand the full range of potential outcomes." 
          },
          { 
            icon: <ShieldCheck className="text-primary" />, 
            title: "Risk-Aware Strategy", 
            desc: "Shift from reactive to proactive. Use uncertainty bands to set safety thresholds and plan for worst-case scenarios." 
          }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="p-10 rounded-3xl bg-primary-light border border-border-gray hover:border-primary/30 transition-all"
          >
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
              {item.icon}
            </div>
            <h4 className="text-xl font-bold text-text-dark mb-4">{item.title}</h4>
            <p className="text-text-light leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    { icon: <Database />, title: "CSV-Based Ingestion", desc: "Universal support for single or multi-sensor IoT data formats." },
    { icon: <Search />, title: "Automatic Profiling", desc: "Instant analysis of data frequency, gaps, and quality flags." },
    { icon: <Activity />, title: "Smart Standardization", desc: "Automated resampling and outlier handling for noisy streams." },
    { icon: <Cpu />, title: "AI-Powered Engine", desc: "Zero-shot forecasting powered by the Lag-Llama foundation model." },
    { icon: <BarChart3 />, title: "Interactive Visualization", desc: "Dynamic charts with historical context and uncertainty bands." },
    { icon: <ShieldCheck />, title: "Audit-Ready Tracking", desc: "Complete reproducibility with run-level configuration metadata." },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Platform Capabilities</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-text-dark">Enterprise-Grade Features for Operational Excellence</h3>
          </div>
          <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-bold flex items-center gap-2 hover:underline">
            Explore features in the demo <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((f, i) => (
            <div key={i} className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-light rounded-2xl shadow-sm border border-border-gray flex items-center justify-center text-primary">
                {f.icon}
              </div>
              <div>
                <h4 className="text-lg font-bold text-text-dark mb-2">{f.title}</h4>
                <p className="text-text-light text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Workflow = () => {
  const steps = [
    { title: "Data Upload", desc: "Securely ingest your CSV sensor streams." },
    { title: "Data Profiling", desc: "Automated quality and frequency analysis." },
    { title: "Standardization", desc: "Resampling and cleaning for AI readiness." },
    { title: "AI Generation", desc: "Zero-shot forecasting via foundation models." },
    { title: "Risk Visualization", desc: "Probabilistic output and strategic insights." },
  ];

  return (
    <section id="workflow" className="py-24 bg-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Platform Workflow</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text-dark">From Raw Data to Risk-Aware Insights</h3>
        </div>
        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-10 left-0 w-full h-0.5 bg-primary/10 z-0"></div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-white border-4 border-primary-light rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:border-primary/20 transition-all">
                  <span className="text-2xl font-black text-primary-light group-hover:text-primary transition-colors">{i + 1}</span>
                </div>
                <h4 className="font-bold text-text-dark mb-2">{step.title}</h4>
                <p className="text-sm text-text-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Industries = () => (
  <section className="py-24 bg-text-dark text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-3xl rounded-full"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-20">
        <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Target Industries</h2>
        <h3 className="text-3xl md:text-4xl font-bold mb-6">Strategic Applications Across Sectors</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
              <Factory size={32} />
            </div>
            <h4 className="text-2xl font-bold">Manufacturing</h4>
          </div>
          <p className="text-white/60 mb-8 text-lg leading-relaxed">
            Predictive maintenance for critical assets. HorizonCast AI identifies trending anomalies in vibration and temperature, reducing unplanned downtime by up to 30%.
          </p>
          <ul className="space-y-4">
            {["Predictive Maintenance", "Downtime Reduction", "Asset Life Optimization"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-white/80">
                <CheckCircle2 className="text-primary" size={18} /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
              <Zap size={32} />
            </div>
            <h4 className="text-2xl font-bold">Energy & Utilities</h4>
          </div>
          <p className="text-white/60 mb-8 text-lg leading-relaxed">
            Smart grid demand forecasting. Anticipate peak load spikes with probabilistic confidence, enabling proactive load balancing and infrastructure protection.
          </p>
          <ul className="space-y-4">
            {["Load Balancing", "Peak Demand Forecasting", "Grid Stress Mitigation"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-white/80">
                <CheckCircle2 className="text-primary" size={18} /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const TechStack = () => (
  <section id="tech" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Technology Stack</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-text-dark mb-8">Built for Enterprise Performance</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { label: "Frontend", value: "Next.js, React, TypeScript, Recharts" },
              { label: "Backend API", value: "Serverless Functions, Zod Validation" },
              { label: "Forecast Engine", value: "Python, NumPy, Lag-Llama Model" },
              { label: "Architecture", value: "Three-Layer Web + API + AI Structure" },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{item.label}</div>
                <div className="text-text-dark font-semibold">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-primary-light rounded-3xl p-10 border border-border-gray">
          <h4 className="text-xl font-bold text-text-dark mb-6 flex items-center gap-2">
            <Layers size={20} className="text-primary" /> Why It's Better
          </h4>
          <div className="space-y-6">
            {[
              "No model training required for instant deployment",
              "Built-in uncertainty quantification (P10/P50/P90)",
              "Robust handling of noisy, real-world IoT data",
              "Enterprise-ready with full audit traceability"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1 w-5 h-5 bg-white rounded-full flex items-center justify-center text-primary">
                  <CheckCircle2 size={12} />
                </div>
                <p className="text-text-light font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-24 bg-primary relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
    </div>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to Operationalize Your IoT Intelligence?</h2>
      <p className="text-xl text-white/80 mb-12 leading-relaxed">
        Experience the power of zero-shot forecasting. Upload your sensor data and get actionable insights in seconds.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-5">
        <a 
          href={DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-primary hover:bg-primary-light px-10 py-5 rounded-xl font-bold text-lg transition-all shadow-xl"
        >
          Try the Live Demo
        </a>
        <button className="bg-primary-dark text-white border border-white/20 hover:bg-primary-dark/80 px-10 py-5 rounded-xl font-bold text-lg transition-all">
          Contact Sales
        </button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white border-t border-border-gray py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-[10px] font-bold">H</div>
          <span className="text-lg font-bold tracking-tight text-text-dark">HorizonCast AI</span>
        </div>
        <div className="flex gap-8">
          <a href="#" className="text-sm text-text-light hover:text-primary">Privacy Policy</a>
          <a href="#" className="text-sm text-text-light hover:text-primary">Terms of Service</a>
          <a href="#" className="text-sm text-text-light hover:text-primary">Documentation</a>
        </div>
        <div className="text-sm text-text-light">
          &copy; {new Date().getFullYear()} HorizonCast AI. Strategic Forecasting for IoT.
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/10 selection:text-primary">
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Workflow />
      <Industries />
      <TechStack />
      <CTA />
      <Footer />
    </div>
  );
}
