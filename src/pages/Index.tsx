import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingChatButtons from "@/components/FloatingChatButtons";
import ScrollToTop from "@/components/ScrollToTop";
import { useScrollAnimation } from "@/components/useScrollAnimation";
import { useTheme } from "@/hooks/useTheme";

const Index = () => {
  useScrollAnimation();
  const { dark, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar dark={dark} onToggleTheme={toggle} />
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials />
      <About />
      <WhyChooseUs />
      <Process />
      <Contact />
      <Footer />
      <ScrollToTop />
      <FloatingChatButtons />
    </div>
  );
};

export default Index;
