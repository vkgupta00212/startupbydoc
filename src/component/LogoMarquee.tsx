'use client';

const clients = [
  "Zomato", "boAt", "Swiggy", "Paytm", "Flipkart", 
  "Razorpay", "PhonePe", "Meesho", "Nykaa", "Ola", 
  "Stripe", "Notion", "Figma", "Vercel", "GitHub"
];

export default function LogoMarquee() {
  return (
    <div className="bg-[#0a0a0a] py-12 border-y border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-white/50 text-xs tracking-[3px] font-medium mb-8">
            OUR CLIENTS
        </p>

        {/* Row 1 - Left to Right */}
        <div className="relative flex overflow-hidden mb-6">
          <div className="flex animate-marquee whitespace-nowrap">
            {clients.map((client, i) => (
              <div
                key={i}
                className="mx-5 flex h-16 w-40 items-center justify-center rounded-2xl border border-white/10 bg-[#111] hover:border-pink-500/40 hover:bg-[#1a1a1a] transition-all duration-300 group"
              >
                <span className="text-white/90 group-hover:text-white font-semibold text-lg tracking-tight transition-colors">
                  {client}
                </span>
              </div>
            ))}
          </div>

          {/* Duplicate for seamless loop */}
          <div className="flex animate-marquee whitespace-nowrap">
            {clients.map((client, i) => (
              <div
                key={i + 100}
                className="mx-5 flex h-16 w-40 items-center justify-center rounded-2xl border border-white/10 bg-[#111] hover:border-pink-500/40 hover:bg-[#1a1a1a] transition-all duration-300 group"
              >
                <span className="text-white/90 group-hover:text-white font-semibold text-lg tracking-tight transition-colors">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Right to Left (Opposite Direction) */}
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee-reverse whitespace-nowrap">
            {clients.map((client, i) => (
              <div
                key={i}
                className="mx-5 flex h-16 w-40 items-center justify-center rounded-2xl border border-white/10 bg-[#111] hover:border-pink-500/40 hover:bg-[#1a1a1a] transition-all duration-300 group"
              >
                <span className="text-white/90 group-hover:text-white font-semibold text-lg tracking-tight transition-colors">
                  {client}
                </span>
              </div>
            ))}
          </div>

          {/* Duplicate for seamless loop */}
          <div className="flex animate-marquee-reverse whitespace-nowrap">
            {clients.map((client, i) => (
              <div
                key={i + 100}
                className="mx-5 flex h-16 w-40 items-center justify-center rounded-2xl border border-white/10 bg-[#111] hover:border-pink-500/40 hover:bg-[#1a1a1a] transition-all duration-300 group"
              >
                <span className="text-white/90 group-hover:text-white font-semibold text-lg tracking-tight transition-colors">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}