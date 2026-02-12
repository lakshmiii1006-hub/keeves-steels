import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Layers, Network, ChevronRight, 
  Target, Rocket, ShieldCheck 
} from 'lucide-react';

const carouselImages = [
  "https://res.cloudinary.com/dyxijlh28/image/upload/v1770735043/Screenshot_2026-02-10_200909_dsrcsl.png",
  "https://res.cloudinary.com/dyxijlh28/image/upload/v1770735396/Screenshot_2026-02-10_202549_uyhuwd.png",
  "https://res.cloudinary.com/dyxijlh28/image/upload/v1770735397/Screenshot_2026-02-10_202536_eo0kym.png"
];

const serviceCardImages = {
  structural: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770742511/Screenshot_2026-02-10_195700_gkgwyk.png",
  connections: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770742578/Screenshot_2026-02-10_195645_o7jk7o.png",
  misc: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770742603/Screenshot_2026-02-10_195616_dzbddw.png"
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('structural');
  const [activeHeroImage, setActiveHeroImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeroImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const services = {
    structural: { title: "Structural Steel Detailing", icon: Building2, description: "High-quality detailing for beams, columns, and structural components.", features: ["24-sheet shop drawing sets", "Full BOM generation", "Zero RFI guarantee"], deliverables: ["Sheet Sets (24)", "CNC Files", "BOM Reports"] },
    connections: { title: "Connecting Engineering", icon: Network, description: "Precise connection designs and calculations to guarantee structural integrity.", features: ["PE-stamped moment/shear", "AISC 360/341 standards", "LRFD/ASD analysis"], deliverables: ["Calculation Books", "PE Stamped Plans", "Seismic Reports"] },
    misc: { title: "Miscellaneous Steel", icon: Layers, description: "Expert detailing for stairs, railings, ladders, and custom steel elements.", features: ["CNC-ready DSTV files", "Clash-free coordination", "Subcontractor packages"], deliverables: ["Assembly Drawings", "Handrail Layouts", "Stair Stringer Data"] }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-24 flex items-center justify-center overflow-hidden bg-slate-800 text-white">
        <div className="absolute inset-0 z-10 opacity-10 bg-[linear-gradient(rgba(56,189,248,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.15)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.img 
              key={activeHeroImage} 
              src={carouselImages[activeHeroImage]} 
              className="w-full h-full object-cover opacity-80 absolute inset-0" 
              initial={{ opacity: 0, scale: 1.05 }} 
              animate={{ opacity: 0.8, scale: 1 }} 
              exit={{ opacity: 0, scale: 1.08 }} 
              transition={{ duration: 1.2, ease: "easeInOut" }} 
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-slate-900/30 to-slate-900/60" />
        </div>
        <div className="relative z-40 text-center px-6 max-w-5xl w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-6 py-3 bg-sky-500/20 border border-sky-400/60 rounded-2xl text-sky-100 text-sm font-bold tracking-[0.3em] mb-8 uppercase backdrop-blur-sm shadow-xl">SDS2 Certified Precision</span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-5xl md:text-7xl lg:text-9xl font-medium tracking-tight mb-8 leading-[0.9] text-white">
              ENGINEERING <br /><span className="text-sky-300 font-light">STEEL</span> <br />PERFECTION
            </motion.h1>
            <p className="text-xl md:text-2xl text-slate-100 max-w-3xl mx-auto mb-16 font-normal leading-relaxed drop-shadow">Comprehensive structural steel detailing services for architects, engineers, and fabricators. Precision you can build on.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="border-2 border-white/70 text-white px-12 py-6 rounded-3xl font-bold uppercase tracking-widest text-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 flex items-center gap-3">
                View Work <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
            <div className="flex items-center gap-3 justify-center pt-8">
              {carouselImages.map((_, index) => (
                <motion.button key={index} onClick={() => setActiveHeroImage(index)} className={`h-3 rounded-full transition-all duration-300 ${activeHeroImage === index ? 'w-12 bg-sky-400 shadow-lg shadow-sky-500/50' : 'w-3 bg-white/70 hover:bg-white'}`} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} />
              ))}
              <motion.div className="text-xs font-mono uppercase tracking-widest text-slate-100 ml-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                {activeHeroImage + 1} / {carouselImages.length}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="text-4xl md:text-6xl font-semibold uppercase leading-[0.9] tracking-tight text-slate-900">Shaping Structures with <br /><span className="text-sky-700 font-light">Expertise & Innovation</span></h2>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
              <p className="text-slate-500 text-lg max-w-md leading-relaxed font-normal">With a foundation built on unmatched expertise and a commitment to innovation, we leverage advanced tools like SDS2 to deliver solutions that exceed expectations.</p>
            </motion.div>
          </div>
        </div>
        <div className="relative flex overflow-hidden">
          <motion.div className="flex gap-6 whitespace-nowrap" animate={{ x: [0, -1920] }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }}>
            {[...carouselImages, ...carouselImages].map((src, index) => (
              <div key={index} className="w-[350px] md:w-[500px] h-[300px] md:h-[350px] flex-shrink-0 rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100">
                <img src={src} alt="Detailing Project" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-sky-700 font-bold text-sm tracking-[0.4em] uppercase mb-4">Shaping your vision</h2>
            <h3 className="text-4xl lg:text-6xl font-semibold uppercase tracking-tight text-slate-900">Technical <span className="text-slate-400 font-light">Excellence</span></h3>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-24">
            {Object.entries(services).map(([key, service]) => {
              const isActive = activeTab === key;
              const imageUrl = serviceCardImages[key];
              return (
                <motion.button 
                  key={key} 
                  onClick={() => setActiveTab(key)} 
                  whileHover={{ y: -8 }} 
                  className={`group relative text-left p-10 h-[400px] rounded-[2rem] transition-all duration-500 border-2 overflow-hidden flex flex-col justify-end 
                    ${isActive ? 'border-sky-500 shadow-2xl scale-[1.02]' : 'border-slate-100 hover:border-sky-200'}`}
                >
                  <div 
                    className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                  />
                  <div className={`absolute inset-0 z-10 transition-opacity duration-500 
                    ${isActive ? 'bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent' : 'bg-slate-900/60 group-hover:bg-slate-900/40'}`} 
                  />
                  <div className="relative z-20">
                    <service.icon className={`w-12 h-12 mb-6 transition-all duration-300 
                      ${isActive ? 'text-sky-400 scale-110' : 'text-white/90 group-hover:text-sky-400'}`} />
                    <h4 className="text-2xl font-semibold uppercase mb-4 tracking-wider text-white drop-shadow-md">{service.title}</h4>
                    <p className={`text-sm leading-relaxed transition-all duration-300 font-normal 
                      ${isActive ? 'text-sky-50' : 'text-white/80 group-hover:text-white'}`}>
                      {service.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
          
          {/* Mission, Vision, Core Values */}
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div whileHover={{ y: -5 }} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-slate-100 flex flex-col h-full">
              <div className="w-16 h-16 bg-sky-50 rounded-2xl flex items-center justify-center mb-8">
                <Target className="text-sky-600 w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold uppercase tracking-tight text-slate-800 mb-6">Our Vision</h4>
              <p className="text-slate-500 leading-relaxed font-normal text-lg">
                To be the global benchmark in steel detailing, recognized for setting new standards in technical precision and engineering integrity.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-slate-900 p-10 rounded-[2.5rem] shadow-xl flex flex-col h-full text-white">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                <Rocket className="text-sky-400 w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold uppercase tracking-tight mb-6">Our Mission</h4>
              <p className="text-slate-300 leading-relaxed font-normal text-lg">
                To empower the construction industry with flawless shop drawings and connection designs that ensure safety, speed, and structural perfection.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-slate-100 flex flex-col h-full">
              <div className="w-16 h-16 bg-sky-50 rounded-2xl flex items-center justify-center mb-8">
                <ShieldCheck className="text-sky-600 w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold uppercase tracking-tight text-slate-800 mb-6">Core Values</h4>
              <div className="grid grid-cols-1 gap-4">
                {['Precision First', 'Technical Integrity', 'Collaborative Innovation', 'Unwavering Reliability'].map((value, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100 group transition-colors hover:bg-sky-50">
                    <div className="w-2 h-2 rounded-full bg-sky-500 group-hover:scale-125 transition-transform" />
                    <span className="text-slate-700 font-semibold uppercase text-xs tracking-widest">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}