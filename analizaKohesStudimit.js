const eHene = 95;
const eMart = 80;
const eMerkure = 115;

const totaliMinutave = eHene + eMart + eMerkure;
const totaliOreve = totaliMinutave / 60;
const minutatMbetura = totaliMinutave % 60;

console.log("Totali i mësimit për tri ditë është: " + totaliMinutave + " minuta");
console.log("Totali në orë është: " + totaliOreve.toFixed(2) + " orë");
console.log("Minutat e mbetura pas ndarjes me 60 janë: " + minutatMbetura + " minuta");
