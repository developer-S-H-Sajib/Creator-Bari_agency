import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
    {/* Floating shapes */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/4 left-[10%] w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-3xl animate-float-slow" />
      <div className="absolute top-[20%] right-[15%] w-20 h-20 border border-primary/20 rotate-45 animate-float" />
      <div className="absolute bottom-[30%] left-[20%] w-14 h-14 border border-primary/15 rounded-full animate-float-delayed" />
      <div className="absolute top-[60%] right-[25%] w-8 h-8 bg-primary/20 rotate-12 animate-float-slow" />
    </div>

    <div className="container mx-auto px-6 text-center relative z-10">
      <div className="hero-fade-in inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm text-muted-foreground" style={{ animationDelay: "0.1s" }}>
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        Available for new projects
      </div>

      <h1 className="hero-fade-in font-heading text-5xl sm:text-6xl lg:text-8xl font-bold leading-[1.05] mb-6 max-w-5xl mx-auto" style={{ animationDelay: "0.3s" }}>
        Smart Branding Starts With{" "}
        <span className="text-gradient">CreatorBari</span>
      </h1>

      <p className="hero-fade-in text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed" style={{ animationDelay: "0.5s" }}>
        We design professional thumbnails, posters and promo videos that help creators and businesses stand out.
      </p>

      <div className="hero-fade-in flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: "0.7s" }}>
        <Button size="lg" className="font-heading font-semibold text-base px-8 gap-2" asChild>
          <a href="#contact">
            Start Your Project <ArrowRight size={18} />
          </a>
        </Button>
        <Button size="lg" variant="outline" className="font-heading font-semibold text-base px-8 gap-2 border-border hover:border-primary/50" asChild>
          <a href="#portfolio">
            <Play size={16} /> View Our Work
          </a>
        </Button>
      </div>

      {/* Stats row */}
      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto hero-fade-in" style={{ animationDelay: "0.9s" }}>
        {[
          { num: "500+", label: "Projects Done" },
          { num: "200+", label: "Happy Clients" },
          { num: "4.9★", label: "Avg Rating" },
          { num: "24h", label: "Fast Delivery" },
        ].map((s) => (
          <div key={s.label}>
            <div className="font-heading text-3xl font-bold text-primary">{s.num}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
