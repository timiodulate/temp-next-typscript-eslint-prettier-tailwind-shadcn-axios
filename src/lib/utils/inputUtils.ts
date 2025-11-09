export const changeFocus = (e: any) => {
	var numbersRegex = /^[0-9]+$/;
	let targetVal = e.target.value;

	Object.values(e.target.form).map((element: any, index: number) => {
		if (e.target.name === element.name) {
			if (targetVal.length > 0 && targetVal.match(numbersRegex)) {
				if (e.target.form[index].classList.contains("error")) {
					e.target.form[index].classList.remove("error");
				}

				e.target.form[index + 1].focus();
			} else {
				e.target.form[index].classList.add("error");
			}
		}
	});
};
