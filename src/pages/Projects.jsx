import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Layers, Users, 
  ShoppingBag, Factory, ChevronRight, 
  ChevronLeft, ArrowLeft, ShieldCheck
} from 'lucide-react';

const projectData = [
  {
    id: "structural",
    title: "Structural Steel",
    desc: "High-quality detailing for beams, columns, and structural components, ensuring accuracy and compliance with industry standards.",
    icon: Building2,
    mainImage: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911069/Screenshot_2026-02-12_211344_sonzry.png",
    gallery: [
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911155/Screenshot_2026-02-12_211530_f4dfbg.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911272/Screenshot_2026-02-12_211631_pgwl2c.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911696/Screenshot_2026-02-12_211857_-_Copy_-_Copy_u8ncxd.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911716/Screenshot_2026-02-12_212118_n0s83y.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912443/Screenshot_2026-02-12_211631_aklpox.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911626/Screenshot_2026-02-12_211530_aowwhz.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911729/Screenshot_2026-02-12_212131_coamvv.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911728/Screenshot_2026-02-12_212022_pspj7y.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911725/Screenshot_2026-02-12_212039_enyp7j.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911723/Screenshot_2026-02-12_211857_-_Copy_wczjgv.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911722/Screenshot_2026-02-12_211917_ycz9de.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911717/Screenshot_2026-02-12_211938_m6mihe.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770911716/Screenshot_2026-02-12_212118_n0s83y.png",
      
    ]
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Steel",
    desc: "Expert detailing for stairs, railings, ladders, and custom steel elements to complement your project.",
    icon: Layers,
    mainImage: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912356/Screenshot_2026-02-12_213516_pu7nxd.png",
    gallery: [
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912761/Screenshot_2026-02-12_213910_lxusir.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912758/Screenshot_2026-02-12_214018_z4y8de.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912745/Screenshot_2026-02-12_214001_svwat8.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912730/Screenshot_2026-02-12_213845_omlozj.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912729/Screenshot_2026-02-12_213950_rmxs1h.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912719/Screenshot_2026-02-12_213924_qv6vmc.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912719/Screenshot_2026-02-12_213831_n4ucph.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770912443/Screenshot_2026-02-12_211631_aklpox.png",
    ]
  },
  {
    id: "public",
    title: "Public",
    desc: "Supporting public construction with high-quality steel detailing for homes, apartments, and other housing projects.",
    icon: Users,
    mainImage: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916149/Screenshot_2026-02-12_223841_wkz44d.png",
    gallery: [
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916322/Screenshot_2026-02-12_224039_gu5ney.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916321/Screenshot_2026-02-12_224009_hlwxoz.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916315/Screenshot_2026-02-12_224052_b7evih.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916315/Screenshot_2026-02-12_224100_erykew.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916302/Screenshot_2026-02-12_224031_knq95f.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916296/Screenshot_2026-02-12_224021_vdrlli.png",
    ]
  },
  {
    id: "commercial",
    title: "Commercial",
    desc: "Expertise in steel detailing for offices, retail spaces, and multi-use commercial buildings.",
    icon: ShoppingBag,
    mainImage: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916561/Screenshot_2026-02-12_224526_ddec6g.png",
    gallery: [
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770916767/Screenshot_2026-02-12_224717_keocpr.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770917391/Screenshot_2026-02-12_224727_uch3xx.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770917389/Screenshot_2026-02-12_224738_r2xftr.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770917567/Screenshot_2026-02-12_230213_gitvbh.png",
    ]
  },
  {
    id: "industrial",
    title: "Industrial",
    desc: "Precise detailing for factories, warehouses, and heavy industrial facilities to support complex construction needs.",
    icon: Factory,
    mainImage: "https://res.cloudinary.com/dyxijlh28/image/upload/v1770917662/Screenshot_2026-02-12_230405_tv5vww.png",
    gallery: [
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770918117/Screenshot_2026-02-12_230652_fh0k5y.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770917872/Screenshot_2026-02-12_230508_vlupoz.png",
      "https://res.cloudinary.com/dyxijlh28/image/upload/v1770735043/Screenshot_2026-02-10_200909_dsrcsl.png"
    ]
  }
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const selectedProject = selectedCategory ? projectData.find(p => p.id === selectedCategory.id) : null;

  const nextSlide = () => {
    const galleryLength = selectedProject?.gallery.length || 1;
    setCurrentIndex((prev) => (prev + 1) % galleryLength);
  };

  const prevSlide = () => {
    const galleryLength = selectedProject?.gallery.length || 1;
    setCurrentIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
  };

  return (
    <main className="min-h-screen bg-white">
      <AnimatePresence mode="wait">
        {!selectedCategory ? (
          /* --- CATEGORY GRID VIEW --- */
          <motion.section
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-32 pb-32 px-6"
          >
            <div className="max-w-7xl mx-auto">
              {/* Simple Intro */}
              {/* Header following SDS2 Badge style */}
            <section className="pt-40 pb-20 px-6">
              <div className="max-w-7xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-slate-900 mb-6">
                  Concept to Completion
                </h1>
                <div className="flex justify-center mb-10">
                  <div className="border-[1px] border-sky-400 bg-sky-50/50 px-8 py-2 rounded-full text-sky-700 font-bold uppercase tracking-[0.2em] text-sm">
                    Excellence Delivered • Steel Detailing Redefined
                  </div>
                </div>
                <p className="text-xl text-slate-500 max-w-4xl mx-auto leading-relaxed">
                  Our projects speak for themselves. At Keeves Steel, we take pride in delivering 
                  precision-driven structural steel detailing for Structural, Miscellaneous, 
                  Public, Commercial, and Industrial sectors.
                </p>
              </div>
            </section>

              {/* Category Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projectData.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                    onClick={() => {
                      setSelectedCategory(project);
                      setCurrentIndex(0);
                      window.scrollTo(0, 0);
                    }}
                  >
                    <div className="h-64 relative overflow-hidden">
                      <img 
                        src={project.mainImage} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      <div className="absolute top-6 right-6 w-14 h-14 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-2xl border border-white/50 group-hover:scale-110 transition-all duration-300">
                        <project.icon className="text-sky-600" size={28} />
                      </div>
                    </div>
                    <div className="p-10">
                      <h3 className="text-2xl font-bold text-slate-900 uppercase tracking-tight mb-4">
                        {project.title}
                      </h3>
                      <p className="text-slate-500 leading-relaxed mb-8 min-h-[80px] text-sm">
                        {project.desc}
                      </p>
                      <div className="flex items-center gap-2 text-sky-600 font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                        Explore Details 
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        ) : (
          /* --- PROJECT GALLERY VIEW --- */
          <motion.section
            key="gallery"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="pt-32 pb-32 px-6"
          >
            <div className="max-w-5xl mx-auto">
              {/* Back Button */}
              <motion.button 
                onClick={() => setSelectedCategory(null)}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 mb-12 text-slate-500 hover:text-slate-900 font-semibold uppercase text-sm tracking-wider transition-all group"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                Back to Projects
              </motion.button>

              {/* Project Header */}
              <div className="text-center mb-20">
                <div className="inline-flex items-center gap-3 bg-sky-500/10 border border-sky-500/30 px-6 py-3 rounded-full mb-6">
                  <selectedCategory.icon className="text-sky-600 w-6 h-6" />
                  <span className="font-bold uppercase tracking-wider text-sky-700 text-sm">{selectedCategory.title}</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-slate-900 mb-6">
                  {selectedCategory.title}
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                  {selectedCategory.desc}
                </p>
              </div>

              {/* Main Gallery Image */}
              <div className="relative mb-16 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-slate-100/50 bg-slate-50/50">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentIndex}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.1, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    src={selectedProject.gallery[currentIndex]}
                    alt={`${selectedCategory.title} - Image ${currentIndex + 1}`}
                    className="w-full h-[500px] md:h-[600px] object-contain p-8"
                  />
                </AnimatePresence>
                
                {/* Branding Overlay */}
               
              </div>

              {/* Gallery Controls */}
              <div className="flex flex-col lg:flex-row gap-12 items-center justify-center mb-20">
                {/* Thumbnail Dots */}
                <div className="flex gap-3 flex-wrap justify-center">
                  {selectedProject.gallery.map((_, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      whileHover={{ scale: 1.3 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-4 h-4 rounded-full transition-all ${
                        idx === currentIndex 
                          ? 'bg-sky-600 shadow-lg shadow-sky-500/50 scale-125' 
                          : 'bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                {/* Navigation Arrows */}
                <div className="flex gap-4">
                  <motion.button 
                    onClick={prevSlide}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-14 h-14 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-white transition-all flex items-center justify-center"
                  >
                    <ChevronLeft className="text-slate-700 w-6 h-6" />
                  </motion.button>
                  
                  <motion.button 
                    onClick={nextSlide}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-14 h-14 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-center pt-20 border-t border-slate-100">
                <h3 className="text-3xl font-bold uppercase tracking-tight text-slate-900 mb-6">
                  Ready for {selectedCategory.title}?
                </h3>
                <p className="text-slate-600 text-lg mb-8 max-w-xl mx-auto">
                  Our engineers deliver precision detailing that exceeds industry standards.
                </p>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white px-12 py-6 rounded-3xl font-bold uppercase tracking-[0.2em] text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  Request Quote
                </motion.button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
