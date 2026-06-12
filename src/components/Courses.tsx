import React, { useState } from "react";
import { BookOpen, GraduationCap, ChevronRight, Check, Sparkles, Languages } from "lucide-react";

export default function Courses() {
  const [selectedMedium, setSelectedMedium] = useState<"all" | "english" | "semi" | "hindi">("all");

  const courses = [
    {
      id: "jkg",
      title: "Junior KG (Pre-Primary)",
      subtitle: "Academic Foundation Program",
      ageRange: "Ages 3 to 5",
      mediums: ["english"],
      desc: "Warm and caring pre-school preparation focusing on conceptual fundamentals, alphabets, simple numeracy, motor-skills progress, and friendly conversational English.",
      subjects: ["English Literacy", "Elementary Arithmetic", "Motor Skill Play", "Basic Manners & EVS"],
      accent: "from-pink-500 to-rose-600",
      bgSubtle: "bg-rose-50/50",
      borderAccent: "border-rose-100",
      tag: "Soft Care"
    },
    {
      id: "primary",
      title: "Primary School (1st to 5th)",
      subtitle: "Fundamental Concept Development",
      ageRange: "Classes I to V",
      mediums: ["english", "semi"],
      desc: "Systematic nurturing of mathematical numeracy, reading comprehension, and science interest. Perfect homework guidance and weekly basic tests.",
      subjects: ["Mathematics", "General Science (EVS)", "English Grammar & Writing", "Hindi & Marathi Languages"],
      accent: "from-sky-500 to-blue-600",
      bgSubtle: "bg-sky-50/50",
      borderAccent: "border-sky-100",
      tag: "Core Basics"
    },
    {
      id: "secondary",
      title: "Classes 6th to 10th (SSC / CBSE / ICSE)",
      subtitle: "High-Achievement Board Preparation",
      ageRange: "Classes VI to X (Secondary)",
      mediums: ["english", "semi", "hindi"],
      desc: "Intensive conceptually clear teaching mapped strictly with Board guidelines. Full mock series and diagnostic tests, plus our elite August Mission portion completion.",
      subjects: [
        "Algebra & Geometry",
        "Physics, Chemistry & Biology",
        "History, Civics & Geography",
        "Languages (English, Hindi, Marathi, Sanskrit)"
      ],
      accent: "from-amber-500 to-orange-600",
      bgSubtle: "bg-amber-50/50",
      borderAccent: "border-amber-100",
      tag: "Board Strategy"
    },
    {
      id: "commerce",
      title: "11th & 12th Commerce (FYJC & SYJC)",
      subtitle: "Professional Commerce Foundation",
      ageRange: "Maharashtra Junior College Board",
      mediums: ["english"],
      desc: "Robust conceptual coaching in accountancy principles and corporate business models. Perfect formulas mapping and full prelim mock practices for high scores.",
      subjects: [
        "Book Keeping & Accountancy",
        "Economics",
        "Organisation of Commerce & Mgmt (OCM)",
        "Secretarial Practice (SP) / Mathematics",
        "English & IT Support"
      ],
      accent: "from-emerald-500 to-teal-600",
      bgSubtle: "bg-emerald-50/50",
      borderAccent: "border-emerald-100",
      tag: "Career Ready"
    },
    {
      id: "arts",
      title: "11th & 12th Arts (FYJC & SYJC)",
      subtitle: "Humanities & Social Sciences Excellence",
      ageRange: "HSC Maharashtra Board",
      mediums: ["english"],
      desc: "Exhaustive revision of humanities curriculums, structured essay-answer formats, maps, timeline analyses, and dedicated subject doubt solving.",
      subjects: ["History", "Geography", "Political Science", "Economics", "Sociology & English"],
      accent: "from-indigo-500 to-purple-600",
      bgSubtle: "bg-indigo-50/50",
      borderAccent: "border-indigo-100",
      tag: "Humanities Core"
    }
  ];

  // Filter based on instruction medium
  const filteredCourses = courses.filter((course) => {
    if (selectedMedium === "all") return true;
    return course.mediums.includes(selectedMedium);
  });

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-blue-900 font-extrabold text-xs tracking-widest uppercase bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200 inline-block mb-3 select-none">
            Our Curated Class Offerings
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none mb-4">
            Structured Classroom Courses
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="font-sans text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Choose from pre-primary, primary, board secondary classes, or specialized arts & commerce junior college branches.
          </p>
        </div>

        {/* Medium Filter buttons */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 select-none">
          <button
            id="filter-medium-all"
            onClick={() => setSelectedMedium("all")}
            className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm border transition-all ${
              selectedMedium === "all"
                ? "bg-slate-900 text-white border-slate-950 shadow-md"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            All Courses
          </button>
          <button
            id="filter-medium-english"
            onClick={() => setSelectedMedium("english")}
            className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm border transition-all flex items-center gap-1.5 ${
              selectedMedium === "english"
                ? "bg-blue-900 text-white border-blue-950 shadow-md"
                : "bg-white text-blue-900 border-slate-200 hover:bg-blue-50"
            }`}
          >
            <Languages className="h-4 w-4" />
            <span>English Medium</span>
          </button>
          <button
            id="filter-medium-semi"
            onClick={() => setSelectedMedium("semi")}
            className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm border transition-all flex items-center gap-1.5 ${
              selectedMedium === "semi"
                ? "bg-amber-600 text-white border-amber-700 shadow-md"
                : "bg-white text-amber-900 border-slate-200 hover:bg-amber-50"
            }`}
          >
            <Languages className="h-4 w-4" />
            <span>Semi-English Medium</span>
          </button>
          <button
            id="filter-medium-hindi"
            onClick={() => setSelectedMedium("hindi")}
            className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm border transition-all flex items-center gap-1.5 ${
              selectedMedium === "hindi"
                ? "bg-rose-800 text-white border-rose-900 shadow-md"
                : "bg-white text-rose-900 border-slate-200 hover:bg-rose-50"
            }`}
          >
            <Languages className="h-4 w-4" />
            <span>Hindi Medium Only</span>
          </button>
        </div>

        {/* Grid Courses */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className={`rounded-2xl border ${course.borderAccent} ${course.bgSubtle} p-6 sm:p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group relative overflow-hidden`}
            >
              <div>
                {/* Header elements */}
                <div className="flex justify-between items-start gap-2 mb-4">
                  <span className={`bg-gradient-to-r ${course.accent} text-white font-black text-[10px] tracking-wider uppercase px-2.5 py-1 rounded`}>
                    {course.tag}
                  </span>
                  <span className="text-xs font-bold text-slate-400 font-mono">{course.ageRange}</span>
                </div>

                <h3 className="font-sans font-black text-xl text-slate-900 tracking-tight leading-snug group-hover:text-blue-900 transition-colors">
                  {course.title}
                </h3>
                <h4 className="font-sans font-bold text-xs text-amber-600 tracking-wide uppercase mt-1">
                  {course.subtitle}
                </h4>

                <p className="font-sans text-slate-600 text-sm font-medium leading-relaxed mt-4 mb-6">
                  {course.desc}
                </p>

                {/* Medium badges */}
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {course.mediums.map((med, i) => (
                    <span
                      key={i}
                      className="bg-white border border-slate-200 text-slate-600 font-bold px-2 py-0.5 rounded text-[10px] select-none capitalize"
                    >
                      {med === "semi" ? "Semi-English" : `${med} Medium`}
                    </span>
                  ))}
                </div>

                {/* Subjects lists */}
                <div className="border-t border-slate-100/80 pt-5 mb-6">
                  <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">KEY CURRICULUMS INCLUDED:</span>
                  <ul className="space-y-2">
                    {course.subjects.map((sub, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                        <span className="font-sans text-xs text-slate-700 font-semibold">{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Course CTA card button */}
              <button
                id={`courses-card-cta-${course.id}`}
                onClick={handleScrollToContact}
                className="w-full bg-slate-900 hover:bg-blue-950 text-white font-extrabold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm group-hover:bg-blue-900"
              >
                <span>Book Free Demo Class</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Direct Contact Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-md select-none text-slate-950">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest mb-1 bg-amber-600/30 text-amber-950 px-2.5 py-1 rounded-full w-fit">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Syllabus Assurance</span>
            </div>
            <h3 className="font-sans font-black text-xl tracking-tight leading-none mb-1.5">
              Confused about the best selection for your child?
            </h3>
            <p className="font-sans text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
              Call our senior academic counselors now. Get absolute guidance on batch availability, syllabus schedules, and fee structures.
            </p>
          </div>
          <a
            id="courses-foot-cta-call"
            href="tel:08652292021"
            className="flex-shrink-0 bg-slate-950 text-white hover:bg-slate-900 font-extrabold text-sm px-6 py-3 rounded-xl transition-colors shadow-lg"
          >
            Call Counselor Now
          </a>
        </div>

      </div>
    </section>
  );
}
