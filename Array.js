let items1 = "rice"
let items2 = "milo"
let items3 = "rice"

let items= ["milk","milo","rice"]
console.log(items[0])
console.log(items.length)
let index = items.indexOf("milk")
console.log(index)


//for each
let fruits =["apple","banana","orange","grape","mango"]
let names = ["esther","john","doe","jane","smith"]

fruits.forEach(function(fruit){
    console.log("I eat" + fruit)
})

names.forEach(function(name){
    console.log("TECH _CRUSH_2026_6" + name)
})

// map methods
let scores = [90, 80, 70, 60, 50]

let newScores = scores.map(x => {
    console.log("as a good teacher, i decided to add 5 marks to all my students")
    return x + 5
}) 
console.log(newScores)

//filter method
let Jambscores =[45, 72, 38, 90, 55, 29, 88]
// keep only scores that are 50 and aboce(passing scores)
let passingscores = Jambscores.filter(function(score){
    return score >= 50
});
console.log(passingscores)
    // arrow function
let students = ["esther", "john", "doe", "jane", "smith"]

let nameTag = students.map(function(tag) {
    return "TECH_CRUSH_2026_COHORT_6 " + tag
})

console.log(nameTag)

//find
const studentsName = ["John","Emmanuel","Ada", "Smith", "John"]
const found= studentsName.find(function(name){
  return name === "John"  
})
console.log(found)

//reduce
let cartprices = [1500, 800, 2200, 450, 2000];

let total = cartprices.reduce(function(acc, currentPrice){
    return acc + currentPrice;
}, 10000);
console.log(total)

//push, pop, shift, unshift

let colours = ["red", "blue","green"];
colours.push("yellow");
console.log(colours);

let lastcolour = colours.pop()
console.log(lastcolour);

let firstcolour = colours.shift();
console.log(firstcolour)
console.log(colours)

let newlength = colours.unshift("purple");
console.log(colours);
console.log(newlength);

