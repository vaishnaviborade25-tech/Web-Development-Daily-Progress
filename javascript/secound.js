function add(num1, num2) {
    return num1 + num2;
}
console.log(add(10, 20));
let age = 21;
if (age >= 18) {
    console.log("You are eligible to drive");
} else {
    console.log("You are not eligible");
}
let marks = 85;
if (marks >= 90) {
    console.log("A+ grade");
} else if (marks >= 70) {
    console.log("A grade");
} else {
    console.log("B grade");
}

let day = 10;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("thrusday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("sunday");
        break;
    default:

        console.log("Invalid input")
}

let username = "vaishnavi";
let password = "12345";

if (username == "vaishnavi") {
    if (password == "12345") {
        console.log("Login Successful");
    } else {
        console.log("Incorrect Password");
    }
} else {
    console.log("Incorrect Username");
}

let Age = 60;
let isStudent = false;

if (Age >= 60 || isStudent === true) {
    console.log("YOU ARE ELIGIBLE FOR DISCOUNT");
} else {
    console.log("You are not eligible for discount");
}

let isAvailable = false;

if (isAvailable === true) {
    console.log("Product is available");
} else {
    console.log("Product is not available");
}

//loops
for (let i = 1; i <= 10; i++) {
    console.log(i)
}
//even numbers
for (let i = 0; i <= 20; i += 2) {
    console.log(i)
}

//for loop reverse order
for (let i = 10; i >= 0; i--) {
    console.log(i)                
}         

//sum
let sum=0;
for(let i=1; i<=10;i++){
    sum = sum + i
}
console.log(sum)
            
for(let i=1; i<=10;i+=2){
    sum = sum + i       
}                       
console.log(sum) 

//while loop

let num = 3;
while(num=20){
    console.log(num);
    num++;
    break;
}

//continue 
for(let i=1;i<=10;i++){
    if(i === 5 || i === 8){
        continue;
    }
    console.log(i);
}               

//exception Handling
let x = 10;
try{
    console.log(y);
}catch(error){
    console.log("an error has occured,below the details")
    console.log(error.name);
}

let X=1; y=0;                                              
try{                                                     
    console.log(X/y);                                      
}catch(error){                                           
    console.log("an error has occured,below the details")
    console.log(error.name);                             
}  

let filename = "abc.txt";

try {
    if (filename.endsWith(".txt")) {
        throw new Error("Text files are not allowed");
    }

    console.log("File is accepted");

} catch (error) {
    console.log("Error:", error.message);
}
