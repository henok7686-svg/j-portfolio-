// src/sections/Contact.jsx
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", tier: "Short-Form Package", details: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Front-end execution placeholder for your API pipeline later
    console.log("Booking Inquiry Received:", formData);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-carbon py-24 border-t border-white/5 relative overflow-hidden">
      {/* Dynamic Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-crimson/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Headers */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold text-crimson uppercase tracking-widest mb-2">// COMMISSIONS OPEN</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase text-white">Let's Break The Algorithm</h2>
          <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto font-light">
            Ready to scale your engagement? Secure a slot for custom high-octane editing retainers or individual concept builds.
          </p>
        </div>

        {/* Premium Dark Glassmorphism Container */}
        <div className="bg-obsidian/40 backdrop-blur-md border border-white/5 p-8 md:p-12 rounded-2xl shadow-2xl">
          
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-crimson/10 border border-crimson/30 rounded-full flex items-center justify-center mx-auto mb-6 text-crimson text-2xl font-bold">✓</div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">Inquiry Transmitted</h3>
              <p className="text-sm text-gray-400 mt-2">Josef will review your editing scope and reach out within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-gray-400">Your Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Creator / Brand Name"
                    className="w-full bg-obsidian border border-white/10 rounded-lg px-4 py-3.5 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-crimson transition-colors"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-gray-400">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="you@example.com"
                    className="w-full bg-obsidian border border-white/10 rounded-lg px-4 py-3.5 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-crimson transition-colors"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              {/* Service Selection Dropdown */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono uppercase tracking-wider text-gray-400">Project Tier</label>
                <div className="relative">
                  <select 
                    className="w-full bg-obsidian border border-white/10 rounded-lg px-4 py-3.5 text-white text-sm appearance-none focus:outline-none focus:border-crimson transition-colors"
                    value={formData.tier}
                    onChange={(e) => setFormData({...formData, tier: e.target.value})}
                  >
                    <option value="Short-Form Package">Short-Form Content Package (YouTube / TikTok Retainer)</option>
                    <option value="Single Concept Edit">Single Matchday / Concept Edit</option>
                    <option value="Custom Sound Design">Custom Motion Graphics & Sound Design</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                    ▼
                  </div>
                </div>
              </div>

              {/* Scope Details Textarea */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono uppercase tracking-wider text-gray-400">Project Details</label>
                <textarea 
                  rows="4"
                  required
                  placeholder="Tell Josef about the style, pacing reference, asset volume, and timeline details..."
                  className="w-full bg-obsidian border border-white/10 rounded-lg px-4 py-3.5 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-crimson transition-colors resize-none"
                  value={formData.details}
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                ></textarea>
              </div>

              {/* Premium Button */}
              <button 
                type="submit"
                className="w-full bg-crimson hover:bg-red-700 text-white font-display font-bold uppercase tracking-widest text-sm py-4 rounded-lg transition-all duration-300 shadow-xl shadow-crimson/10 hover:shadow-crimson/20 transform hover:-translate-y-0.5"
              >
                Initiate Project Brief
              </button>

            </form>
          )}

        </div>

        {/* Minimal Footer Signature inside contact area */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 gap-4">
          <p>© 2026 Josef w/Mariyam. All Rights Reserved.</p>
          <p className="tracking-widest uppercase">GGMU 🔴</p>
        </div>

      </div>
    </section>
  );
}