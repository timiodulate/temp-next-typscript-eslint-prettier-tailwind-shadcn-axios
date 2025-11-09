const baseUrl = "https://backend.renderhelp.click";
const baseUrlV1 = `${baseUrl}/api/v1`;

export function getBackendStatus() {
	// Config to check backend status

	let config: any = {
		method: "get",
		url: `${baseUrl}/health`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	// console.log("Check backend status");
	return config;
}

// Auth Routes
export function registerUser(data: any) {
	let config: any = {
		method: "post",
		url: `${baseUrl}/users/signup`,
		headers: {
			"Content-Type": "application/json",
		},
		data: data,
	};

	//post userData to api
	// console.log("Signup User");
	return config;
}

export function checkUserEmail(email: string) {
	// prettier-ignore
	let config: any = {
			method: "get",
			url: `${baseUrl}/user/${email}`,
			headers: {
				"Content-Type": "application/json"
			},
		};

	// console.log("Check if user email exists");
	return config;
}

export function loginUser(data: any) {
	// prettier-ignore
	let config: any = {
	method: "post",
	url: `${baseUrl}/users/login`,
	headers: {
		"Content-Type": "application/json",
	},
	data: data,
	};

	//post loginData to api
	// console.log("Login user");
	return config;
}

export function getVerificationStatus(email: any) {
	//get User Verification Status from api
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrl}/users/verify/${email}`,
		headers: {
			"Content-Type": "application/json",
		},
		data: {"email": email},
	};

	// console.log("Check User Verification Status");
	return config;
}

export function activateUser(email: any, otp: any) {
	// prettier-ignore
	let config: any = {
	method: "post",
	url: `${baseUrl}/users/activate`,
	headers: {
		"Content-Type": "application/json",
	},
	data: {"email": email, "verification_code": otp},
	};

	// console.log("Activate user account by email OTP");
	return config;
}

export function resendActivationEmail(token: string, email: string) {
	let config: any = {
		method: "post",
		url: `${baseUrl}/users/email/resend-verification`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
		data: { email: email },
	};

	// console.log("Resend Activation Email");
	return config;
}

export function forgotPassword(email?: string) {
	// prettier-ignore

	let data = {
		email: "timiodulate@gmail.com",
	};
	//post loginData to api

	let config: any = {
		url: `https://backend.renderhelp.click/users/forget-password/${email}`,
		method: "get",
		headers: {
			"Content-Type": "text/plain",
		},
		// data: JSON.stringify(data),
	};

	// console.log("Forgot Password");
	return config;
}

export function resendVerification(token: string) {
	let config: any = {
		method: "post",
		url: `${baseUrl}/users/email/resend-verification`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
	};

	// prettier-ignore
	// console.log("resend verification");
	return config;
}

export function resetPassword(
	reset_token: any,
	data: { password: string; confirm_password: string }
) {
	//post loginData to api
	let config: any = {
		method: "post",
		url: `${baseUrl}/users/password-reset?reset_token=${reset_token}`,
		headers: {
			"Content-Type": "application/json",
		},
		data: data,
	};
	// prettier-ignore

	// console.log("Reset User Password");
	return config;
}

