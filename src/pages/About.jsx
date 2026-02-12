import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, ShieldCheck, CheckCircle2, Ruler, HardHat, 
  Settings, Zap, Star, Users
} from 'lucide-react';

export default function About() {
  const coreValues = [
    { 
      title: "Innovation", 
      icon: Zap, 
      desc: "Leveraging advanced technology and cutting-edge techniques to deliver precise, and future-ready solutions.",
      color: "border-sky-500"
    },
    { 
      title: "Craftsmanship", 
      icon: Ruler, 
      desc: "Defined by precision, attention to detail, and a commitment to delivering.",
      color: "border-slate-800"
    },
    { 
      title: "Heritage", 
      icon: ShieldCheck, 
      desc: "Built on a foundation of expertise, reliability, and a legacy of excellence.",
      color: "border-sky-500"
    },
    { 
      title: "Excellence", 
      icon: Star, 
      desc: "Core of everything we do, ensuring precision, quality, and reliability.",
      color: "border-slate-800"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      
      {/* 1. Introductory Section (Replaces Hero) */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-sky-600 font-bold text-sm tracking-[0.4em] uppercase mb-4 block">About Keeves Steel</span>
              <h1 className="text-5xl md:text-7xl font-semibold text-slate-900 uppercase leading-[0.9] tracking-tighter mb-8">
                Engineering <br /><span className="text-slate-400 font-light">Global Structures</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                We specialize in delivering precision-driven structural steel detailing solutions that empower architects, engineers, and fabricators to bring their visions to life. With a strong commitment to accuracy, innovation, and reliability, we provide comprehensive services that include structural steel, miscellaneous steel, connection engineering, and more.
              </p>
              <div className="text-xl font-bold text-sky-600 mt-6 pt-6 border-t border-slate-200 uppercase tracking-wider">
                Experience the Future of Steel Precision
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 shadow-inner"
            >
              <h3 className="text-2xl font-bold text-slate-900 uppercase mb-6">Our Specialization</h3>
              <div className="space-y-4">
                {["Structural Steel Detailing", "Miscellaneous Steel", "Connection Engineering", "Shop Drawings & 3D Models"].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm">
                    <CheckCircle2 className="text-sky-500 shrink-0" size={20} />
                    <span className="font-bold text-slate-700 uppercase text-xs tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Process & Technology Section - SIMPLIFIED typography */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div 
            whileHover={{ y: -10 }}
            className="p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <Settings className="text-sky-400 mb-8" size={48} />
            <h2 className="text-3xl font-bold uppercase mb-6 tracking-tight">Our Process</h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              From initial model creation to final CNC files, our structured workflow ensures zero RFIs and seamless fabrication. Every detail is coordinated, clash-checked, and fabrication-ready from day one.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="p-12 rounded-[2.5rem] bg-sky-600 shadow-2xl shadow-sky-900/20"
          >
            <HardHat className="text-white mb-8" size={48} />
            <h2 className="text-3xl font-bold uppercase mb-6 tracking-tight">Our Technology</h2>
            <p className="text-sky-50 text-lg leading-relaxed">
              SDS2, Tekla Structures, and advanced BIM integration power our detailing. We deliver 24-sheet sets, PE-stamped connections, and CNC-ready DSTV files that accelerate fabrication timelines.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. CORE VALUES SECTION - EXACT Keeves website copy */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sky-700 font-bold text-sm tracking-[0.4em] uppercase mb-4">Our Foundation</h2>
            <h3 className="text-4xl lg:text-6xl font-semibold uppercase text-slate-900 tracking-tight">Our Core <span className="text-slate-400 font-light">Values</span></h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 rounded-[2.5rem] bg-white border-2 ${value.color} transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col items-center text-center`}
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8">
                  <value.icon className="text-sky-600" size={32} />
                </div>
                <h4 className="text-xl font-bold uppercase mb-4 text-slate-800 tracking-tight">{value.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Final CTA */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-slate-100 p-16 flex flex-col items-center text-center">
          <h2 className="text-4xl font-bold text-slate-900 uppercase mb-6">Expertise You Can Trust</h2>
          <p className="text-slate-600 max-w-2xl mb-10 text-lg">
            We specialize in delivering precision-driven structural steel detailing solutions for architects, engineers, and fabricators worldwide.
          </p>
          <button className="bg-sky-500 hover:bg-sky-600 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-xl">
            Get in touch
          </button>
        </div>
      </section>
    </main>
  );
}
