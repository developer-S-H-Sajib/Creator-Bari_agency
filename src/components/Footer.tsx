import logoLight from "@/assets/CreatorBari.png";
import logoDark from "@/assets/CreatorBari-dark.png";
import { useEffect, useState } from "react";

const Footer = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const check = () => setDark(document.documentElement.classList.contains("dark"));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6 text-center flex flex-col items-center">
        <a href="#">
          <img src={dark ? logoDark : logoLight} alt="CreatorBari Studio" className="h-10 w-auto mb-2" />
        </a>
        <p className="text-muted-foreground text-sm mt-3 italic">
          "Where Creativity Meets Technology"
        </p>
        <div className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} CreatorBari. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
