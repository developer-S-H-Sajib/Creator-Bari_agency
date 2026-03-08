import logo from "@/assets/CreatorBari-2.png";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "" }: LogoProps) => {
  return (
    <img
      src={logo}
      alt="CreatorBari Studio"
      className={`w-auto ${className}`}
      style={{ imageRendering: "auto" }}
      draggable={false}
    />
  );
};

export default Logo;
