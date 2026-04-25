import Logo from "@/components/Logo";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6 text-center flex flex-col items-center">
        <a href="#">
          <Logo className="h-[90px] md:h-[140px] mb-2" />
        </a>
        <p className="text-muted-foreground text-sm mt-3 italic">
          "Where Creativity Meets Technology"
        </p>
        <p className="text-foreground text-base md:text-lg font-semibold mt-2">
          We Build Brands That <span className="text-primary">Grow</span>
        </p>
        <p className="text-xs text-muted-foreground mt-5 tracking-wide">
          Web Development <span className="text-primary">·</span> Video Editing{" "}
          <span className="text-primary">·</span> Digital Marketing{" "}
          <span className="text-primary">·</span> Graphic Design
        </p>
        <div className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} CreatorBari. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