// USER Routes
export function getUsers(token: string) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrl}/users`,
		headers: {
			"Content-Type": "application/json",
			"token": token
		},
	};

	// console.log("Fetch users details");
	return config;
}

export function getUser(token: string, id: string) {
	const data = { email: "odulatetimmy@mail.com" };

	let config: any = {
		method: "GET",
		url: `${baseUrl}/users/${id}`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
		body: data,
	};

	// prettier-ignore
	// console.log("Fetch user details");
	return config;
}

export function getUserProfile(token: string) {
	const data = { email: "odulatetimmy@mail.com" };

	let config: any = {
		method: "get",
		url: `${baseUrl}/user/profile`,
		headers: {
			"Content-Type": "application/json",
			token: token,
			data: JSON.stringify(data),
		},
	};

	// console.log("Fetch user profile");
	return config;
}

export function getUserDetails(token: string, user_id: string) {
	const data = { email: "odulatetimmy@mail.com" };

	let config: any = {
		method: "get",
		url: `${baseUrlV1}/user/user-details/${user_id}`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
		data: JSON.stringify(data),
	};

	// prettier-ignore
	// console.log("Get Personal User Details verification");
	return config;
}

export function sendUserDetails(
	token: string,
	data: { user_id: string; linkedln_url: string; instagram_url: string }
) {
	let config: any = {
		method: "post",
		url: `${baseUrlV1}/user/user-details`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
		data: data,
	};

	// prettier-ignore
	// console.log("Send Personal User Details");
	return config;
}

export function updateUserDetails(token: string, user_id: string) {
	let config: any = {
		method: "post",
		url: `${baseUrlV1}/user/user-details/${user_id}`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
	};

	// prettier-ignore
	// console.log("Update Personal User Details");
	return config;
}

// Interests
export function AddInterest() {
	// prettier-ignore
	let config: any = {
		method: "post",
		url: `${baseUrl}/interest`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	// console.log("Add new Interest");
	return config;
}

export function createInterest(
	role: string,
	token: string,
	data: {
		interest_id: any;
		user_id: any;
	}
) {
	// prettier-ignore
	let config: any = {
		method: "post",
		url: `${baseUrlV1}/${role}/interest`,
		headers: {
			"Content-Type": "application/json",
			"token": token,
		},
		data: data,
	};

	// console.log(`Create Interest as - ${role}`);
	return config;
}

export function deleteInterest(
	role: string,
	token: string,
	user_id: string,
	data: {
		interest_id: any;
		user_id: any;
	}
) {
	// prettier-ignore
	let config: any = {
		method: "delete",
		url: `${baseUrlV1}/${role}/interest/${user_id}`,
		headers: {
			"Content-Type": "application/json",
			"token": token,
		},
		data: data,
	};

	// console.log(`Delete Interest as - ${role}`);
	return config;
}

export function getInterests() {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrl}/interests`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	// console.log("Fetch all Interests");
	return config;
}

export function getUserInterests(role: string, token: string, user_id: string) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrlV1}/${role}/interest/${user_id}`,
		headers: {
			"Content-Type": "application/json",
			"token": token,
		},
	};

	// console.log(`Get User's interests - ${role}`);
	return config;
}

export function getInterest(interest: string) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrl}/interest/${interest}`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	// console.log("Fetch one Interest");
	return config;
}

// Help Routes
export function createHelp(
	role: string,
	token: string,
	data: {
		title: any;
		description: any;
		interest_id: any;
		user_id: any;
	}
) {
	// prettier-ignore
	let config: any = {
		method: "post",
		url: `${baseUrlV1}/${role}/help`,
		headers: {
			"Content-Type": "application/json",
			"Access-Control-Allow-Origin": "*",
			"token": token,
		},
		data: data,
	};

	// console.log(`Create Help - as ${role}`);
	return config;
}

export function getAllHelps() {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrlV1}/helps/index`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	// console.log("get All help");
	return config;
}

export function getCommonInterestsHelps(
	role: string,
	token: string,
	user_id: string
) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrlV1}/${role}/interest/common/${user_id}`,
		headers: {
			"Content-Type": "application/json",
			"token": token,
		},
	};

	// console.log(`Get Common interests - ${role}`);
	return config;
}

export function getSingleHelp(
	role: string,
	token: string,
	user_id: string,
	helpId: string
) {
	var data = { email: "odulatetimmy@gmail.com" };

	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrlV1}/${role}/help/${user_id}/${helpId}`,
		headers: {
			"Content-Type": "application/json",
			token
		},
		data : JSON.stringify(data)
	};

	// console.log(`Get a single help - as ${role}`);
	return config;
}

