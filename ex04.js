function plusPetit(a, b) {
	if (a < b) {
		return a;
	} else {
		return b;
	}
}

console.log(plusPetit(10, 3)); // Résultat attendu : 3
console.log(plusPetit(7, 42)); // Résultat attendu : 7
console.log(plusPetit(5, 5)); // Résultat attendu : 5
