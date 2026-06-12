import React from "react";
import Logo from "./Logo";
import { Phone, Mail, MapPin, Youtube, ExternalLink, GraduationCap, ShieldCheck } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core directory grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Col 1: Corporate summaries and Logo branding */}
          <div className="col-span-1 md:col-span-4 space-y-5">
            <div className="bg-white p-2.5 rounded-xl inline-block shadow-sm">
              <Logo variant="horizontal" size={38} />
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed">
              Shree R.K. Coaching Centre is a top-performing, result-oriented tutoring institute in Dahisar East, Mumbai. Providing sincere coaching, comprehensive test series, and personalized revision programs since 2019.
            </p>
            <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold select-none">
              <ShieldCheck className="h-4 w-4 text-amber-500" />
              <span>Registered private tutoring, ISO 9001:2015 principles.</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="col-span-1 md:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-widest border-b border-slate-900 pb-2">
              Institute Navigation
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home Base", id: "home" },
                { label: "About Our Story", id: "about" },
                { label: "Key Advantages", id: "features" },
                { label: "Our Classes", id: "courses" },
                { label: "Form 17 Portal", id: "form17" },
                { label: "Wall of Trust", id: "reviews" },
                { label: "Coaching Gallery", id: "gallery" },
                { label: "Connect Enquiry", id: "contact" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    id={`footer-link-${link.id}`}
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(link.id, e)}
                    className="text-slate-400 hover:text-amber-400 text-sm font-semibold transition-colors flex items-center gap-1"
                  >
                    <span>•</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Accurate Contact Coordinate list */}
          <div className="col-span-1 md:col-span-5 space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-widest border-b border-slate-900 pb-2">
              Admissions Contacts
            </h4>
            <ul className="space-y-3.5">
              
              {/* Address */}
              <li className="flex gap-2 items-start text-xs sm:text-sm">
                <MapPin className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-normal font-semibold">
                  Building No. 1, Jankalyan SRA Building, B/4, Near Sardar Vallabh Bhai Patel School, Near N Rose and Northern Height Building, Mumans, Shanti Nagar, Dahisar East, Mumbai, Maharashtra 400068
                </span>
              </li>

              {/* Numbers */}
              <li className="flex gap-2 items-start text-xs sm:text-sm">
                <Phone className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a id="footer-b-phone-1" href="tel:08652292021" className="text-slate-300 hover:text-white font-bold transition-colors">
                    08652292021
                  </a>
                  <a id="footer-b-phone-2" href="tel:9167731874" className="text-slate-300 hover:text-white font-bold transition-colors">
                    9167731874
                  </a>
                  <a id="footer-b-phone-3" href="tel:9833705978" className="text-slate-300 hover:text-white font-bold transition-colors">
                    9833705978
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex gap-2 items-center text-xs sm:text-sm">
                <Mail className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <a
                  id="footer-b-email"
                  href="mailto:shreerkcoachingcentre@gmail.com"
                  className="text-slate-400 hover:text-white transition-colors font-bold underline break-all"
                >
                  shreerkcoachingcentre@gmail.com
                </a>
              </li>

              {/* YouTube Channel link */}
              <li className="pt-3 border-t border-slate-900">
                <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Subscribe to our YouTube Channel:</span>
                <a
                  id="footer-youtube-link"
                  href="https://youtube.com/@r.k.coachingcentre-b9r?si=PZBVqjQeDVvgxQ-l"
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center gap-2 bg-rose-700/25 border border-rose-600/35 hover:bg-rose-700 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-lg transition-colors"
                >
                  <Youtube className="h-3.5 w-3.5 text-rose-500 fill-rose-500 group-hover:text-white" />
                  <span>@r.k.coachingcentre-b9r</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom copyright list */}
        <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center select-none text-xs text-slate-500 font-semibold font-sans">
          <div>
            &copy; {currentYear} Shree R.K. Coaching Centre (SRKCC). All Rights Reserved.
          </div>
          <div className="flex gap-4">
            <a
              id="footer-nav-maps-corner"
              href="https://maps.app.goo.gl/wY8ZQtJunaWzEQyc8?g_st=ac"
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="hover:text-white transition-colors"
            >
              Google Maps Location App
            </a>
            <span>•</span>
            <span className="text-amber-500">Minds Empowered, Futures Shaped</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