export function getAllHelpByUser(role: string, token: string, userID: string) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrlV1}/${role}/help/${userID}`,
		headers: {
			"Content-Type": "application/json",
			token
		},
	};

	// console.log(`Get all help by user - as ${role}`);
	return config;
}

export function deleteHelp(role: string, userID: string, helpID: string) {
	// prettier-ignore
	let config: any = {
		method: "delete",
		url: `${baseUrlV1}/${role}/help/"${userID}/${helpID}`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	// console.log(`Delete help by help ID - as ${role}`);
	return config;
}

export function updateHelp(role: string, userID: string, helpID: string) {
	// prettier-ignore
	let config: any = {
		method: "patch",
		url: `${baseUrlV1}/${role}/help/"${userID}/${helpID}`,
		headers: {
			"Content-Type": "application/json",
		},
	};

	// console.log(`Delete help - as ${role}`);
	return config;
}

// Wishlist
export function AddWishlistHelpee(
	role: string,
	token: string,
	data: {
		name: any;
		description: any;
		interest_id: any;
		user_id: any;
	}
) {
	// prettier-ignore
	let config: any = {
		method: "post",
		url: `${baseUrlV1}/${role}/wishlist`,
		headers: {
			"Content-Type": "application/json",
			"token": token,
		},
		data: data,
	};

	// console.log(`Add Wishlist - as ${role}`);
	return config;
}

