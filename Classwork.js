// question 1: Using the map method. create a new array where each number is doubled
const numbers = [1, 2, 3, 4, 5];

const doublednumbers = numbers.map(function(number){
   return number + number
})
console.log(doublednumbers)

//question 2 : return scores greater than or equal to 300
const scores = [250, 300, 350, 200, 400, 180, 160]
const filterscores = scores.filter(function(score){
    return score >= 300
})
console.log(filterscores)

//question 3: get me sum of all items in the array
const sum = [2000, 300, 200, 100, 600]
const allitems = sum.reduce(function(acc, totalprice){
    return acc + totalprice
}, 0)
console.log(allitems)

//add green to the end of the array and remove red from the array
const colours = ["blue", "yellow","red"];
const addcolours = colours.push("green")
console.log(colours)

const removered = colours.pop()
console.log(colours)