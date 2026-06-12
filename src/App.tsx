/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Courses from "./components/Courses";
import Form17 from "./components/Form17";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Phone, MessageSquare, ArrowUp, GraduationCap } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor viewport scrolling for Back-to-Top and highlighting section headers
  useEffect(() => {
    const handleScroll = () => {
      // 1. Back to top visibility
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // 2. Simple active section tracker for active header indicators
      const sections = ["home", "about", "features", "courses", "form17", "reviews", "gallery", "contact"];
      const scrollPosition = window.scrollY + 250;

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased flex flex-col justify-between selection:bg-amber-100 selection:text-amber-900">
      
      {/* Structural Header Navigation */}
      <Header onNavigate={(id) => setActiveSection(id)} />

      {/* Main Single-View Scrolling Sections Segment */}
      <main className="flex-grow">
        
        {/* Home Base */}
        <Hero />

        {/* Legacy story */}
        <About />

        {/* Dynamic systems, including August Mission Strategy */}
        <WhyChooseUs />

        {/* Classes & programs */}
        <Courses />

        {/* Private Student Guidance (Board Guidelines) */}
        <Form17 />

        {/* Customer Wall of Ratings */}
        <Testimonials />

        {/* Photographic portfolio */}
        <Gallery />

        {/* Interactive Leads Form and Maps contact coordinates */}
        <Contact />

      </main>

      {/* Footer corporate listings */}
      <Footer />

      {/* Floating Call & WhatsApp conversion magnets for mobile viewports */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 select-none">
        
        {/* Back-to-top button */}
        {showScrollTop && (
          <button
            id="floating-scroll-top-btn"
            onClick={handleScrollToTop}
            className="p-3 bg-white hover:bg-slate-50 text-slate-800 rounded-full shadow-xl border border-slate-200 transition-all hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center"
            title="Scroll back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        {/* Phone Instant Call Action Widget */}
        <a
          id="floating-call-widget"
          href="tel:08652292021"
          className="p-4 bg-blue-900 hover:bg-blue-950 text-white rounded-full shadow-2xl transition-all hover:scale-108 active:scale-95 flex items-center justify-center group relative border border-blue-800"
          title="Call Admission Hotline"
        >
          <Phone className="h-5.5 w-5.5" />
          {/* Label that shows on desktop hover */}
          <span className="absolute right-[115%] bg-blue-900 text-white text-xs font-black px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap shadow-md transition-opacity">
            Call Office: 08652292021
          </span>
        </a>

        {/* WhatsApp Instant Enquire Widget */}
        <a
          id="floating-whatsapp-widget"
          href="https://wa.me/918652292021?text=Hi%20Shree%20R.K.%20Coaching%20Centre,%20I'm%20interested%20in%20obtaining%20information%20for%20admissions."
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
          className="p-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-2xl transition-all hover:scale-108 active:scale-95 flex items-center justify-center group relative border border-emerald-500"
          title="WhatsApp Chat Support"
        >
          <MessageSquare className="h-5.5 w-5.5" />
          <span className="absolute right-[115%] bg-emerald-600 text-white text-xs font-black px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap shadow-md transition-opacity">
            WhatsApp Admissions (08652292021)
          </span>
        </a>

      </div>

    </div>
  );
}
