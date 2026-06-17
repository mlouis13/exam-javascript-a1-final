function elementsCommuns(tab1, tab2) {
	let newTab = [];
	for (let i = 0; i < tab1.length; i++) {
		if (tab2.includes(tab1[i])) {
			newTab.push(tab1[i]);
		}
	}
	return newTab;
}

console.log(elementsCommuns([1, 2, 3], [2, 3, 4])); // Résultat attendu : [2, 3]
console.log(elementsCommuns([1, 2, 3, 4], [5, 6])); // Résultat attendu : []
console.log(elementsCommuns(["a", "b", "c"], ["c", "a"])); // Résultat attendu : ["a", "c"]
