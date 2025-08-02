interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function BrandLogo({ className = "", size = "md" }: BrandLogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl", 
    lg: "text-3xl",
    xl: "text-4xl"
  };

  return (
    <span className={`font-bold ${sizeClasses[size]} ${className}`}>
      vibe
      <span className="text-red-500">AI</span>
      thon
      <span className="text-black">.</span>
      <span className="text-red-500">ai</span>
    </span>
  );
}