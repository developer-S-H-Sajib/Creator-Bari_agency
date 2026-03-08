import { Sparkles, Target, Users } from "lucide-react";

const About = () => (
  <section id="about" className="py-24 lg:py-32">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — Text */}
        <div className="scroll-reveal-left">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            We Help Creators <span className="text-gradient">Stand Out</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            CreatorBari is a creative design agency dedicated to helping creators and businesses improve their visual
            presence. From YouTube thumbnails to social media posters and promo videos, we deliver professional
            creative design that makes an impact.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our team combines creativity with strategy to ensure every design not only looks stunning but also drives
            results for your brand.
          </p>
        </div>

        {/* Right — Highlights */}
        <div className="grid gap-6 stagger-children">
          {[
            { icon: Sparkles, title: "Creative Excellence", desc: "Every project is crafted with attention to detail and a passion for design." },
            { icon: Target, title: "Results-Driven", desc: "We focus on designs that convert viewers into loyal followers and customers." },
            { icon: Users, title: "Client-First Approach", desc: "Your vision guides our process — we collaborate until it's perfect." },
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
