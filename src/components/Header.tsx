import React, { useState } from "react";
import Logo from "./Logo";
import { Phone, MessageSquare, Menu, X, Landmark, GraduationCap } from "lucide-react";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Quick helper to scroll to a section
  const scrollTo = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Why Choose Us", id: "features" },
    { label: "Our Courses", id: "courses" },
    { label: "Form 17 Guidance", id: "form17" },
    { label: "Wall of Trust", id: "reviews" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact & Enquiry", id: "contact" },
  ];

  return (
    <header id="header-section" className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
      {/* Top Banner for direct contacts */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-1.5 font-medium tracking-wide">
            <GraduationCap className="h-3.5 w-3.5 text-amber-500" />
            <span>Trusted Dahisar East Coaching Institute since 2019 • SSC, CBSE, ICSE, Arts & Commerce</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="text-slate-400">Direct Helpline:</span>
            <a
              id="header-top-call-1"
              href="tel:08652292021"
              className="hover:text-amber-400 font-semibold transition-colors flex items-center gap-1"
            >
              <Phone className="h-3 w-3 text-amber-500" /> 08652292021
            </a>
            <a
              id="header-top-call-2"
              href="tel:9167731874"
              className="hover:text-amber-400 font-semibold transition-colors flex items-center gap-1"
            >
              <Phone className="h-3 w-3 text-amber-500" /> 9167731874
            </a>
            <a
              id="header-top-call-3"
              href="tel:9833705978"
              className="hover:text-amber-400 font-semibold transition-colors flex items-center gap-1"
            >
              <Phone className="h-3 w-3 text-amber-500" /> 9833705978
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          <a
            id="header-logo-click"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("home");
            }}
            className="flex-shrink-0 cursor-pointer"
          >
            <Logo variant="horizontal" size={44} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center xl:gap-6 gap-4">
            {navLinks.map((link) => (
              <button
                id={`nav-desktop-${link.id}`}
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-slate-700 hover:text-amber-600 font-medium text-sm transition-colors cursor-pointer py-1 border-b-2 border-transparent hover:border-amber-500"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Buttons - Contact Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="header-cta-call"
              href="tel:08652292021"
              className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-950 text-white font-semibold text-xs md:text-sm px-4 py-2 rounded-lg transition-transform hover:scale-102 shadow-sm"
            >
              <Phone className="h-4 w-4" />
              <span>Call Board</span>
            </a>
            <a
              id="header-cta-whatsapp"
              href="https://wa.me/918652292021?text=Hi%20Shree%20R.K.%20Coaching%20Centre,%20I'm%20interested%20in%20enquiring%20about%20coaching%20for%20my%20child."
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs md:text-sm px-4 py-2 rounded-lg transition-transform hover:scale-102 shadow-sm"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              id="mobile-drawer-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-amber-600 focus:outline-none p-2 rounded-md hover:bg-slate-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-[100%] left-0 w-full bg-white border-b border-slate-200 shadow-xl z-40 transition-all duration-300">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                id={`nav-mobile-${link.id}`}
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-800 hover:bg-amber-50 hover:text-amber-700 font-semibold transition-all text-base"
              >
                {link.label}
              </button>
            ))}
            
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <span className="text-xs text-slate-500 font-bold px-3 uppercase tracking-wider">Quick Connect</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 px-3">
                <a
                  id="header-mobile-cta-call-1"
                  href="tel:08652292021"
                  className="flex items-center justify-center gap-2 bg-blue-900 text-white py-3 rounded-lg font-bold text-sm hover:bg-blue-950 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call 08652292021</span>
                </a>
                <a
                  id="header-mobile-cta-call-2"
                  href="tel:9167731874"
                  className="flex items-center justify-center gap-2 bg-slate-800 text-white py-3 rounded-lg font-bold text-sm hover:bg-slate-900 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call 9167731874</span>
                </a>
                <a
                  id="header-mobile-cta-whatsapp"
                  href="https://wa.me/918652292021?text=Hi%20Shree%20R.K.%20Coaching%20Centre,%20I'm%20interested%20in%20enquiring%20about%20coaching."
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="sm:col-span-2 flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-emerald-700 transition-colors"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Enquire</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
