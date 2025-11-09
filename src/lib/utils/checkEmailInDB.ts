// import { handleRequest } from "../utils";
// import { checkAdminEmail, checkUserEmail } from "./httpConfig";
// import { toast } from "react-toastify";

// export const checkEmailInDB = async (
// 	email: string,
// 	options?: { toast?: boolean; role?: string }
// ) => {
// 	var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

// 	let isEmail = !!email.match(mailformat);
// 	let mailExists = false;

// 	if (isEmail) {
// 		const { items, error }: any = await handleRequest(
// 			options?.role === "admin"
// 				? checkAdminEmail(email)
// 				: checkUserEmail(email)
// 		);

// 		mailExists =
// 			options?.role === "admin"
// 				? items.message === "Email found"
// 				: error && error?.response?.Message !== "Email not found";

// 		if (!mailExists) {
// 			options?.toast
// 				? toast("Your email does not exist. Kindly signup.", {
// 						type: "error",
// 						toastId: "email-check",
// 				  })
// 				: null;
// 		}
// 	}

// 	return { isEmail, mailExists };
// };

export {};
