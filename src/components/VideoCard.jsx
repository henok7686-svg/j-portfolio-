// src/components/VideoCard.jsx
export default function VideoCard({ category, title, stats, platform }) {
  return (
    <div className="group relative bg-obsidian rounded-lg overflow-hidden border border-white/5 aspect-[9/16] transition-all hover:border-crimson/50 hover:shadow-xl hover:shadow-crimson/5">
      <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
        <span className="text-gray-700 font-display text-sm">Short Preview Loop</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
      
      <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <span className="text-xs font-bold text-crimson uppercase tracking-wider">{category}</span>
        <h3 className="font-display text-xl font-bold text-white uppercase mt-1">{title}</h3>
        <p className="text-xs text-gray-400 mt-2">⚡ {stats} • {platform}</p>
      </div>
    </div>
  );
}