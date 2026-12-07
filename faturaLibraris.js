const cmimiLibrit = 12.50;
const sasiaLibrave = 3;

const cmimiFletores = 1.80;
const sasiaFletoreve = 4;

const cmimiTotalLibrave = cmimiLibrit * sasiaLibrave;
const cmimiTotalFletoreve = cmimiFletores * sasiaFletoreve;

const transporti = 2.50;

const cmimiTotal = cmimiTotalLibrave + cmimiTotalFletoreve + transporti;    

console.log("Libra: " + sasiaLibrave + " x " + cmimiLibrit.toFixed(2) + " € = " + kostoLibrave.toFixed(2) + " €");
console.log("Fletore: " + sasiaFletoreve + " x " + cmimiFletores.toFixed(2) + " € = " + kostoFletoreve.toFixed(2) + " €");
console.log("Nëntotali: " + nentotali.toFixed(2) + " €");
console.log("Transporti: " + transporti.toFixed(2) + " €");
console.log("TOTALI: " + totali.toFixed(2) + " €");