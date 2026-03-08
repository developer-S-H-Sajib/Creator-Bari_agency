interface LogoProps {
  className?: string;
}

const Logo = ({ className = "" }: LogoProps) => {
  return (
    <svg
      viewBox="0 0 200 55"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* CB Icon Circle */}
      <circle cx="22" cy="26" r="20" stroke="currentColor" strokeWidth="2" className="text-foreground" />
      <text
        x="22"
        y="32"
        textAnchor="middle"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight="700"
        fontSize="18"
        className="fill-foreground"
      >
        CB
      </text>

      {/* Creator text */}
      <text
        x="50"
        y="32"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight="700"
        fontSize="24"
        className="fill-foreground"
      >
        Creator
      </text>

      {/* Bari text - yellow/primary */}
      <text
        x="148"
        y="32"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight="700"
        fontSize="24"
        className="fill-primary"
      >
        Bari
      </text>

      {/* STUDIO subtitle */}
      <text
        x="50"
        y="48"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight="400"
        fontSize="10"
        letterSpacing="3"
        className="fill-muted-foreground"
      >
        STUDIO
      </text>
    </svg>
  );
};

export default Logo;
