// This component will conditionally render the correct SVG based on its name

// Import all your SVGs here
import HomeSvg from "@/assets/icons/home.svg";
import PlaneSvg from "@/assets/icons/plane.svg";
import HotelSvg from "@/assets/icons/hotel.svg";
import ActivitySvg from "@/assets/icons/activity.svg";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
// ... import other icons as you add them

//! when using svg with svgr
// type IconName = "home" | "plane" | "hotel" | "activity" | "plus" | "user"; // Define all your icon names

// interface IconProps extends React.SVGProps<SVGSVGElement> {
//   name: IconName;
// }

// const Icon: React.FC<IconProps> = ({ name, className, ...props }) => {
//   const iconClasses = cn("inline-block", className); // Apply common icon classes and any passed in

//   switch (name) {
//     case "home":
//       return <HomeSvg className={iconClasses} {...props} />;
//     case "plane":
//       return <PlaneSvg className={iconClasses} {...props} />;
//     case "hotel":
//       return <HotelIcon className={iconClasses} {...props} />;
//     case "activity":
//       return <ActivitySvg className={iconClasses} {...props} />;
//     // Add cases for other icons as you create them
//     case "plus": // Assuming you have a plus.svg
//       // import PlusSvg from "@/assets/icons/plus.svg";
//       // return <PlusSvg className={iconClasses} {...props} />;
//       return null; // Placeholder if not yet imported
//     case "user": // Assuming you have a user.svg
//       // import UserSvg from "@/assets/icons/user.svg";
//       // return <UserSvg className={iconClasses} {...props} />;
//       return null; // Placeholder if not yet imported
//     default:
//       return null;
//   }
// };

//! when using svg with svgr
type IconName =
	| "home"
	| "plane"
	| "hotel"
	| "activity"
	| "plus"
	| "user"
	| "ArrowLeft"
	| "CalendarBlank"
	| "ArrowRight"
	| string; // Define all your icon names

type ImageName = string; // Define all your icon names
type ImageExtension = string; // Define all your icon names

interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
	name: IconName;
	alt?: string;
	className?: string;
	square?: boolean;
	extension?: ImageExtension;
	ext?: ImageExtension;
}

const CIcon: React.FC<IconProps> = ({
	name,
	extension = "png",
	ext = "png",
	className,
	alt,
	square = true,
	...props
}) => {
	const iconClasses = cn("inline-block", className); // Apply common icon classes and any passed in

	return (
		<span
			className={cn(
				"relative grid place-items-center",
				square && "aspect-square",
				className // Allows overriding or extending styles
			)}
			{...props}
		>
			<Image
				src={`/assets/icons/${name}.${ext ?? extension}`}
				alt={alt ?? `${name} icon`}
				layout="fill"
			/>
		</span>
	);
};

export default CIcon;
