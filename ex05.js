function apprecierTemperature(temperature) {
	if (temperature >= 30) {
		return "caniculaire";
	} else if (temperature >= 20) {
		return "chaud";
	} else if (temperature >= 10) {
		return "doux";
	} else if (temperature >= 0) {
		return "frais";
	} else if (temperature < 0) {
		return "Glacial";
	}
}

console.log(apprecierTemperature(30)); // Résultat attendu : "Caniculaire"
console.log(apprecierTemperature(25)); // Résultat attendu : "Chaud"
console.log(apprecierTemperature(15)); // Résultat attendu : "Doux"
console.log(apprecierTemperature(0)); // Résultat attendu : "Frais"
console.log(apprecierTemperature(-7)); // Résultat attendu : "Glacial"
