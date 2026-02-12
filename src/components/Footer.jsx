import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Logo */}
          <div className="flex flex-col gap-6">
            <div className="bg-white p-3 rounded-xl w-fit">
              <img 
                src="https://res.cloudinary.com/dyxijlh28/image/upload/v1770906886/WhatsApp_Image_2026-02-10_at_10.03.36_PM_xixlpu.jpg" 
                alt="Keeves Steel" 
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leading the industry in SDS2 certified steel detailing and connection engineering. Precision in every joint, perfection in every project.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[#005bc4] transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[#005bc4] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[#005bc4] transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Navigation</h4>
            <ul className="flex flex-col gap-4 text-slate-400 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              
              <li><a href="/projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Services</h4>
            <ul className="flex flex-col gap-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Structural Detailing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Connection Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Miscellaneous Steel</a></li>
              <li><a href="#" className="hover:text-white transition-colors">BOM Generation</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Contact</h4>
            <ul className="flex flex-col gap-4 text-slate-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#005bc4] shrink-0" size={18} />
                <span>123 Steel Plaza, Engineering District,<br />Texas, USA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#005bc4] shrink-0" size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#005bc4] shrink-0" size={18} />
                <span>contact@keevessteel.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs font-medium uppercase tracking-[0.2em]">
          <p>© {currentYear} KEEVES STEEL. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;