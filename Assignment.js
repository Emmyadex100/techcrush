//SECTION 1(SUBSTRING AND SLICE)
// Extract Nigeria using substring
const str = "Nigeria is awesome";
const country = str.substring(0, 7);
console.log(country);

// Extract awesome using slice
const awesome = str.slice(11)
console.log(awesome);

// Get is using slice
const isWord = str.slice(8, 10); 
console.log(isWord); 

//SECTION 2(SPLIT)
// Split into an array using comma
const names = "John,Jane,Doe";
const namesArray = names.split(",");
console.log(namesArray); 

// Join with space instead
const namesWithSpace = namesArray.join(" ");
console.log(namesWithSpace);

// Split by "/"
const path = "/user/home/docs";
const pathArray = path.split("/");
console.log(pathArray);

// Get "home" using split & index
const homeFolder = pathArray[2];
console.log(homeFolder);

//SECTION 3(MIX)
// Get username using split
const email = "user@example.com";
const username = email.split("@")[0];
console.log(username);

// Check if it's a .com domain using endsWith()
const isComDomain = email.endsWith(".com");
console.log(isComDomain); 

// Replace "@" with "AT"
const replacedEmail = email.replace("@", "AT");
console.log(replacedEmail); SS