import React from "react";
import { Info, FileSpreadsheet, ShieldCheck, HelpCircle, Check, Sparkles, MessageCircleCode } from "lucide-react";

export default function Form17() {
  const steps = [
    {
      title: "Detailed Paperwork Assessment",
      desc: "Our senior educators review Leaving Certificates (LC), marksheets, caste credentials, and address proofs to ensure error-free documentation."
    },
    {
      title: "Accurate Form Submission Support",
      desc: "Get full navigation guidelines and server steps on how to fill out the online private candidate Form 17 on the official MSBSHSE portal."
    },
    {
      title: "Strategic Subject Selections",
      desc: "We help students select high-scoring combination subjects (languages, optional commerce lines, environmental papers) based on their career goals."
    },
    {
      title: "Data Verification & Validation",
      desc: "We double-check key fields including spelled names, date of birth, photo backgrounds, and subject codes to completely avoid registration rejections."
    },
    {
      title: "Final School Integration Support",
      desc: "Detailed guidelines about contact timings, fees, and submitting printed forms along with original files to authorized focal centers/schools."
    }
  ];

  return (
    <section id="form17" className="py-20 bg-blue-950 text-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
      <div className="absolute -left-20 top-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-300 font-extrabold text-xs tracking-widest uppercase bg-amber-500/20 px-3.5 py-1.5 rounded-full border border-amber-500/30 inline-block mb-3 select-none">
            Maharashtra Board Private Candidates
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight leading-none mb-4">
            Official Form 17 Support & Guidance
          </h2>
          <div className="h-1.5 w-24 bg-amber-400 mx-auto rounded-full mb-4"></div>
          <p className="font-sans text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
            Appear privately for your <strong className="text-white font-bold">SSC (10th)</strong> and <strong className="text-white font-bold">HSC (12th Arts & Commerce)</strong> exams with our verified registration tutoring.
          </p>
        </div>

        {/* Content Split structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: Explanatory timelines */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
              <h3 className="font-sans font-bold text-xl text-amber-400 tracking-tight leading-none mb-4 flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5" />
                <span>Private Candidates Registration Steps</span>
              </h3>
              
              <p className="text-slate-300 font-medium text-sm leading-relaxed mb-6">
                Maharashtra State Board allows students who discontinued formal schooling to appear privately for Board Exams via <strong className="text-white">Form 17</strong>. Shree R.K. Coaching Centre provides exhaustive registration support to guarantee clear passes and seamless registration.
              </p>

              {/* Timeline layout */}
              <div className="space-y-6">
                {steps.map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-start relative group">
                    {/* Circle counter */}
                    <div className="w-8 h-8 rounded-full bg-slate-800 text-amber-400 border border-slate-700 font-black text-sm flex items-center justify-center flex-shrink-0 relative z-10 select-none group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-base text-white">{step.title}</h4>
                      <p className="font-sans text-xs sm:text-sm text-slate-400 font-medium mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: Strict Board Alert box and direct CTA */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Warning alerts */}
            <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/20 border border-amber-500/40 p-6 rounded-2xl select-none">
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-amber-500/20 rounded-xl">
                  <Info className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-sans font-black text-sm sm:text-base text-amber-300 uppercase tracking-wider">
                    CRITICAL BOARD RULE NOTICE
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-slate-200 font-semibold leading-relaxed mt-2">
                    As per formal Maharashtra State Board (MSBSHSE) guidelines, private Form 17 submissions are ultimately validated and registered <strong className="text-white underline">ONLY through authorized schools or junior colleges</strong>.
                  </p>
                  <p className="font-sans text-xs text-slate-300 font-medium leading-relaxed mt-2.5">
                    No third-party coaching class can submit Form 17 independently on behalf of students. We furnish genuine guidance, accurate portals, correct document drafts, and subject codes so that your final school-level submission goes perfectly.
                  </p>
                </div>
              </div>
            </div>

            {/* Assistance box */}
            <div className="bg-slate-950/75 p-6 rounded-2xl border border-slate-800 text-center">
              <h4 className="font-sans font-bold text-lg text-white mb-2">Need Form 17 Submission Help?</h4>
              <p className="font-sans text-xs text-slate-400 font-medium mb-6 leading-normal">
                Avoid form cancellations, mismatched subjects, or missing photo backgrounds. Discuss deadlines with our senior administrators today.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  id="form17-cta-phone"
                  href="tel:08652292021"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Discuss Your Profile</span>
                </a>
                <a
                  id="form17-cta-whatsapp"
                  href="https://wa.me/918652292021?text=Hi%20Shree%20R.K.%20Coaching%20Centre,%20I%20need%20assistance%20regarding%20Form%2017%20registration%20for%20Board%20Exam."
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <MessageCircleCode className="h-4 w-4" />
                  <span>WhatsApp Form Queries</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
