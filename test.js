// pratice test
let str ="Coding is fun"
//extract the word coding
let slicestr = str.slice(0,6)
console.log(slicestr)

let fun = str.substring(10, 13)
console.log(fun)
let is = str.slice(7,9)
console.log(is)

//challenge 2
const colours= "red, green, blue"
const splitcolours= colours.split(",")
const joincolours= splitcolours.join("-")
console.log(splitcolours)
console.log(joincolours)

const url = "/api/v1/users";
const slash = url.split ("/")
const v1Index = slash[2]
console.log(slash)
console.log(v1Index)

const MatricNumber = "TECHCRUSH-ESTHER-2026"
const splitmatric = MatricNumber.split("-")
console.log(splitmatric[1])