import { handleRequest } from ".";
import { createHelp, getAllHelps, getInterests } from "./httpConfig";

export function getBackendStatus() {
	// Config to check backend status

	let config: any = {
		method: "get",
		url: `${process.env.API_URL}/health`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	console.log("Check backend status");
	return config;
}

export const testApi = async (userData: any) => {
	if (userData) {
		const { items: interests }: any = await handleRequest(getInterests());
		// const { items, error }: any = await handleRequest(getAllHelps());
	}
};
