'use client';

import Navbar from "../../../component/navbar";
import LogoMarquee from "../../component/LogoMarquee";
import Footer from "../../component/Footer";

const news = [
  { 
    cat: "Funding", 
    title: "Eazzy Raises $440K to Expand Home Services Platform", 
    author: "Aman Atulya", 
    date: "May 29, 2026", 
    img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80" 
  },
  { 
    cat: "Startup News", 
    title: "Reliance Eyes AI Leadership Through Jio Platforms", 
    author: "Aman Atulya", 
    date: "May 29, 2026", 
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&q=80" 
  },
  { 
    cat: "Funding", 
    title: "C2i Semiconductors Extends Series A to $16.7M", 
    author: "Aman Atulya", 
    date: "May 28, 2026", 
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80" 
  },
  { 
    cat: "Founders", 
    title: "Tilak Mehta: Teen Behind ₹100 Crore Logistics Startup", 
    author: "Aman Atulya", 
    date: "Feb 6, 2026", 
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80" 
  },
  { 
    cat: "Funding", 
    title: "Fairdeal Raises $15M Led by Bertelsmann India", 
    author: "Aman Atulya", 
    date: "May 27, 2026", 
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80" 
  },
  { 
    cat: "DOC Insider", 
    title: "India Launches ₹10,000 Cr Startup Fund of Funds 2.0", 
    author: "Adarsh Kumar", 
    date: "Apr 14, 2026", 
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80" 
  },
  { 
    cat: "Startup Stories", 
    title: "Starbucks Plans First India Corporate Tech Office", 
    author: "Adarsh Kumar", 
    date: "May 16, 2026", 
    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&q=80" 
  },
];

export default function UserHome() {
  const featured = news[0];
  const sideNews = news.slice(1, 3);
  const latestNews = news.slice(3);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Featured Article */}
          <div className="lg:col-span-2 relative overflow-hidden group cursor-pointer rounded-3xl shadow-sm">
            <img 
              src={featured.img} 
              alt={featured.title}
              className="w-full h-[520px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
              <span className="inline-block bg-pink-600 text-white text-xs font-bold tracking-widest px-4 py-1.5 rounded-full mb-4">
                {featured.cat}
              </span>
              <h1 className="font-serif text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                {featured.title}
              </h1>
              <p className="text-white/80 text-sm">
                {featured.author} • {featured.date}
              </p>
            </div>
          </div>

          {/* Side Articles */}
          <div className="flex flex-col gap-6">
            {sideNews.map((item, i) => (
              <div 
                key={i} 
                className="relative overflow-hidden group cursor-pointer rounded-3xl shadow-sm h-[250px] lg:h-[246px]"
              >
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-pink-600 text-white text-[10px] font-bold tracking-widest px-3 py-1 rounded-full mb-3">
                    {item.cat}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white leading-tight mb-2 line-clamp-3">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-xs">
                    {item.author} • {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LOGO MARQUEE */}
      <div className="mt-12">
        <LogoMarquee />
      </div>

      {/* LATEST NEWS SECTION */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-serif text-3xl font-bold flex items-center gap-4">
            <span className="w-1.5 h-8 bg-pink-600 inline-block rounded"></span>
            Latest News
          </h2>
          
          <a 
            href="#" 
            className="group flex items-center gap-2 text-pink-600 hover:text-pink-700 font-semibold text-sm transition-colors"
          >
            VIEW ALL 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {latestNews.map((item, i) => (
            <div 
              key={i} 
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-2xl mb-4 shadow-sm">
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-3">
                <span className="text-pink-600 text-xs font-bold tracking-widest uppercase">
                  {item.cat}
                </span>
                
                <h3 className="font-serif text-[17px] leading-snug font-semibold group-hover:text-pink-600 transition-colors line-clamp-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.author} • {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

        <div className="mt-12">
        <Footer />
      </div>

    </main>
  );
}