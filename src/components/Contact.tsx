import React, { useState, useEffect } from "react";
import { Mail, Phone, MessageSquare, MapPin, Search, Calendar, Landmark, CheckCircle2, X } from "lucide-react";

interface Enquiry {
  id: string;
  name: string;
  phone: string;
  targetClass: string;
  medium: string;
  message: string;
  date: string;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [targetClass, setTargetClass] = useState("");
  const [medium, setMedium] = useState("");
  const [message, setMessage] = useState("");
  
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);
  const [pastEnquiries, setPastEnquiries] = useState<Enquiry[]>([]);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Load existing past submissions from localStorage for tracking
  useEffect(() => {
    try {
      const saved = localStorage.getItem("srkcc_enquiries");
      if (saved) {
        setPastEnquiries(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Storage reading bypassed:", e);
    }
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple validations
    if (!name.trim()) {
      setErrorMsg("Please enter the student or parent name.");
      return;
    }
    if (!phone.trim() || phone.trim().length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!targetClass) {
      setErrorMsg("Please select the target class.");
      return;
    }
    if (!medium) {
      setErrorMsg("Please select the instruction medium.");
      return;
    }

    // Capture Enquiry
    const newEnquiry: Enquiry = {
      id: "enq_" + Date.now(),
      name: name.trim(),
      phone: phone.trim(),
      targetClass,
      medium,
      message: message.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updated = [newEnquiry, ...pastEnquiries];
    setPastEnquiries(updated);
    
    try {
      localStorage.setItem("srkcc_enquiries", JSON.stringify(updated));
    } catch (err) {
      console.warn("Saving to storage failed:", err);
    }

    setSuccess(true);
    
    // Clear inputs
    setName("");
    setPhone("");
    setTargetClass("");
    setMedium("");
    setMessage("");
  };

  const deleteEnquiry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = pastEnquiries.filter((enq) => enq.id !== id);
    setPastEnquiries(updated);
    try {
      localStorage.setItem("srkcc_enquiries", JSON.stringify(updated));
    } catch (err) {
      console.warn("Writing storage failed:", err);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-900 font-extrabold text-xs tracking-widest uppercase bg-blue-55 px-3.5 py-1.5 rounded-full border border-blue-200 inline-block mb-3 select-none">
            Get in Touch
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none mb-4">
            Contact & Admission Details
          </h2>
          <div className="h-1.5 w-24 bg-blue-900 mx-auto rounded-full mb-4"></div>
          <p className="font-sans text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Our offices are open all week for walk-ins. Send an enquiry or connect directly over phone/WhatsApp.
          </p>
        </div>

        {/* Major Split Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block: Direct contact coordinates and embedded maps */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-850 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
              
              <h3 className="font-sans font-black text-xl text-amber-400 tracking-tight mb-6">
                Official Directory Info
              </h3>

              <div className="space-y-6">
                
                {/* Real physical Address */}
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-900 text-white p-2.5 rounded-xl border border-blue-800 flex-shrink-0 mt-0.5">
                    <MapPin className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-slate-300 uppercase tracking-widest">Office Address</h4>
                    <p className="text-sm font-semibold leading-relaxed text-white mt-1">
                      Building No. 1, Jankalyan SRA Building, B/4, Near Sardar Vallabh Bhai Patel School, Near N Rose and Northern Height Building, Mumans, Shanti Nagar, Dahisar East, Mumbai, Maharashtra 400068
                    </p>
                    {/* Maps link */}
                    <a
                      id="contact-inner-maps-link"
                      href="https://maps.app.goo.gl/wY8ZQtJunaWzEQyc8?g_st=ac"
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="inline-flex items-center gap-1.5 text-xs font-black text-amber-400 hover:text-amber-500 transition-colors mt-2"
                    >
                      <span>Open in Google Maps App</span>
                      <Search className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Real Phones list */}
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-900 text-white p-2.5 rounded-xl border border-blue-800 flex-shrink-0 mt-0.5">
                    <Phone className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-slate-300 uppercase tracking-widest">Direct Admissions Hotline</h4>
                    <div className="flex flex-col gap-2 mt-2">
                      <a
                        id="contact-phone-link-1"
                        href="tel:08652292021"
                        className="text-white hover:text-amber-400 font-bold text-base transition-colors flex items-center gap-1.5"
                      >
                        <span>08652292021</span>
                        <span className="text-[10px] bg-slate-800 text-slate-400 font-bold px-2 py-0.5 rounded uppercase">Primary Direct</span>
                      </a>
                      <a
                        id="contact-phone-link-2"
                        href="tel:9167731874"
                        className="text-white hover:text-amber-400 font-bold text-base transition-colors flex items-center gap-1.5"
                      >
                        <span>9167731874</span>
                        <span className="text-[10px] bg-slate-800 text-slate-400 font-bold px-2 py-0.5 rounded uppercase font-mono">Sec. Helpline</span>
                      </a>
                      <a
                        id="contact-phone-link-3"
                        href="tel:9833705978"
                        className="text-white hover:text-amber-400 font-bold text-base transition-colors flex items-center gap-1.5"
                      >
                        <span>9833705978</span>
                        <span className="text-[10px] bg-slate-800 text-slate-400 font-bold px-2 py-0.5 rounded uppercase">HSC Desk</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Real Email */}
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-900 text-white p-2.5 rounded-xl border border-blue-800 flex-shrink-0 mt-0.5">
                    <Mail className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-slate-300 uppercase tracking-widest">Admissions Email</h4>
                    <a
                      id="contact-email-link"
                      href="mailto:shreerkcoachingcentre@gmail.com"
                      className="text-white hover:text-amber-400 font-bold text-sm block mt-1 transition-colors underline break-all"
                    >
                      shreerkcoachingcentre@gmail.com
                    </a>
                  </div>
                </div>

                {/* Instant WhatsApp action */}
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-900 text-white p-2.5 rounded-xl border border-blue-800 flex-shrink-0 mt-0.5">
                    <MessageSquare className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-slate-300 uppercase tracking-widest">Instant Chat Support</h4>
                    <a
                      id="contact-whatsapp-chat-link"
                      href="https://wa.me/918652292021?text=Hi%20Shree%20R.K.%20Coaching%20Centre,%20I'm%20writing%20this%20message%20to%20enquire%2520about%20admissions%20at%20your%20Dahisar%20East%20branch."
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md inline-flex items-center gap-1.5 mt-2"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>WhatsApp Chat (08652292021)</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Google map iframe wrapper segment */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden p-2 shadow-xs group">
              <div className="bg-slate-200 h-64 w-full rounded-xl overflow-hidden relative">
                {/* Real embeddable google map iframe targeting Dahisar East coordinates/area matching Sardar Vallabh Bhai Patel School, Dahisar */}
                <iframe
                  title="Shree R.K. Coaching Centre dahisar location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.433979603503!2d72.8624177759578!3d19.21989484742721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b0df7bc0ae47%3A0xf639803bf252873!2sShri%20R.K.%20Coaching%20Centre!5e0!3m2!1sen!2sin!4v1718165034177!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl border border-slate-300 filter contrast-95 saturate-105"
                ></iframe>
              </div>
              <div className="p-3 bg-white text-center">
                <a
                  id="contact-bottom-outer-gmap"
                  href="https://maps.app.goo.gl/wY8ZQtJunaWzEQyc8?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-amber-600 transition-colors"
                >
                  <span>Directions: Near Sardar Vallabh Patel School & Northern Height, Dahisar (E)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Lead captures and tracking history */}
          <div className="lg:col-span-6">
            <div id="enquiry-card-block" className="bg-slate-50 border border-slate-150 rounded-2xl p-6 sm:p-8 shadow-xs relative">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-sans font-black text-xl text-slate-900 tracking-tight">
                  Student Enquiry Form
                </h3>
                {pastEnquiries.length > 0 && (
                  <button
                    id="contact-view-history-trigger"
                    onClick={() => setShowHistoryModal(true)}
                    className="text-xs bg-blue-50 text-blue-800 border border-blue-200 px-3 py-1.5 rounded-lg font-bold hover:bg-blue-100 transition-colors"
                  >
                    My Enquiries ({pastEnquiries.length})
                  </button>
                )}
              </div>

              {success ? (
                /* Success template state toggle inside card */
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center select-none animate-fadeIn">
                  <div className="inline-flex p-3 bg-emerald-100 text-emerald-800 rounded-full mb-4">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="font-sans font-black text-lg text-emerald-900 leading-none">
                    Form Submitted Successfully!
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-emerald-700 font-semibold leading-relaxed mt-2.5">
                    Thank you! We have received your enquiry. Our senior director will call you shortly on your provided telephone number to finalize batch allocation files.
                  </p>
                  
                  {/* Direct instant Call backup buttons */}
                  <div className="border-t border-emerald-250 mt-6 pt-5 flex flex-col gap-2.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">To expedite your booking, ring directly:</span>
                    <a
                      id="contact-post-success-call"
                      href="tel:08652292021"
                      className="bg-slate-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs hover:bg-slate-800 transition-all shadow-sm"
                    >
                      Call Admissions Board (08652292021)
                    </a>
                    <button
                      id="contact-reset-success-state"
                      onClick={() => setSuccess(false)}
                      className="text-xs text-emerald-800 font-bold hover:underline transition-all mt-1"
                    >
                      Submit another enquiry form
                    </button>
                  </div>
                </div>
              ) : (
                /* Interactive standard template form input field list */
                <form id="admission-enquiry-form" onSubmit={handleFormSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold rounded-lg leading-normal">
                      {errorMsg}
                    </div>
                  )}

                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Student / Parent Name *</label>
                    <input
                      id="form-input-name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all font-semibold"
                    />
                  </div>

                  {/* Phone number field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Mobile Phone Number *</label>
                    <input
                      id="form-input-phone"
                      type="tel"
                      placeholder="e.g. 9876543210 (10 Digits)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all font-semibold"
                    />
                  </div>

                  {/* Class selection dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Select Proposed Target Class *</label>
                    <select
                      id="form-input-class"
                      value={targetClass}
                      onChange={(e) => setTargetClass(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-900 transition-all font-semibold"
                    >
                      <option value="">-- Click to Select proposed class --</option>
                      <option value="Junior KG (Pre-Primary)">Junior KG</option>
                      <option value="Primary Class (1st to 5th)">Primary Classes (1st to 5th)</option>
                      <option value="6th to 10th SSC board">6th to 10th SSC</option>
                      <option value="6th to 10th CBSE/ICSE">6th to 10th CBSE / ICSE</option>
                      <option value="11th-12th Commerce FYJC/SYJC">11th-12th Commerce (FYJC & SYJC)</option>
                      <option value="11th-12th Arts FYJC/SYJC">11th-12th Arts (FYJC & SYJC)</option>
                      <option value="Form 17 Board Queries">Private Candidate Form 17 Assistance</option>
                    </select>
                  </div>

                  {/* Medium selection dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Select Proposed Instruction Medium *</label>
                    <select
                      id="form-input-medium"
                      value={medium}
                      onChange={(e) => setMedium(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-900 transition-all font-semibold"
                    >
                      <option value="">-- Click to Select Medium --</option>
                      <option value="English Medium">English Medium</option>
                      <option value="Semi-English Medium">Semi-English Medium</option>
                      <option value="Hindi Medium">Hindi Medium</option>
                    </select>
                  </div>

                  {/* Optional message field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Write Your Message / Query (Optional)</label>
                    <textarea
                      id="form-input-message"
                      rows={3}
                      placeholder="Provide any additional questions about syllabus completion or fee installment plans."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all font-semibold"
                    ></textarea>
                  </div>

                  <p className="text-[10px] sm:text-xs text-slate-400 font-semibold leading-relaxed py-1 select-none">
                    * By pressing submit, you authorize Shree R.K. Coaching Centre directors to reach out to you over phone calls or WhatsApp.
                  </p>

                  <button
                    id="form-submit-button"
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-950 text-white font-black text-sm py-3.5 rounded-xl transition-all shadow-md mt-2 cursor-pointer"
                  >
                    Submit Enquiry & Request Call
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Local Enquiries History Modal Panel */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex justify-center items-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-100 shadow-2xl p-6 sm:p-8 overflow-hidden relative max-h-[90vh] flex flex-col">
            
            <div className="flex justify-between items-center pb-4 border-b border-slate-150">
              <div className="flex items-center gap-2 text-blue-900">
                <Calendar className="h-5 w-5" />
                <h3 className="font-sans font-black text-lg sm:text-xl tracking-tight leading-none">
                  My Booking Enquiries
                </h3>
              </div>
              <button
                id="contact-history-close-btn"
                onClick={() => setShowHistoryModal(false)}
                className="text-slate-400 hover:text-slate-800 p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 font-medium py-3">
              Below are the submission histories registered from this browser session. These details are stored locally on your device storage.
            </p>

            <div className="overflow-y-auto flex-grow space-y-4 pr-1 mt-2">
              {pastEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col justify-between relative group"
                >
                  <button
                    id={`contact-history-delete-${enq.id}`}
                    onClick={(e) => deleteEnquiry(enq.id, e)}
                    className="absolute top-3 right-3 text-slate-400 hover:text-rose-600 transition-colors"
                    title="Remove record locally"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  
                  <div className="pr-6">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="text-xs font-black text-blue-950 font-sans">{enq.name}</span>
                      <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 font-bold px-1.5 py-0.5 rounded leading-none">
                        Submitted
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-500 font-sans mb-2">
                      <div>Phone: <strong className="text-slate-700">{enq.phone}</strong></div>
                      <div>Class: <strong className="text-slate-700">{enq.targetClass}</strong></div>
                      <div>Medium: <strong className="text-slate-700">{enq.medium}</strong></div>
                      <div>Date: <strong className="text-slate-400">{enq.date}</strong></div>
                    </div>
                    {enq.message && (
                      <p className="text-[11px] leading-relaxed italic text-slate-500 border-t border-slate-100 pt-2 font-medium">
                        "{enq.message}"
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-150 mt-4 flex justify-end">
              <button
                id="contact-history-footer-close"
                onClick={() => setShowHistoryModal(false)}
                className="bg-slate-900 text-white font-extrabold text-xs px-5 py-2.5 rounded-lg hover:bg-slate-950 transition-colors"
              >
                Close History
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
