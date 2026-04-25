import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";

const FULL_TEXT = "We Build Brands That Grow";
const TYPING_SPEED = 70;

const Footer = () => {
  const [typed, setTyped] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const sloganRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const node = sloganRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTyped("");
            setIsTyping(true);
          } else {
            setIsTyping(false);
            setTyped("");
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isTyping) return;
    if (typed.length >= FULL_TEXT.length) return;

    const timeout = setTimeout(() => {
      setTyped(FULL_TEXT.slice(0, typed.length + 1));
    }, TYPING_SPEED);

    return () => clearTimeout(timeout);
  }, [typed, isTyping]);

  // Split typed text so "Grow" gets the primary color
  const growIndex = FULL_TEXT.indexOf("Grow");
  const beforeGrow = typed.slice(0, growIndex);
  const growPart = typed.slice(growIndex);

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6 text-center flex flex-col items-center">
        <a href="#">
          <Logo className="h-[90px] md:h-[140px] mb-2" />
        </a>
        <p
          ref={sloganRef}
          className="text-foreground text-base md:text-lg font-semibold mt-2 min-h-[1.75rem]"
          aria-label={FULL_TEXT}
        >
          <span>{beforeGrow}</span>
          <span className="text-primary">{growPart}</span>
          <span
            className="inline-block w-[2px] h-[1em] align-middle bg-primary ml-1 animate-pulse"
            aria-hidden="true"
          />
        </p>
        <p className="text-xs text-muted-foreground mt-5 tracking-wide">
          Web Development <span className="text-primary">·</span> Video Editing{" "}
          <span className="text-primary">·</span> Digital Marketing{" "}
          <span className="text-primary">·</span> Graphic Design{" "}
          <span className="text-primary">·</span> AI Automation
        </p>
        <div className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} CreatorBari. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
