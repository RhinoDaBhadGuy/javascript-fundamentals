// spread opertor
//const names = ["mary-jane", "collins", "josh", "justice", "chibuzor"];
//console.log(...names);//

let fruits = ["Apple", "Banana", "Cherry"];
//add fruit array to moreFruits1
// without using the ...opreator
let moreFruits1 = ["Dragonfruit", fruits, "Elderberry"];
//["Dragonfruit", ["Apple", "Banana", "Cherry",], "Elderberry"];//

//spread fruits array within morefruits array//
let moreFruits2 = ["Dragonfruit", ...fruits, "Elderbery"];
// ["Dragonfruits", ...fruits, "Elderbery"];
console.log(moreFruits1);
console.log(moreFruits2);