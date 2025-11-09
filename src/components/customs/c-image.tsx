// This component will conditionally render the correct SVG based on its name

import { cn } from "@/lib/utils/cn";
import Image from "next/image";

//! when using svg with svgr
type ImageName = string; // Define all your icon names
type ImageExtension = string; // Define all your icon names

interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: ImageName;
  src?: ImageName | any;
  extension?: ImageExtension;
  ext?: ImageExtension;
  alt?: string;
  objectFit?: "cover" | "contain";
}

const CImage: React.FC<IconProps> = ({
  src,
  name,
  extension = "png",
  ext = "png",
  alt,
  className,
  objectFit,
  ...props
}) => {
  return (
    <span
      className={cn(
        "relative grid place-items-center",
        className, // Allows overriding or extending styles
      )}
      {...props}
    >
      <Image
        src={name ? `/assets/images/${name}.${ext ?? extension}` : src}
        alt={alt ?? `${name} image`}
        fill={true}
        objectFit={objectFit ?? "cover"}
      />
    </span>
  );
};

export default CImage;
