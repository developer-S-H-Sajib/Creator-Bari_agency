import logo from "@/assets/CreatorBari-2.png";
import logoDark from "@/assets/CreatorBari-dark.png";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "" }: LogoProps) => {
  return (
    <div className={`relative shrink-0 ${className}`}>
      {/* Light mode logo */}
      <img
        src={logo}
        alt="CreatorBari Studio"
        className="h-full w-auto block dark:hidden"
        draggable={false}
      />
      {/* Dark mode logo */}
      <img
        src={logoDark}
        alt="CreatorBari Studio"
        className="h-full w-auto hidden dark:block"
        draggable={false}
      />
    </div>
  );
};

export default Logo;
