export const formatDate = (
	date: string,
	options?: { get: "full" | "day" | "month" | "year" }
) => {
	console.log(date);
	if (!date) {
		return "";
	}
	const splittedDate = date?.split("-");

	let finReturn: string = date;
	if (options?.get == "year") {
		finReturn = splittedDate[0];
	} else if (options?.get == "month") {
		finReturn = splittedDate[1];
	} else if (options?.get == "day") {
		finReturn = splittedDate[2];
	}

	return finReturn;
};

export const getDateTuple = (date: string, empty?: boolean) => {
	console.log(date);
	if (empty) {
		return [
			"2025-01-01",
			{
				day: "1",
				month: "1",
				year: 2025,
			},
		];
	}

	if (!date || date == "") {
		return "";
	}

	return [
		date,
		{
			day: formatDate(date, {
				get: "day",
			}),
			month: formatDate(date, {
				get: "month",
			}),
			year: formatDate(date, {
				get: "year",
			}),
		},
	];
};
