import { Image, Palette, Video, Film } from "lucide-react";

const services = [
  {
    icon: Image,
    title: "Thumbnail Design",
    desc: "Eye-catching YouTube thumbnails that boost click-through rates and make your videos impossible to ignore.",
  },
  {
    icon: Palette,
    title: "Poster Design",
    desc: "Stunning social media posters and graphics that communicate your brand's message with visual impact.",
  },
  {
    icon: Video,
    title: "Promo Video Creation",
    desc: "Engaging promotional videos that capture attention and convert viewers into customers.",
  },
  {
    icon: Film,
    title: "Video Editing",
    desc: "Professional video editing with transitions, effects, and color grading that elevate your content.",
  },
];

const Services = () => (
  <section id="services" className="py-24 lg:py-32">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 section-fade-in">
        <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold">Our Services</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 section-fade-in">
        {services.map((s) => (
          <div
            key={s.title}
            className="group glass rounded-xl p-8 hover:border-primary/40 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <s.icon size={24} className="text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-3">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
