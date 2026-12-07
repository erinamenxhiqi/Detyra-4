const buxhetiAkomodim = 96;
const buxhetiTransporti = 42;
const buxhetiUshqimi = 57;
const numriPersonave = 3;

const buxhetiTotal = buxhetiAkomodim + buxhetiTransporti + buxhetiUshqimi;
const pjesaPerPerson = buxhetiTotal / numriPersonave;

const personBuxheti = 80;
const buxhetiMbetur = personBuxheti - pjesaPerPerson;

console.log("Buxheti total për udhëtim është: " + buxhetiTotal + " euro");
console.log("Buxheti mbetur për personin është: " + buxhetiMbetur + " euro");