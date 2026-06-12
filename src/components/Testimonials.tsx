import React from "react";
import { Star, Quote, ChevronRight, MessageSquareDashed } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      text: "The guidance here is incredibly hardworking, honest, and sincere. As a parent, I feel absolutely secure about my child's studies and career path under Shreerk coaching.",
      author: "Sneha Patil",
      relation: "Parent of 10th SSC Student",
      rating: 5,
      date: "March 2026",
    },
    {
      text: "Shree R.K. Coaching Centre offers a peaceful, disciplined learning environment. Every teacher provides proper individual attention, making sure even complex ideas are easily understood.",
      author: "Rajesh Mishra",
      relation: "Parent of Class 8 CBSE Student",
      rating: 5,
      date: "May 2026",
    },
    {
      text: "Without doubt the best coaching in Dahisar East for SSC, CBSE, and 11th-12th Commerce. The experienced teachers present clear explanations and excellent revision series.",
      author: "Aditya Shah",
      relation: "Class 12 commerce candidate",
      rating: 5,
      date: "February 2026",
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-extrabold text-xs tracking-widest uppercase bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200 inline-block mb-3 select-none">
            Wall of Gratitude
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none mb-4">
            Trusted by Parents & Students
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="font-sans text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Discover why Dahisar East families repeatedly recommend our tutoring services for board exam preparations.
          </p>
        </div>

        {/* Global Google Rating Info Badge */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto border border-slate-100 shadow-xs mb-16 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left select-none relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl"></div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            {/* Round Rating Ring */}
            <div className="w-20 h-20 rounded-full bg-amber-50 border-2 border-amber-400 flex flex-col justify-center items-center font-sans">
              <span className="text-2xl font-black text-amber-700">4.9</span>
              <span className="text-[10px] text-amber-600 font-bold uppercase leading-none mt-0.5">out of 5</span>
            </div>
            
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-1 mb-1">
                <Star className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                <Star className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                <Star className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                <Star className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                <Star className="h-4.5 w-4.5 text-amber-500 fill-amber-500 animate-pulse" />
              </div>
              <h4 className="font-sans font-extrabold text-slate-900 text-lg">Verified Customer Rating</h4>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Aggregated from 87 highly favorable Google Business reviews.</p>
            </div>
          </div>

          <a
            id="google-rating-link"
            href="https://maps.app.goo.gl/wY8ZQtJunaWzEQyc8?g_st=ac"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="flex-shrink-0 inline-flex items-center gap-1.5 bg-blue-900 hover:bg-blue-950 text-white font-extrabold text-xs px-5 py-3 rounded-xl transition-all shadow-sm"
          >
            <span>View All Reviews</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Testimonials Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-xs relative flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="absolute -top-4 right-6 bg-amber-50 text-amber-600 p-2.5 rounded-full border border-amber-100 shadow-sm opacity-60 group-hover:opacity-100 transition-opacity">
                <Quote className="h-4 w-4" />
              </div>

              <div>
                {/* Micro stars */}
                <div className="flex items-center gap-0.5 mb-5 text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-amber-500" />
                  <Star className="h-3.5 w-3.5 fill-amber-500" />
                  <Star className="h-3.5 w-3.5 fill-amber-500" />
                  <Star className="h-3.5 w-3.5 fill-amber-500" />
                  <Star className="h-3.5 w-3.5 fill-amber-500" />
                </div>

                <p className="font-sans text-slate-600 text-sm md:text-base font-semibold leading-relaxed mb-6 italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-slate-50 pt-4 flex justify-between items-center bg-slate-5/20 -mx-6 sm:-mx-8 px-6 sm:px-8 mt-4 rounded-b-2xl">
                <div>
                  <h4 className="font-sans font-black text-sm text-slate-900">{rev.author}</h4>
                  <span className="text-[10px] sm:text-xs text-amber-600 font-bold block mt-0.5">{rev.relation}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-bold font-mono">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
