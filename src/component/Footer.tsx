'use client';

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* LOGO + DESCRIPTION + SOCIAL */}
          <div className="lg:col-span-5">
            <div className="font-serif text-4xl font-black tracking-tight mb-2">
              Startup <span className="text-pink-500">By DOC</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              India's most trusted platform for startup news, founder stories, 
              funding updates, and ecosystem insights.
            </p>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-gray-500 mb-4">Follow Us</div>
              <div className="flex gap-5 text-2xl text-gray-400">
                {[
                  { icon: "𝕏", label: "Twitter" },
                  { icon: "📘", label: "Facebook" },
                  { icon: "📷", label: "Instagram" },
                  { icon: "▶", label: "YouTube" },
                  { icon: "in", label: "LinkedIn" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    className="hover:text-pink-500 transition-all hover:scale-110"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* MENU */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-white">Explore</h4>
            <ul className="space-y-3 text-sm">
              {["Startup News", "Startup Stories", "Founders", "Funding", "DOC Insider", "Top 10", "Events"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* INFO CENTER */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-white">Info Center</h4>
            <ul className="space-y-3 text-sm">
              {["Privacy Policy", "Contact Us", "GDPR", "Terms & Conditions", "Newsletters", "Work With Us"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* MORE FROM DOC + SUBSCRIBE */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-white">More From DOC</h4>
            <ul className="space-y-3 text-sm mb-10">
              {["OG Media 360", "Startup Story India", "Business By DOC", "Indian Founders", "Her Story By DOC"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            {/* Subscribe */}
            <div>
              <h4 className="text-sm font-semibold mb-3">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-4">
                Weekly insights from the Indian startup ecosystem.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="bg-[#1a1a1a] border border-white/10 focus:border-pink-500 text-white px-5 py-3 text-sm rounded-xl outline-none flex-1 transition-colors"
                />
                <button className="bg-pink-600 hover:bg-pink-700 active:bg-pink-800 font-bold text-xs tracking-widest px-8 py-3 rounded-xl transition-all">
                  SUBSCRIBE
                </button>
              </div>
              <p className="text-[10px] text-gray-500 mt-3">
                We respect your inbox. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>
            © 2026 Startup By DOC. Designed & Powered by{' '}
            <a href="#" className="text-pink-500 hover:underline">OG Media 360</a>.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-pink-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}