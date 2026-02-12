import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Projects', href: '/projects' },
   
  ];

  return (
    <nav className="fixed top-0 w-full z-[999] bg-white border-b border-slate-100 shadow-sm py-3 transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        
        {/* LOGO - Now on white background */}
        <div className="flex items-center">
          <a href="/" className="block">
            <img 
              src="https://res.cloudinary.com/dyxijlh28/image/upload/v1770906886/WhatsApp_Image_2026-02-10_at_10.03.36_PM_xixlpu.jpg" 
              alt="Keeves Steel" 
              className="h-10 lg:h-12 w-auto object-contain"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/200x60?text=KEEVES+STEEL'; }}
            />
          </a>
        </div>

        {/* DESKTOP LINKS - Slate text for contrast */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8 text-[13px] font-bold uppercase tracking-[0.2em]">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-700 hover:text-[#005bc4] transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          {/* Brand Blue Button matching logo */}
          <button className="px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 active:scale-95 bg-[#005bc4] text-white hover:bg-slate-900 shadow-lg shadow-blue-900/10">
            Contact Us
          </button>
        </div>

        {/* MOBILE TOGGLE */}
        <button 
          className="lg:hidden p-2 text-slate-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6 items-center text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-bold text-slate-800 uppercase tracking-widest hover:text-[#005bc4]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full max-w-xs bg-[#005bc4] text-white py-4 rounded-full font-bold uppercase tracking-widest shadow-md">
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;