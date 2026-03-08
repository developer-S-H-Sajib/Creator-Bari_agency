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
          filter: "invert(1) hue-rotate(340deg) brightness(1.1) saturate(1.5)",
        }}
        draggable={false}
      />
    </div>
  );
};

export default Logo;
