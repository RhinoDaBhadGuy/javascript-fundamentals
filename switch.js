var scoreDolphin = Math.trunc((97 + 112 + 101) / 3);
var scoreKoalas = (109 + 95 + 123) / 3;
console.log("Dolphin score " + scoreDolphin);
console.log("Koalas score " + scoreKoalas);

switch (true) {
    case scoreDolphin > scoreKoalas && scoreDolphin >= 100:
        console.log("Dolphin wins");
        break;
    case scoreKoalas > scoreDolphin && scoreKoalas >= 100:
        console.log("Koalas win....");
        break;
    case scoreDolphin === scoreKoalas && scoreDolphin >= 100 && scoreKoalas >= 100:
        console.log("Draw");
        break;
    default:
        console.log("No one wins.");
}