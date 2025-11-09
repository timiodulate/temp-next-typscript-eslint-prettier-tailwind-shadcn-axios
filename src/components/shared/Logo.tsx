import CImage from "@/components/customs/c-image";
import CLink from "@/components/customs/c-link";
import { cn } from "@/lib/utils/cn";

export const Logo = ({
  variant,
  className,
  href,
}: {
  variant?: "white" | "black";
  className?: string;
  href?: string;
}) => {
  return (
    <CLink
      href={href ?? "/"}
      className={cn("inline-block h-9 w-39", className)}
    >
      <CImage
        name={variant === "white" ? "logo" : "logo-dark"}
        alt="Afristakes Logo"
        className="h-full w-full"
        objectFit="contain"
      />
    </CLink>
  );
};
