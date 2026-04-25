import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    company: "NovaTech Solutions",
    rating: 5,
    review:
      "CreatorBari completely transformed our online presence. The website they built us generates 3x more leads than our old one. Their team understood our vision from day one and delivered beyond expectations.",
  },
  {
    name: "James Rahman",
    company: "GrowthPoint Digital",
    rating: 5,
    review:
      "Working with CreatorBari was a game-changer for our brand. Their video content and social media strategy helped us reach 50K+ followers in just 3 months. Professional, creative and always on time.",
  },
  {
    name: "Emily Chen",
    company: "BrightEdge Marketing",
    rating: 5,
    review:
      "The graphic design work from CreatorBari is absolutely world-class. Our brand identity now looks like a Fortune 500 company. Every deliverable was pixel-perfect and the attention to detail was remarkable.",
  },
  {
    name: "David Karim",
    company: "ScaleUp Ventures",
    rating: 5,
    review:
      "Their AI automation solutions saved our team 20+ hours per week. CreatorBari doesn't just build — they strategize, optimize and deliver real business results. Highly recommend for any growing business.",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-24 lg:py-32">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 scroll-reveal">
        <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">
          Client Feedback
        </p>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold">
          What Our Clients Say
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="group relative glass rounded-xl p-8 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 overflow-hidden flex flex-col"
          >
            {/* Hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-yellow-300/5 transition-all duration-500 pointer-events-none" />

            <div className="relative flex flex-col flex-1">
              {/* Quote icon */}
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <Quote size={20} className="text-primary" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                "{t.review}"
              </p>

              {/* Client info */}
              <div className="border-t border-border/50 pt-5 mt-auto">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3 text-primary font-heading font-bold text-sm">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h4 className="font-heading font-semibold text-sm">{t.name}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
