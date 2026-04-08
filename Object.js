let obj = {
    name : "Esther",
    age : 25,
    profession : "Developer"
}
console.log(obj.name)

let employee = {
    name: "Tunde Emmanuel",
    role: "Frontend Developer",
    salary: 4500000
};

let newName = employee.name
let newRole = employee.role
console.log(newName)
console.log(newRole)

let courses = {
    CSC401 : "Data Structures",
    CSC402 : "Algorithms",
    CSC403 : "Opearting System",
    CSC404 : "Database System"
}

let {CSC401 : CSC400} = courses
console.log(CSC400)

let profile = { name: "Ada", age:25};
//copy and add new properities
let updatedprofile = {
    ...profile, 
    city : "Abuja"
};
console.log(updatedprofile)

const user = {
    name : "Esther",
    password: "12345",
    isMale: true,
    age: 25
}

console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))