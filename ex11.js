function trouverMoinsCher(tabProduits) {
	let actu = 0;
	let test = 0;
	for (let i = 0; i < tabProduits.length; i++) {
		if (tabProduits[i].prix > actu) {
			actu == tabProduits[i].prix;
		}
	}
	for (let i = 0; i < tabProduits.length; i++) {
		if (tabProduits[i].prix == actu) {
			test === i;
		}
	}
	return tabProduits[test];
}

console.log(
	trouverMoinsCher([
		{ nom: "Télévision", prix: 499 },
		{ nom: "Casque audio", prix: 89 },
		{ nom: "Smartphone", prix: 649 },
	]),
);
// Résultat attendu : { nom: "Casque audio", prix: 89 }

console.log(
	trouverMoinsCher([
		{ nom: "Souris", prix: 25 },
		{ nom: "Clavier", prix: 75 },
	]),
);
// Résultat attendu : { nom: "Souris", prix: 25 }
