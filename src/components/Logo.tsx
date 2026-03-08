import logo from "@/assets/CreatorBari-2.png";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "" }: LogoProps) => {
  return (
    <div className={`relative shrink-0 ${className}`}>
      {/* Light mode: original logo */}
      <img
        src={logo}
        alt="CreatorBari Studio"
        className="h-full w-auto block dark:hidden"
        draggable={false}
      />
      {/* Dark mode: bright white + golden yellow */}
      <img
        src={logo}
        alt="CreatorBari Studio"
        className="h-full w-auto hidden dark:block"
        style={{
          filter: "hue-rotate(180deg) saturate(2) brightness(1.05)",
        }}
        draggable={false}
      />
    </div>
  );
};

export default Logo;
