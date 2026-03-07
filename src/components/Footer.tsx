const Footer = () => (
  <footer className="py-12 border-t border-border">
    <div className="container mx-auto px-6 text-center">
      <a href="#" className="font-heading text-2xl font-bold">
        Creator<span className="text-primary">Bari</span>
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

export default Footer;
