import Logo from "@/components/Logo";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6 text-center flex flex-col items-center">
        <a href="#">
          <Logo className="h-[60px] md:h-[100px] w-auto mb-2" />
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
