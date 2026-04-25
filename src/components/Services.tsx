import { Code2, Video, TrendingUp, Palette, BrainCircuit } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Business websites, landing pages, and eCommerce stores built to convert visitors into customers.",
  },
  {
    icon: Video,
    title: "Video Editing",
    desc: "Reels, promo videos, YouTube edits and ads with cinematic polish that captivate your audience.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Facebook ads, social media growth and lead generation campaigns that drive measurable ROI.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    desc: "Branding, logos, posters and social media designs that make your brand impossible to ignore.",
  },
  {
    icon: BrainCircuit,
    title: "AI Automation",
    desc: "Smart AI-powered workflows, chatbots and automation systems that save time and scale your operations effortlessly.",
  },
];

const Services = () => (
  <section id="services" className="py-24 lg:py-32">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 scroll-reveal">
        <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold">Our Services</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 stagger-children">
        {services.map((s) => (
          <div
            key={s.title}
            className="group relative glass rounded-xl p-8 hover:border-primary/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 overflow-hidden"
          >
            {/* Subtle gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-yellow-300/5 transition-all duration-500 pointer-events-none" />

            <div className="relative">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <s.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
