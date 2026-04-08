//syntax error(function)
//let add = (5+3
//console.log(add)

//reference error
//let nme= "emmanuel"
//console.log(name)

// type error
//you used a in a wrong way


try{
    //code that might fail goes here
    let result = 10 / 0;
    console.log(result);
    undefinedFunction(); // This will cause an error!
    console.log("This line will not run.");
}catch(error){
    // This runs ONLY if something goes wrong
    console.log("An error occured: " + error.message);  
}
console.log("The program continues here.");
