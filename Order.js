
//Create Variables
let customerName = "Adewumi Emmanuel";
let customerAge = 45;
let booktitle = "Javascript Basics";
let bookprice = 70000;
let quantity = 5;
let role = "Student";
let isStudent = role === "Student";


//Arithmetic Operators
Totalprice = bookprice * quantity;
console.log(Totalprice);

//Comparison Operators
let isAdult = 18 >= customerAge;
let buyingManyBooks= 3 < quantity;
let isBookFiveThousand = 5000 === bookprice;

//Use a Non-Primitive Data type
const Customerorder = {
    customerName: "Adewumi Emmanuel", 
    booktitle: "Blessed art thou",
    quantity: 5,
    Totalprice:"70000 * 5"
}

//Print the Results
console.log("Customer Name:" + customerName);
console.log("Book Title:" + booktitle);
console.log("Total Price:" + Totalprice);
console.log("Is Customer an Adult:" + isAdult);
console.log ("Buying More than 3 Books?" + buyingManyBooks);
console.log ("Is Book Price 5000?" + isBookFiveThousand);