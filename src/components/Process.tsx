import { Send, PenTool, CheckCircle } from "lucide-react";

const steps = [
  { icon: Send, num: "01", title: "Send Your Idea", desc: "Share your vision, references, and requirements with us." },
  { icon: PenTool, num: "02", title: "We Design", desc: "Our creative team brings your idea to life with stunning visuals." },
  { icon: CheckCircle, num: "03", title: "You Get Your Final Work", desc: "Receive polished, ready-to-use files delivered on time." },
];

const Process = () => (
  <section className="py-24 lg:py-32">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 section-fade-in">
        <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">How It Works</p>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold">Our Process</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative section-fade-in">
        {/* Connecting line — desktop */}
        <div className="hidden md:block absolute top-[72px] left-[16.67%] right-[16.67%] h-px bg-border" />

        {steps.map((s) => (
          <div key={s.num} className="text-center relative">
            <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto mb-6 relative z-10 bg-background">
              <s.icon size={26} className="text-primary" />
            </div>
            <span className="font-heading text-primary font-bold text-sm">{s.num}</span>
            <h3 className="font-heading font-semibold text-xl mt-2 mb-3">{s.title}</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
