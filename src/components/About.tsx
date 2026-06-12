import React from "react";
import { BookOpen, CheckCircle, Shield, Award, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header layout */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-extrabold text-xs tracking-widest uppercase bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200 inline-block mb-3 select-none">
            Our Legacy of Trust
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none mb-4">
            About Shree R.K. Coaching Centre
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="font-sans text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Nurturing young minds in Dahisar East, Mumbai since 2019 with honest guidance, structured academic regimens, and personal care.
          </p>
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
          
          {/* Left Side: Rich text description */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-sans font-bold text-2xl text-blue-950 tracking-tight leading-none">
              A Trusted and Result-Oriented Institute
            </h3>
            
            <p className="font-sans text-slate-600 leading-relaxed text-sm md:text-base font-medium">
              Established in <strong className="text-slate-900 font-bold">2019</strong>, <strong className="text-amber-700 font-bold">Shree R.K. Coaching Centre</strong> is a premier coaching institute committed to rendering quality academic mentorship. We strongly believe that every student has unique potential, which can be unlocked through systematic conceptual clarity and nurturing attention.
            </p>

            <p className="font-sans text-slate-600 leading-relaxed text-sm md:text-base font-medium">
              We provide structured teaching programs tailored for <strong className="text-slate-900 font-bold">Junior KG to 10th (SSC / CBSE / ICSE)</strong> as well as <strong className="text-slate-900 font-bold">11th & 12th Arts & Commerce (FYJC & SYJC)</strong>. Each student is guided on how to study, revise, write exams, and overcome analytical hurdles.
            </p>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900">Concept Clarity</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">We explain fundamental concepts thoroughly before proceeding to problem-solving and applications.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="h-5 w-5 text-blue-900 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900">Regular Test Series</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Weekly chapter-wise examinations combined with full-length prelim tests assess performance periodically.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="h-5 w-5 text-blue-900 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900">Rigorous Revision</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Extensive mock practices and recursive revision programs ensure curriculum content is deeply retained.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900">Personal Devotion</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Small batch sizes allow our experienced teachers to mentor and clear individual student queries.</p>
                </div>
              </div>
            </div>

            {/* Medium of Instruction and Support Badges */}
            <div className="pt-4 border-t border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">MEDIUM OF INSTRUCTION AVAILABLE:</span>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-50 text-blue-800 border border-blue-100 font-bold px-3.5 py-1.5 rounded-lg text-xs md:text-sm shadow-xs select-none">
                  🇬🇧 English Medium
                </span>
                <span className="bg-amber-50 text-amber-800 border border-amber-100 font-bold px-3.5 py-1.5 rounded-lg text-xs md:text-sm shadow-xs select-none">
                  🇮🇳 Semi-English Medium
                </span>
                <span className="bg-slate-50 text-slate-800 border border-slate-200 font-bold px-3.5 py-1.5 rounded-lg text-xs md:text-sm shadow-xs select-none">
                  🗣️ Hindi Medium
                </span>
              </div>
            </div>

          </div>

          {/* Right Side: Layered graphic visuals */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md">
              
              {/* Back ambient card */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/10 to-blue-500/10 rounded-3xl blur-2xl"></div>

              {/* Main image container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white p-2">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&h=480&q=80"
                  alt="Students focused on study at Shree R.K. Coaching Centre"
                  className="w-full h-80 object-cover rounded-xl filter saturate-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Overlay floating badge: Estd 2019 */}
              <div className="absolute -top-3 -left-3 bg-blue-900 border border-blue-800 text-white p-4 rounded-xl shadow-xl flex items-center gap-3 select-none">
                <div className="p-2 bg-blue-800 rounded-lg">
                  <Shield className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-xl font-bold font-sans">Estd. 2019</div>
                  <div className="text-[10px] text-slate-300 font-semibold tracking-wider uppercase">6+ Years of Excellence</div>
                </div>
              </div>

              {/* Overlay floating badge: Rating */}
              <div className="absolute -bottom-4 right-4 bg-white border border-slate-100 p-3.5 rounded-xl shadow-xl flex items-center gap-2.5 select-none">
                <div className="flex bg-amber-500 text-slate-950 font-black px-2 py-1 rounded-md text-xs">
                  4.9 ★
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">87 Verified Reviews</div>
                  <span className="text-[10px] text-slate-400 font-medium">Premium Google Rating</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
