import React from "react";
import {
  GraduationCap,
  UsersRound,
  ClipboardCheck,
  BookOpen,
  HelpCircle,
  Coins,
  Rocket,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <GraduationCap className="h-6 w-6 text-amber-500" />,
      title: "Experienced & Qualified Faculty",
      desc: "Our board-certified, skilled educators are experts in explaining complex topics simply and guide pupils to stellar scores.",
    },
    {
      icon: <UsersRound className="h-6 w-6 text-blue-900" />,
      title: "Small Batch Sizes & Care",
      desc: "Limited intake per batch protects student density, enabling individual monitoring and customizable counseling.",
    },
    {
      icon: <ClipboardCheck className="h-6 w-6 text-blue-900" />,
      title: "Weekly Test Series & Exams",
      desc: "Chapter tests, quarterly mock exams, and test feedback reports align students with board examiners' expectations.",
    },
    {
      icon: <BookOpen className="h-6 w-6 text-amber-500" />,
      title: "Premium Study Material",
      desc: "Topic-wise simplified synopsis notes, worksheets, and question banks formulated specifically to optimize study schedules.",
    },
    {
      icon: <HelpCircle className="h-6 w-6 text-amber-500" />,
      title: "Dedicated Doubt Solving",
      desc: "Specialized, individual query sessions are kept after lectures, ensuring no student goes home with unresolved doubts.",
    },
    {
      icon: <Coins className="h-6 w-6 text-blue-900" />,
      title: "Affordable Fee Structures",
      desc: "Get access to top-tier private mentoring frameworks with fair, honest fee plans and flexible installment setups.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-900 font-extrabold text-xs tracking-widest uppercase bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200 inline-block mb-3 select-none">
            Why Choose Shree R.K. Coaching?
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none mb-4">
            Custom-Built Systems for Academic Glory
          </h2>
          <div className="h-1.5 w-24 bg-blue-900 mx-auto rounded-full mb-4"></div>
          <p className="font-sans text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            We provide structured tools, experienced mentors, and an environment optimized to secure outstanding academic outcomes.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:shadow-md hover:border-slate-200 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-amber-50 transition-all">
                  {feature.icon}
                </div>
                <h3 className="font-sans font-bold text-lg text-slate-900 tracking-tight mb-2.5">
                  {feature.title}
                </h3>
                <p className="font-sans text-slate-600 text-sm font-medium leading-relaxed mb-4">
                  {feature.desc}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-50 flex items-center text-xs font-bold text-blue-900 group-hover:text-amber-600 transition-colors">
                <span>Excellence Guaranteed</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}

          {/* Featured August Mission Block - Full CTA Focus Card */}
          <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 rounded-3xl p-8 lg:p-10 border border-amber-500/30 shadow-xl overflow-hidden relative group mt-4">
            {/* Ambient Background decoration */}
            <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl group-hover:translate-x-10 transition-transform duration-700"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 font-extrabold px-3 py-1.5 rounded-full text-xs border border-amber-500/30 mb-4 select-none">
                  <Rocket className="h-3.5 w-3.5 animate-pulse" />
                  <span>OUR CORE ACADEMIC SPEEDWAY</span>
                </div>
                
                <h3 className="font-sans font-black text-2xl sm:text-3xl text-white tracking-tight leading-none mb-3">
                  Our Famous <span className="text-amber-400">"August Mission"</span> Portions Strategy
                </h3>
                
                <p className="font-sans text-slate-300 text-sm sm:text-base font-medium leading-relaxed max-w-3xl">
                  Unlike traditional coaching models that drag syllabus completion until November, we follow a highly structured approach with our famous <strong className="text-white font-bold">"August Mission"</strong>. All syllabus portions from leading classes are thoroughly completed by <strong className="text-amber-400 font-bold">August</strong>, paving the way for months of intensive chapter-wise tests, revisions, and exam-focused preliminary practices.
                </p>

                {/* Milestones bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-900 text-amber-400 font-black flex items-center justify-center text-sm border border-amber-500/40">1</span>
                    <span className="text-white font-bold text-xs sm:text-sm">Portions Done by August</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-900 text-amber-400 font-black flex items-center justify-center text-sm border border-amber-500/40">2</span>
                    <span className="text-white font-bold text-xs sm:text-sm">Sep-Oct Comprehensive Tests</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-900 text-amber-400 font-black flex items-center justify-center text-sm border border-amber-500/40">3</span>
                    <span className="text-white font-bold text-xs sm:text-sm">Nov-Jan Board Preliminary Mock</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-center">
                <a
                  id="features-august-cta"
                  href="tel:08652292021"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-base px-8 py-4 rounded-xl shadow-lg transition-all duration-300 flex items-center gap-3 w-fit"
                >
                  <span>Enquire for Batches</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
