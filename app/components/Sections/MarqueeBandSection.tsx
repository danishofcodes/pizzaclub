'use client'

export default function MarqueeBandSection() {
  const items = Array(8).fill(null)

  return (
    <>
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 18s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="w-full overflow-hidden bg-[#1a7a3c] py-3 border-b-2 border-black">
        <div className="marquee-track">
          {items.map((_, i) => (
            <div key={i} className="flex items-center gap-6 px-6 shrink-0">
              <span
                className="text-white font-black uppercase tracking-widest text-5xl whitespace-nowrap"
               
              >
                Join Our Rewards
              </span>
              <a
                href="#"
                className="text-xl shrink-0 bg-[#F5A800] hover:bg-[#e09600] transition-colors text-[#1a1a1a] font-black uppercase tracking-widest  px-6 py-5 rounded-full no-underline whitespace-nowrap"
                
              >
                Join Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}