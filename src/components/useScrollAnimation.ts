import { useEffect } from "react";

export function useScrollAnimation() {
  useEffect(() => {
    const selectors = ".section-fade-in, .scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .stagger-children";

    const isMobile = window.innerWidth < 768;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: isMobile ? "0px 0px -20px 0px" : "0px 0px -60px 0px" }
    );

    document.querySelectorAll(selectors).forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
