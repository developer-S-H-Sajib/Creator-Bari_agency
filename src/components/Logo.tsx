import logo from "@/assets/CreatorBari-2.png";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "" }: LogoProps) => {
  return (
    <div className={`relative ${className}`}>
      {/* Light mode: show original logo */}
      <img
        src={logo}
        alt="CreatorBari Studio"
        className="h-full w-auto block dark:hidden"
        draggable={false}
      />
      {/* Dark mode: invert dark parts to white, orange shifts to golden yellow */}
      <img
        src={logo}
        alt="CreatorBari Studio"
        className="h-full w-auto hidden dark:block dark:invert dark:hue-rotate-[330deg] dark:brightness-110 dark:saturate-150"
        draggable={false}
      />
    </div>
  );
};

export default Logo;
