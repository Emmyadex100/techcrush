// length of sting
let stringtext = "This is a class on string methods"
console.log(stringtext)

let capitalletter = stringtext.toUpperCase()
let smalletter = stringtext.toLowerCase()
console.log(capitalletter)

let str = "   Hello, World!   "
let trimmedstr = str.trim()
let fronttrimmedstr = str. trimStart()
let endTrimedStr= str.trimEnd()
console.log(trimmedstr)
console.log(fronttrimmedstr)
console.log(endTrimedStr)


let signupNAme= "   Esther"
let signinName= "Esther"


//indexof and includes
let user_email= "ogbuuzoma413@techcrush@gmail.com"
let email_index= user_email.indexOf ("@")
console.log(email_index)

let email_contains_at = user_email.includes("@")
console.log(email_contains_at)

let userName = "techCrush Esther 6"
let starts = userName.startsWith("techCrush")//
console.log(starts)

let ends = userName.endsWith("6")
console.log(ends)