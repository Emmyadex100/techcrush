// Question 1
// forEach runs a function on each item
const numberrs = [2, 4, 6, 8, 10];
numberrs.forEach(function(num) {
  console.log(num * 2);
});

//Question 2
const names = ["Esther", "John", "Ada", "Mike"];
names.forEach(function(name) {
  console.log(`Hello ${name}!`);
});

//Question 3
// map creates a NEW array
const numberss = [1, 2, 3, 4, 5];
const squaredNumbers = numberss.map(function(num) {
  return num * num;
});
console.log(squaredNumbers);

//Question 4
// Apply 10% discount (multiply by 0.9)
const prices = [100, 200, 300];
const discountedPrices = prices.map(function(price) {
  return price * 0.9;
});
console.log(discountedPrices);

//Question 5
// filter returns only values that pass the condition
const numb = [5, 12, 8, 20, 3];
const greaterThanTen = numb.filter(function(num) {
  return num > 10;
});
console.log(greaterThanTen);

//Question 6
// Keep only ages 18 and above
const ages = [15, 22, 17, 30, 18];
const adults = ages.filter(function(age) {
  return age >= 18;
});

console.log(adults);

//Question 7
// First; filter numbers greater than 20
const numbers = [10, 15, 20, 25, 30];
const filtered = numbers.filter(function(num) {
  return num > 20;
});

// Second: double the remaining numbers
const result = filtered.map(function(num) {
  return num * 2;
});

console.log(result);