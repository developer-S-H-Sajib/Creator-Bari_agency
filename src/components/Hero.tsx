import { Button } from "@/components/ui/button";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const useCountUp = (end: number, duration = 1500, suffix = "", decimals = 0) => {
  const [count, setCount] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = progress < 0.5
              ? 4 * progress * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            const current = eased * end;
            setCount(decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString());
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, decimals]);

  return { ref, value: `${count}${suffix}` };
};

const StatItem = ({ target, suffix, label, decimals = 0 }: { target: number; suffix: string; label: string; decimals?: number }) => {
  const { ref, value } = useCountUp(target, 2000, suffix, decimals);
  return (
    <div ref={ref}>
      <div className="font-heading text-3xl font-bold text-primary">{value}</div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
};

const ROTATING_PHRASES = ["Grow Your Brand", "Build Smarter", "Scale Faster", "Digital Success"];

const useTypewriter = (phrases: string[]) => {
  const [displayText, setDisplayText] = useState("");
  const phraseIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);
  const rafId = useRef(0);
  const lastTick = useRef(0);

  useEffect(() => {
    let animationFrame = 0;
    const tick = (now: number) => {
      const speed = deleting.current ? 20 : 35;
      if (now - lastTick.current < speed) {
        animationFrame = requestAnimationFrame(tick);
        return;
      }
      lastTick.current = now;

      const phrase = phrases[phraseIdx.current];

      if (!deleting.current) {
        charIdx.current++;
        setDisplayText(phrase.slice(0, charIdx.current));
        if (charIdx.current >= phrase.length) {
          // Pause then start deleting
          setTimeout(() => {
            deleting.current = true;
            animationFrame = requestAnimationFrame(tick);
          }, 1300);
          return;
        }
      } else {
        charIdx.current--;
        setDisplayText(phrase.slice(0, charIdx.current));
        if (charIdx.current <= 0) {
          deleting.current = false;
          phraseIdx.current = (phraseIdx.current + 1) % phrases.length;
          // Brief pause before typing next
          setTimeout(() => {
            animationFrame = requestAnimationFrame(tick);
          }, 150);
          return;
        }
      }

      animationFrame = requestAnimationFrame(tick);
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [phrases]);

  return displayText;
};

const Hero = () => {
  const typewriterText = useTypewriter(ROTATING_PHRASES);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Floating shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-3xl animate-float-slow" />
        <div className="absolute top-[15%] right-[20%] w-80 h-80 rounded-full bg-yellow-300/5 blur-3xl animate-float" />
        <div className="absolute top-[20%] right-[15%] w-20 h-20 border border-primary/20 rotate-45 animate-float" />
        <div className="absolute bottom-[30%] left-[20%] w-14 h-14 border border-primary/15 rounded-full animate-float-delayed" />
        <div className="absolute top-[60%] right-[25%] w-8 h-8 bg-primary/20 rotate-12 animate-float-slow" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">

        <h1 className="hero-fade-in font-heading text-5xl sm:text-6xl lg:text-8xl font-bold leading-[1.05] mb-6 max-w-5xl mx-auto text-glow-white" style={{ animationDelay: "0.3s" }}>
          <span className="typewriter-text text-foreground">{typewriterText}</span>
          <span className="typewriter-cursor" aria-hidden="true" />
          <br className="hidden sm:block" />
          <span className="mt-2 inline-block items-baseline">
            <span className="text-[0.65em] italic font-medium text-[#111111] dark:text-white mr-3">With</span><span className="text-[#111111] dark:text-white">Creator</span><span className="text-[#FFD700]">Bari</span>
          </span>
        </h1>

        <p className="hero-fade-in text-lg sm:text-xl md:text-2xl font-body font-light tracking-wide text-foreground/90 max-w-3xl mx-auto mb-10 leading-[1.8] text-glow-subtle" style={{ animationDelay: "0.5s" }}>
          We help businesses grow through powerful websites, creative visuals, digital marketing and video content.
        </p>

        <div className="hero-fade-in flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: "0.7s" }}>
          <Button size="lg" className="cta-btn-glow font-heading font-semibold text-base px-8 gap-2 cursor-pointer" asChild>
            <a href="#contact">
              Start Your Project <ArrowRight size={18} />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="cta-btn-glow font-heading font-semibold text-base px-8 gap-2 border-border hover:border-primary/50 cursor-pointer" asChild>
            <a href="#services">
              <LayoutGrid size={16} /> View Services
            </a>
          </Button>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto hero-fade-in" style={{ animationDelay: "0.9s" }}>
          <StatItem target={500} suffix="+" label="Projects Done" />
          <StatItem target={200} suffix="+" label="Happy Clients" />
          <StatItem target={4.9} suffix="★" label="Avg Rating" decimals={1} />
          <StatItem target={24} suffix="h" label="Fast Delivery" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
