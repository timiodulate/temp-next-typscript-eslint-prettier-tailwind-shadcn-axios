import { useState } from "react";

const useToastToggle = () => {
	const [showToast, setShowToast] = useState(false);

	const [toastDetails, setToastDetails]: any = useState({
		message: "",
		bg: "bg-success",
	});

	const toggleToast = (msg: string, options?: any) => {
		const { bg }: any = options;

		setShowToast(true);

		setToastDetails({ message: msg, bg });
	};

	return { showToast, setShowToast, toastDetails, toggleToast };
};

export default useToastToggle;
