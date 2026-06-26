import { useState } from 'react';

const SELECTED_WORKS = [
  {
    id: 1,
    title: "RASHFORD — RESURGENCE",
    category: "MANCHESTER UNITED CONCEPT",
    stats: "1.2M Views • YouTube Shorts",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYCpXG-k5UBiuWArjKiYv-QRp8v1S15iHRrA&s", // Replace with your card thumbnails
    videoUrl: "https://www.youtube.com/embed/imgdpOw4zCk" // Replace with your actual embed link
  },
  {
    id: 2,
    title: "THE THEATRE OF DREAMS",
    category: "MATCHDAY EDIT",
    stats: "850K Views • TikTok",
    thumbnail: "https://www.nbc.com/sites/nbcblog/files/styles/scale_862/public/2024/07/paris-2024-olympics-soccer.jpg",
    videoUrl: "https://www.youtube.com/embed/Nc3RmmA_fjU"
  },
  {
    id: 3,
    title: "HIGH-OCTANE TRANSITIONS",
    category: "SOUND DESIGN SHOWCASE",
    stats: "500K Views • TikTok Shorts",
    thumbnail: "https://fff.twic.pics/https://media.fff.fr/uploads/images/591c584725db96b422979d5a62bf599e.png?twic=v1/focus=1248x902/resize=1024",
    videoUrl: "https://www.youtube.com/embed/cyNZ7STZWEc"
  }
];

export default function Work() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [filter, setFilter] = useState('All');

  const filteredWorks = filter === 'All' 
    ? SELECTED_WORKS 
    : SELECTED_WORKS.filter(work => work.stats.includes(filter));

  return (
    <section id="work" className="bg-obsidian text-white py-24 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Section Header & Platform Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 mb-12">
        <div>
          <span className="text-crimson font-display text-xs font-bold uppercase tracking-widest block mb-2">// SELECTED WORKS</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Recent Edits</h2>
        </div>
        
        {/* Category Pill Filters */}
        <div className="flex gap-2 mt-6 md:mt-0">
          {['All', 'YouTube', 'TikTok'].map((platform) => (
            <button
              key={platform}
              onClick={() => setFilter(platform)}
              className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 rounded-sm ${
                filter === platform 
                  ? 'bg-crimson text-white' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredWorks.map((work) => (
          <div 
            key={work.id} 
            className="group cursor-pointer bg-white/[0.02] border border-white/5 hover:border-crimson/30 transition-all duration-300 flex flex-col justify-between"
            onClick={() => setActiveVideo(work.videoUrl)}
          >
            {/* Thumbnail Box with Zoom Hover effect */}
            <div className="aspect-[16/10] w-full overflow-hidden relative bg-black">
              <img 
                src={work.thumbnail} 
                alt={work.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
              />
              {/* Play Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                <div className="bg-crimson text-white p-4 rounded-full shadow-lg shadow-crimson/50 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </div>

            {/* Description Meta */}
            <div className="p-6">
              <span className="text-crimson font-display text-[10px] font-bold tracking-widest uppercase block mb-1">{work.category}</span>
              <h3 className="font-display text-lg font-black tracking-tight uppercase group-hover:text-crimson transition-colors duration-200">{work.title}</h3>
              <p className="text-xs text-gray-500 mt-2 font-light">{work.stats}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Immersive Video Theater Modal */}
      {activeVideo && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300 animate-fade-in"
          onClick={() => setActiveVideo(null)}
        >
          {/* Close Trigger Button */}
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white text-sm font-display tracking-widest uppercase flex items-center gap-2 bg-white/5 px-4 py-2 border border-white/10"
            onClick={() => setActiveVideo(null)}
          >
            Close ✕
          </button>

          {/* Secure Video Canvas Wrapper */}
          <div 
            className="w-full max-w-4xl aspect-video bg-black shadow-2xl border border-white/10 relative"
            onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the video box
          >
            <iframe
              src={`${activeVideo}?autoplay=1`}
              title="Portfolio Video Playback"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

    </section>
  );
}