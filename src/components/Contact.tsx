import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open("https://m.me/61587570915862", "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold">Start Your Project</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 max-w-xl mx-auto scroll-reveal">
          <Input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="bg-card border-border h-12"
          />
          <Input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="bg-card border-border h-12"
          />
          <Textarea
            placeholder="Project details — what do you need?"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
            rows={5}
            className="bg-card border-border"
          />
          <Button type="submit" size="lg" className="w-full font-heading font-semibold gap-2">
            Start Project Now <Send size={18} />
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
