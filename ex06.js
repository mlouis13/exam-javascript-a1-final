function niveauPile(pourcentage) {
	if (pourcentage < 10) {
		return "critique";
	} else if (pourcentage < 30) {
		return "faible";
	} else if (pourcentage < 80) {
		return "correct";
	} else if (pourcentage >= 80) {
		return "plein";
	}
}

console.log(niveauPile(5)); // Résultat attendu : "Critique"
console.log(niveauPile(20)); // Résultat attendu : "Faible"
console.log(niveauPile(50)); // Résultat attendu : "Correct"
console.log(niveauPile(95)); // Résultat attendu : "Plein"
