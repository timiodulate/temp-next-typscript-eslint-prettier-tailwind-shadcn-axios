import router from "next/router";

export const redirectTo = (link: string) => {
	router.push(link);
};
