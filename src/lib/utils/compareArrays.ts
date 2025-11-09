export function compareArrays(arrayA: number[], arrayB: number[]) {
	const setA = new Set(arrayA ?? []);
	const setB = new Set(arrayB ?? []);

	// Find newly added numbers
	const added = arrayB?.filter((num: number) => !setA.has(num));

	// Find removed numbers
	const removed = arrayA?.filter((num: number) => !setB.has(num));

	return { added, removed };
}
