import React from "react";
import { Phone, MessageSquare, ShieldCheck, Award, Users, Star } from "lucide-react";
import Logo from "./Logo";

export default function Hero() {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white pt-12 pb-20 md:py-24">
      {/* Dynamic Background Overlays */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
      <div className="absolute left-10 bottom-10 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 font-semibold px-4 py-2 rounded-full text-xs md:text-sm border border-amber-500/30 w-fit mb-6 shadow-sm select-none">
              <ShieldCheck className="h-4 w-4" />
              <span>Trusted Coaching Institute in Dahisar East Since 2019</span>
            </div>

            <h1 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white mb-6">
              Empowering Students with <span className="text-amber-400">Concept Clarity</span> and <span className="text-blue-300">Success-Driven</span> Coaching
            </h1>

            <p className="font-sans text-base md:text-lg text-slate-300 font-medium leading-relaxed mb-8 max-w-2xl">
              At Shree R.K. Coaching Centre, we deliver structured excellence from <strong className="text-white font-bold">Junior KG to 10th (SSC, CBSE, ICSE)</strong> and <strong className="text-white font-bold">11th–12th Arts & Commerce (FYJC & SYJC)</strong> with regular diagnostic testing, personalized doubt-resolution, and dedicated study materials.
            </p>

            {/* Main call-to-actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <a
                id="hero-cta-call-main"
                href="tel:08652292021"
                className="inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-base px-8 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-amber-500/10 hover:transform hover:-translate-y-0.5"
              >
                <Phone className="h-5 w-5" />
                <span>Call Now (08652292021)</span>
              </a>
              <a
                id="hero-cta-whatsapp-main"
                href="https://wa.me/918652292021?text=Hi%20Shree%20R.K.%20Coaching%20Centre,%20I'm%20interested%20in%20enquiring%20about%20admissions."
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base px-8 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-emerald-600/10 hover:transform hover:-translate-y-0.5"
              >
                <MessageSquare className="h-5 w-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Direct Helpline Buttons */}
            <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 p-4 rounded-xl mb-8 max-w-xl">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Speak directly with our directors:</span>
              <div className="flex flex-wrap gap-2.5">
                <a
                  id="hero-phone-bt-1"
                  href="tel:08652292021"
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white hover:text-amber-400 font-bold text-sm px-4 py-2.5 rounded-lg border border-slate-700 transition-all"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-500" />
                  <span>08652292021</span>
                </a>
                <a
                  id="hero-phone-bt-2"
                  href="tel:9167731874"
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white hover:text-amber-400 font-bold text-sm px-4 py-2.5 rounded-lg border border-slate-700 transition-all"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-500" />
                  <span>9167731874</span>
                </a>
                <a
                  id="hero-phone-bt-3"
                  href="tel:9833705978"
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white hover:text-amber-400 font-bold text-sm px-4 py-2.5 rounded-lg border border-slate-700 transition-all"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-500" />
                  <span>9833705978</span>
                </a>
              </div>
            </div>

            {/* Small Quick Stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6 max-w-xl">
              <div className="text-center sm:text-left select-none">
                <div className="text-xl sm:text-2xl font-black text-amber-400">4.9 ★</div>
                <div className="text-xs text-slate-400 font-semibold mt-0.5">87+ Google Reviews</div>
              </div>
              <div className="text-center sm:text-left select-none border-x border-slate-800 px-4">
                <div className="text-xl sm:text-2xl font-black text-white">2019</div>
                <div className="text-xs text-slate-400 font-semibold mt-0.5">Established & Trusted</div>
              </div>
              <div className="text-center sm:text-left select-none">
                <div className="text-xl sm:text-2xl font-black text-blue-300">Portions</div>
                <div className="text-xs text-slate-400 font-semibold mt-0.5">Finished by August</div>
              </div>
            </div>
          </div>

          {/* Right Visual block containing Logo emblem and a neat decorative graphic stack */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-sm sm:max-w-md bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-blue-500/10 opacity-60"></div>
              
              {/* Giant high fidelity Logo integration */}
              <Logo variant="full" size={144} className="relative z-10 text-white" />
              
              {/* Integrated styled classroom graphic card inside the hero mockup */}
              <div className="mt-8 relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&h=350&q=80"
                  alt="Shri R.K. Coaching Centre Classroom Atmosphere"
                  className="w-full h-44 object-cover object-center filter saturate-105 transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 bg-slate-900">
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
                    <Stars />
                    <span>Nurturing Conceptual Clarity</span>
                  </div>
                  <p className="text-slate-300 text-xs font-medium">
                    Our dedicated Dahisar East classroom environment is equipped for highly interactive and result-oriented mentoring.
                  </p>
                </div>
              </div>
            </div>

            {/* Glowing floating visual anchors */}
            <div className="absolute -top-4 -right-4 bg-amber-500 text-slate-950 font-black p-3.5 rounded-full shadow-lg border border-amber-600 hidden sm:flex flex-col items-center justify-center text-center w-16 h-16 animate-bounce text-xs select-none">
              <Award className="h-4 w-4 mb-0.5" />
              <span>100%</span>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-blue-900 text-white font-bold px-4 py-2.5 rounded-2xl shadow-xl border border-blue-800 hidden sm:flex items-center gap-2 text-xs select-none">
              <Users className="h-4 w-4 text-amber-400" />
              <span>Diagnostic Test Series</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Simple internal stars indicator
function Stars() {
  return (
    <div className="flex text-amber-400">
      <Star className="h-3 w-3 fill-amber-400" />
      <Star className="h-3 w-3 fill-amber-400" />
      <Star className="h-3 w-3 fill-amber-400" />
    </div>
  );
}
