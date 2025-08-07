const users = ["josh", "astro", "Kuye", "chibuzor", "big-t",  90, 100, true]
console.log (users [users.length -2]);
console.log(users [1])
// Basic array methods
users.push("justice") // add element to the end of an array
console.log (users);
users.unshift ("chioma");
console.log (users);
users.shift();
console.log (users);
console.log (users.indexOf ("Kuye"));
users.pop();
console.log (users);
console.log (users.includes ("Kuye"));
users.splice(3, 1, "Collins");
console.log (users);