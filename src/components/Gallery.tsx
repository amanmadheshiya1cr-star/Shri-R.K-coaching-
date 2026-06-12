import React, { useState } from "react";
import { Eye, Image, Flame, Users, BookMarked, HelpCircle } from "lucide-react";

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<"all" | "classroom" | "activities">("all");

  const galleryItems = [
    {
      id: 1,
      category: "classroom",
      title: "Classroom Environment",
      desc: "Neat, spacious, and disciplined workspace equipped with comfortable arrangements focusing on absolute concentration.",
      image: "https://images.unsplash.com/photo-1544717297-fa15c3502866?auto=format&fit=crop&w=700&h=480&q=80",
      tag: "Study Space"
    },
    {
      id: 2,
      category: "classroom",
      title: "Focused Learning Sessions",
      desc: "Strategic lectures delivered with board explanations, structured modules, and regular textbook note revisions.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&h=480&q=80",
      tag: "Concept Clarity"
    },
    {
      id: 3,
      category: "activities",
      title: "Personalized Student Support",
      desc: "One-on-one doubt cleaning after teaching hours, ensuring personalized queries are completely resolved.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&h=480&q=80",
      tag: "Doubt Clearing"
    },
    {
      id: 4,
      category: "activities",
      title: "Interactive Coaching Activities",
      desc: "Engaging group review projects, educational milestone events, and exam preparation checklists.",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=700&h=480&q=80",
      tag: "Mock Exams"
    }
  ];

  const filteredItems = galleryItems.filter((item) => {
    if (activeTab === "all") return true;
    return item.category === activeTab;
  });

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-blue-900 font-extrabold text-xs tracking-widest uppercase bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200 inline-block mb-3 select-none">
            Coaching Footprints
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none mb-4">
            A Glimpse of Shree R.K. Coaching
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="font-sans text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            See our classroom environments, active coaching routines, dedicated study groups, and mentoring activities.
          </p>
        </div>

        {/* Gallery Tab Filters */}
        <div className="flex justify-center mb-10 select-none">
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              id="gallery-tab-all"
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              Show All Photos
            </button>
            <button
              id="gallery-tab-classroom"
              onClick={() => setActiveTab("classroom")}
              className={`px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === "classroom" ? "bg-white text-blue-900 shadow-xs" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              Classroom & Learning
            </button>
            <button
              id="gallery-tab-activities"
              onClick={() => setActiveTab("activities")}
              className={`px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === "activities" ? "bg-white text-blue-900 shadow-xs" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              Activities & Support
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Image box with overlay */}
              <div className="relative overflow-hidden aspect-video sm:aspect-square md:aspect-[4/3] bg-slate-100 select-none">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104 saturate-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Overlay elements */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-xs p-3 rounded-full text-blue-950 shadow-md">
                    <Eye className="h-5 w-5" />
                  </div>
                </div>

                {/* Corner Category Tag */}
                <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white font-black text-[9px] uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
                  {item.tag}
                </span>
              </div>

              {/* Text Area */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-sans font-bold text-sm sm:text-base text-slate-900 tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 font-medium leading-relaxed mt-2.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
