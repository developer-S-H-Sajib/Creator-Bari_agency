import { useState } from "react";
import { ExternalLink } from "lucide-react";

const categories = ["All", "Websites", "Videos", "Marketing", "Graphics", "AI"];

const items = [
  {
    title: "SaaS Landing Page",
    category: "Websites",
    image: "/portfolio-web-design.png",
  },
  {
    title: "eCommerce Store",
    category: "Websites",
    image: "/portfolio-ecommerce.png",
  },
  {
    title: "Brand Promo Reel",
    category: "Videos",
    image: "/portfolio-video-editing.png",
  },
  {
    title: "YouTube Series Edit",
    category: "Videos",
    image: "/portfolio-video-editing.png",
  },
  {
    title: "Lead Gen Campaign",
    category: "Marketing",
    image: "/portfolio-digital-marketing.png",
  },
  {
    title: "Meta Ads Campaign",
    category: "Marketing",
    image: "/portfolio-digital-marketing.png",
  },
  {
    title: "Logo & Identity System",
    category: "Graphics",
    image: "/portfolio-graphic-design.png",
  },
  {
    title: "Social Media Kit",
    category: "Graphics",
    image: "/portfolio-graphic-design.png",
  },
  {
    title: "AI Workflow Engine",
    category: "AI",
    image: "/portfolio-ai-automation.png",
  },
  {
    title: "Smart Chatbot System",
    category: "AI",
    image: "/portfolio-ai-automation.png",
  },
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
          {filtered.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden glass cursor-pointer scroll-reveal-scale"
            >
              {/* Real image background */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Subtle overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

              {/* Bottom label */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs text-primary font-heading font-semibold uppercase tracking-wider">{item.category}</span>
                <h3 className="font-heading font-semibold text-lg text-foreground mt-1">{item.title}</h3>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/85 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3 backdrop-blur-sm">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <ExternalLink size={24} className="text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-center px-4">{item.title}</h3>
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
