import { useState } from "react";
import { ExternalLink } from "lucide-react";

const categories = ["All", "Thumbnails", "Posters", "Videos"];

const items = [
  { title: "Gaming Channel Rebrand", category: "Thumbnails", color: "from-red-500/30 to-orange-500/30" },
  { title: "Tech Review Series", category: "Thumbnails", color: "from-blue-500/30 to-cyan-500/30" },
  { title: "Fitness Brand Poster", category: "Posters", color: "from-green-500/30 to-emerald-500/30" },
  { title: "Music Festival Promo", category: "Posters", color: "from-purple-500/30 to-pink-500/30" },
  { title: "Product Launch Video", category: "Videos", color: "from-primary/30 to-yellow-300/30" },
  { title: "Course Promo Trailer", category: "Videos", color: "from-indigo-500/30 to-violet-500/30" },
];

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 scroll-reveal">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">Our Work</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold">Portfolio</h2>
        </div>

        <div className="flex justify-center gap-3 mb-12 scroll-reveal flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === c
                  ? "bg-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {filtered.map((item) => (
            <div
              key={item.title}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden glass cursor-pointer scroll-reveal-scale"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-heading text-xl font-semibold text-foreground/70">{item.category}</span>
              </div>
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                <ExternalLink size={28} className="text-primary" />
                <h3 className="font-heading font-semibold text-lg">{item.title}</h3>
                <span className="text-sm text-muted-foreground">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
