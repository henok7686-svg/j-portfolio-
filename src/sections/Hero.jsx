// src/sections/Hero.jsx
export default function Hero() {
  return (
    <header className="relative min-h-[85vh] w-full flex items-center overflow-hidden bg-obsidian">
      
      {/* 1. Updated path directly to the public root */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />
      
      {/* 2. Dark Premium Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent z-10" />

      {/* 3. Foreground Text Content Layout */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-12 py-20 flex flex-col items-start text-left">
        <h1 className="font-display text-4xl md:text-7xl font-black uppercase tracking-tight text-white max-w-2xl leading-none">
          JOSEF W/MARIYAM <span className="text-crimson">/</span><br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            NEXT-GEN FOOTBALL EDITOR.
          </span>
        </h1>

        <p className="mt-6 text-gray-300 max-w-md text-sm md:text-base font-light leading-relaxed border-l-2 border-crimson/50 pl-4">
          A highly curated feature of original football shorts in 9:16 vertical format, feature-perfected with precision and speed, primarily for YouTube and TikTok.
        </p>

        <div className="mt-8">
          <a 
            href="#work" 
            className="inline-block bg-crimson hover:bg-red-700 text-white font-display font-bold uppercase tracking-widest text-xs px-8 py-4 transition-all duration-300 rounded-sm shadow-lg shadow-crimson/20 transform hover:-translate-y-0.5"
          >
            View Showreel
          </a>
        </div>
      </div>
    </header>
  );
}