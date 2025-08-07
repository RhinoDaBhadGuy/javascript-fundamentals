// function declaration//
function myFunction(firstname = "Collins", lastname = "Chukwuemeka"){
    return "Hello" + " " + firstname + " " + lastname;
}
console.log(myFunction());

//function expression//
const square = function(p){
    return p*p;
}
console.log(square(9));

//IFFE//

(function(){
    console.log("Working.........................");
})();

 (function(firstname){
     console.log("Good Morning" + " " + firstname)
})("Collins");

// Arrow Functions// 
const calcAge = (birthYear) => {
    return 2045 - birthYear
};
const age1 = calcAge(2001);
const age2 = calcAge(2006);
console.log(age1);
console.log(age2);