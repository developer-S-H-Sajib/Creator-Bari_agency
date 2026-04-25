import { Zap, Sparkles, TrendingUp, Headphones, DollarSign } from "lucide-react";

const features = [
  { icon: Zap, title: "Fast Delivery", desc: "Quick turnaround without compromising quality or attention to detail." },
  { icon: Sparkles, title: "Modern Design", desc: "Premium, trend-aware visuals that make your brand feel world-class." },
  { icon: TrendingUp, title: "ROI-Focused Marketing", desc: "Campaigns built around measurable growth, leads and conversions." },
  { icon: Headphones, title: "Professional Support", desc: "Dedicated communication and ongoing help whenever you need it." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Agency-grade quality at prices that work for growing businesses." },
];

const WhyChooseUs = () => (
  <section className="py-24 lg:py-32 bg-secondary/30">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 scroll-reveal">
        <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">Why Us</p>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold">Why Choose CreatorBari</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 stagger-children">
        {features.map((f) => (
          <div
            key={f.title}
            className="text-center glass rounded-xl p-8 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <f.icon size={26} className="text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
