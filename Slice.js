// Slice and substring
let testString = "My name is Esther"
let slicedString = testString.slice(-5)
let substringString = testString.substring(-5)
console.log(slicedString)
console.log(substringString)

//the difference are the negative numbers

// replace and replace All
const text ="Esther is a techie. Esther loves coding and Esther loves teaching"
const replacedtext = text.replace("Esther", "She")
const replacedAlltext = text.replaceAll("Esther","She")
console.log(replacedtext)
console.log(replacedAlltext)

const msg= "  Hello, WORLD!";
const strimmed= msg.trim()
const Startrim= msg.trimStart()
const endstrim = msg.trimEnd ()
const uppercase = msg.toUpperCase ()
const lowercase = msg. toLowerCase ()
const index = msg.indexOf("WORLD!")
const replaceword = msg.replace("WORLD", "Nigeria")
const replaceallword = msg.replaceAll ("L", "1")
const slice = msg.slice(3, 8)
console.log(strimmed)
console.log(Startrim)
console.log(endstrim)
console.log(uppercase)
console.log(lowercase)
console.log(index)
console.log(replaceword)
console.log(replaceallword)
console.log(slice)

// split
const sentence =  "LANGUAGES: Javascript, Phyton, Java, C++"
let splitsentence = sentence.split ("")
console.log(splitsentence)