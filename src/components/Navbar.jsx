// src/components/Navbar.jsx
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-6 max-w-7xl mx-auto border-b border-white/5">
      <div className="font-display text-xl font-bold tracking-widest text-white">
        JOSEF <span className="text-crimson">W/M</span>
      </div>
      <div className="space-x-8 text-sm uppercase tracking-wider text-gray-400">
        <a href="#work" className="hover:text-white transition-colors">Work</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#contact" className="hover:text-crimson transition-colors border border-crimson/30 px-4 py-2 rounded-sm bg-crimson/5">Let's Create</a>
      </div>
    </nav>
  );
}