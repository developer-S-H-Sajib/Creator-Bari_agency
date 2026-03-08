import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold">Start Your Project</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 scroll-reveal-left">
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
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              rows={5}
              className="bg-card border-border"
            />
            <Button type="submit" size="lg" className="w-full font-heading font-semibold gap-2">
              Send Message <Send size={18} />
            </Button>
          </form>

          {/* Quick contact */}
          <div className="flex flex-col justify-center gap-6 scroll-reveal-right">
            <div className="glass rounded-xl p-8">
              <h3 className="font-heading font-semibold text-xl mb-4">Quick Contact</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Prefer to chat directly? Reach out via your favorite platform.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://m.me/61587570915862"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 glass rounded-lg px-5 py-3 hover:border-primary/40 transition-all"
                >
                  <MessageCircle size={20} className="text-primary" />
                  <span className="font-medium">Messenger</span>
                </a>
                <a
                  href="https://wa.me/8801779754224"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 glass rounded-lg px-5 py-3 hover:border-primary/40 transition-all"
                >
                  <MessageCircle size={20} className="text-primary" />
                  <span className="font-medium">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