export function getSingleWishlist(
	role: string,
	token: string,
	userID: string,
	wishlistID: string
) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrlV1}/${role}/wishlist/${userID}/${wishlistID}`,
		headers: {
			"Content-Type": "application/json",
			"token": token,

		},
	};

	// console.log(`Get single wishlist by wishlist ID - ${role}`);
	return config;
}

export function getAllWishlistByUser(
	role: string,
	token: string,
	userID: string
) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: 	`${baseUrlV1}/${role}/wishlist/${userID}`,
		headers: {
			"Content-Type": "application/json",
			"token": token,
		},
	};

	// console.log(`Get all wishlist by user ID - as ${role}`);
	return config;
}

export function getWishlistCount(
	role: string,
	token: string,
	userID: string,
	wishlistID: string
) {
	// prettier-ignore
	let config: any = {
		method: "get",
		url: `${baseUrlV1}/${role}/count/wishlist/${userID}/${wishlistID}` ,
		headers: {
			"Content-Type": "application/json",
			"token": token,
		},
	};

	// console.log(`Get count of all wishlist by user ID - ${role}`);
	return config;
}

export function deleteWishlist(
	role: string,
	token: string,
	userID: string,
	wishlistID: string
) {
	// prettier-ignore
	let config: any = {
		method: "delete",
		url: `${baseUrlV1}/${role}/wishlist/${userID}/${wishlistID}`,
		headers: {
			"Content-Type": "application/json",
			"token": token,

		},
	};

	// console.log(`Delete wishlist by wishlist ID - ${role}`);
	return config;
}

export function updateWishlist(
	role: string,
	token: string,
	userID: string,
	wishlistID: string
) {
	// prettier-ignore
	let config: any = {
		method: "patch",
		url: `${baseUrlV1}/${role}/wishlist/${userID}/${wishlistID}`,
		headers: {
			"Content-Type": "application/json",
			"token": token,

		},
	};

	// console.log(`Update wishlist - ${role}`);
	return config;
}

// Comments
export function getAllComments(role: string, token: string, helpID: string) {
	let config: any = {
		method: "get",
		// url: `${baseUrlV1}/help/${role}/comments/${helpID}`,
		url: `${baseUrlV1}/help/helper/comments/${helpID}`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
	};

	// console.log(`Get all comments - ${role}`);
	return config;
}

export function addComment(
	role: string,
	token: string,
	data: {
		userID: string;
		helpID: string;
		comment: string;
	}
) {
	let config: any = {
		method: "post",
		url: `${baseUrlV1}/help/${role}/comments`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
		data: data,
	};

	// console.log(`Add comment - ${role}`);
	return config;
}

export function editComment(
	role: string,
	token: string,
	helpCommentId: string
) {
	let config: any = {
		method: "patch",
		url: `${baseUrlV1}/help/${role}/comments/${helpCommentId}`,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
	};

	// console.log(`Edit comment - ${role}`);
	return config;
}

// Admin
const adminLoginEndpoint = `${process.env.API_URL}/admin/login`;
const adminSignupEndpoint = `${process.env.API_URL}/admin/signup`;
const usersCountEndpoint = (role: string) =>
	`${process.env.API_URL_V1}/count/${role}`;
const activateAdminEndpoint = `${process.env.API_URL}/admin/activate`;
const resendAdminActivationCodeEndpoint = `${process.env.API_URL_V1}/admin/email/resend-verification`;
const adminForgetPasswordEndpoint = (email: string) =>
	`${process.env.API_URL_V1}/admin/forget-password/${email}`;
const adminResetPasswordEndpoint = (reset_token: string) =>
	`${process.env.API_URL_V1}/admin/password-reset?reset_token=${reset_token}`;

const checkAdminEmailEndpoint = (email: string) =>
	`${process.env.API_URL_V1}/admin/${email}`;
const adminDetailsByEmailEndpoint = (email: string) =>
	`${process.env.API_URL_V1}/admin/details/email/${email}`;
const adminDetailsByIDEndpoint = (user_id: string) =>
	`${process.env.API_URL_V1}/admin/details/userid/${user_id}`;

export function registerAdmin(data: {
	first_name: string;
	last_name: string;
	password: string;
	email: string;
	phone: string;
	role: "admin";
}) {
	let config: any = {
		method: "post",
		url: adminSignupEndpoint,
		headers: {
			"Content-Type": "application/json",
		},
		data: data,
	};

	//post userData to api
	// console.log("Signup User");
	return config;
}

export function loginAdmin(data: { email: string; password: string }) {
	let config: any = {
		method: "post",
		url: adminLoginEndpoint,
		headers: {
			"Content-Type": "application/json",
		},
		data: data,
	};

	//post loginData to api
	// console.log("Login user");
	return config;
}

export function activateAdmin(email: string, otp: any) {
	let config: any = {
		method: "post",
		url: activateAdminEndpoint,
		headers: {
			"Content-Type": "application/json",
		},
		data: { email: email, verification_code: otp },
	};

	// console.log("Activate user account by email OTP");
	return config;
}

export function resendAdminActivationCode(token: string, email: string) {
	let config: any = {
		method: "post",
		url: resendAdminActivationCodeEndpoint,
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
		data: { email: email },
	};

	// console.log("Resend Activation Email");
	return config;
}

export function sendMailForForgottenPassword(email: string) {
	let config: any = {
		method: "get",
		url: adminForgetPasswordEndpoint(email),
		headers: {},
	};

	// console.log("Send email to reset Admin Password");
	return config;
}

export function resetAdminPassword(
	reset_token: string,
	data: {
		password: string;
		Confirm_password: string;
	}
) {
	let config: any = {
		method: "post",
		url: adminResetPasswordEndpoint(reset_token),
		headers: {
			"Content-Type": "application/json",
		},
		data: data,
	};

	// console.log("Reset Admin Password");
	return config;
}

export function checkAdminEmail(email: string) {
	let config: any = {
		method: "get",
		url: checkAdminEmailEndpoint(email),
		headers: {},
	};

	// console.log("Check Admin Email in DB");
	return config;
}

export function getAdminDetailsByEmail(token: string, email: string) {
	let config: any = {
		method: "get",
		url: adminDetailsByEmailEndpoint(email),
		headers: {
			token: token,
		},
	};

	// console.log("Fetch Admin Details by Email");
	return config;
}

export function getAdminDetailsByID(user_id: string) {
	let config: any = {
		method: "get",
		url: adminDetailsByIDEndpoint(user_id),
		headers: {},
	};

	// console.log("Fetch Admin Details by ID");
	return config;
}

export function getUsersCountByRole(role: string, token: string) {
	let config: any = {
		method: "get",
		url: usersCountEndpoint(role),
		headers: {
			"Content-Type": "application/json",
			token: token,
		},
	};

	// console.log("Fetch Users Count for " + role);
	return config;
}
