import Image from "next/image";
import type { CSSProperties } from "react";

const logos = {
  default: "zagzag-logo",
  white: "zagzag-logo-putih",
  icon: "zagzag-icon",
};

export function BrandLogo({
  variant = "default",
  height = variant === "icon" ? 32 : 38,
}: {
  variant?: keyof typeof logos;
  height?: CSSProperties["height"];
}) {
  return (
    <Image
      className="brand-logo"
      src={`/brand/${logos[variant]}.svg`}
      alt="Zagzag"
      width={variant === "icon" ? 512 : 1550}
      height={512}
      style={{ height, width: "auto" }}
      unoptimized
    />
  );
}
