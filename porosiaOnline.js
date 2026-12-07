const dyProdukte = 35;
const produkti1 = 24;
const produkti2 = dyProdukte - produkti1;

const cmimiPaZbritje = produkti1 + produkti2;

const zbritja = cmimiPaZbritje * 15 / 100;

const cmimiMeZbritje = cmimiPaZbritje  - zbritja;

const transporti = 4;

const cmimiTotal = cmimiMeZbritje + transporti;

console.log("Çmimi total per dy produktet eshte: " + dyProdukte + " euro");
console.log("Çmimi i produktit te pare eshte: " + produkti1 + " euro");
console.log("Çmimi i produktit te dyte eshte: " + produkti2 + " euro");
console.log("Çmimi pa zbritje eshte: " + cmimiPaZbritje + " euro");
console.log("Zbritja eshte: " + zbritja + "euro");
console.log("Çmimi me zbritje eshte: " + cmimiMeZbritje + " euro");


