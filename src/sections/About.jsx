// src/sections/About.jsx
export default function About() {
  return (
    <section id="about" className="bg-obsidian py-24 border-t border-white/5 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-gradient-to-tr from-crimson/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs font-bold text-crimson uppercase tracking-widest mb-2">// THE MINDSET</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase text-white">Behind The Edits</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[180px]">
          <div className="md:col-span-2 md:row-span-2 bg-carbon p-8 rounded-xl border border-white/5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-crimson uppercase tracking-wider block mb-4">Biography</span>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-300">
                Hey, I'm <span className="text-white font-medium">Josef w/Mariyam</span>. I live and breathe short-form pacing. By combining the high-speed thrill of luxury sports cars with the matchday energy of Old Trafford, I build edits that break through the algorithm. 
              </p>
            </div>
            <p className="text-sm text-gray-500 mt-6 border-t border-white/5 pt-4">
              Specializing in seamless pacing, retention-driven cuts, and hard-hitting spatial sound design.
            </p>
          </div>

          <div className="bg-gradient-to-br from-carbon to-obsidian p-6 rounded-xl border border-white/5 flex flex-col justify-center text-center group hover:border-crimson/30 transition-colors">
            <span className="font-display text-4xl font-black text-white group-hover:text-crimson transition-colors">2.5M+</span>
            <span className="text-xs uppercase tracking-widest text-gray-400 mt-2">Combined Channel Views</span>
          </div>

          <div className="bg-gradient-to-br from-carbon to-obsidian p-6 rounded-xl border border-white/5 flex flex-col justify-center text-center group hover:border-crimson/30 transition-colors">
            <span className="font-display text-4xl font-black text-white group-hover:text-crimson transition-colors">45%</span>
            <span className="text-xs uppercase tracking-widest text-gray-400 mt-2">Avg Audience Retention</span>
          </div>

          <div className="bg-carbon p-6 rounded-xl border border-white/5 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-crimson/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="z-10">
              <span className="text-xs font-bold text-crimson uppercase tracking-wider block mb-2">The DNA</span>
              <h3 className="font-display text-xl font-bold text-white uppercase">Old Trafford Roots</h3>
            </div>
            <p className="text-sm text-gray-400 z-10 leading-relaxed">
              Inspired by the drama, comebacks, and unrelenting spirit of Manchester United. I bring that matchday gravity to every timeline.
            </p>
            <span className="text-xs font-mono text-gray-600 tracking-wider group-hover:text-crimson/50 transition-colors">// THEATRE OF DREAMS</span>
          </div>

          <div className="md:col-span-2 bg-carbon p-6 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
            <div className="max-w-md">
              <span className="text-xs font-bold text-crimson uppercase tracking-wider block mb-1">Pacing Philosophy</span>
              <h3 className="font-display text-lg font-bold text-white uppercase mb-2">High-Octane Acceleration</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Great short-form editing relies on shifting speeds perfectly. My transitions mimic aerodynamic curves and sudden velocity shifts to capture raw attention.
              </p>
            </div>
            <div className="flex items-center justify-center bg-obsidian border border-white/5 px-6 py-4 rounded-lg font-mono text-xs text-gray-500 group-hover:border-crimson/30 transition-colors">
              0 TO 60 FPS INSTANTLY
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}