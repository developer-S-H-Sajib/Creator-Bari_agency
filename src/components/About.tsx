import { Lightbulb, Layers, TrendingUp } from "lucide-react";

const About = () => (
  <section id="about" className="py-24 lg:py-32">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — Text */}
        <div className="scroll-reveal-left">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            A Full-Service Digital Agency For <span className="text-gradient">Modern Brands</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            CreatorBari is a results-driven creative digital agency helping startups, creators and businesses build a
            stronger online presence through web, video, marketing and design.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We blend strategy, design and technology to craft digital experiences that don't just look great — they
            grow brands and drive real business results.
          </p>
        </div>

        {/* Right — Highlights */}
        <div className="grid gap-6 stagger-children">
          {[
            { icon: Lightbulb, title: "Strategy-Led Creative", desc: "Every project starts with clear goals and a strategy that ties design to outcomes." },
            { icon: Layers, title: "End-to-End Execution", desc: "From web and video to marketing and design — one team handles your entire stack." },
            { icon: TrendingUp, title: "Growth-Focused Results", desc: "We measure success in conversions, leads and brand impact — not just visuals." },
          ].map((item) => (
            <div key={item.title} className="flex gap-5 glass rounded-xl p-6">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                <item.icon size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
