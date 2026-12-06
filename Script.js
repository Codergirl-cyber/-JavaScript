/* Operators and conditional statements */
//Arithmetic operators
let a = 10;
let b = 5;
console.log("a+b=",a + b);
console.log("a-b=",a-b);
console.log("a*b=",a*b);
console.log("a/b=",a/b);
console.log("a%b=",a%b); //modulus 
console.log("a**b=",a**b); //exponential
// unary operators
let c = 10;
console.log("++c=",++c); //pre increment
console.log("c++=",c++); //post increment
console.log("c=",c);
console.log("--c=",--c); //pre decrement
console.log("c--=",c--); //post decrement
console.log("c=",c);
//assignment operators
let d = 10;
d += 5; //d = d + 5 (+= is one operator so no need to have a space between them)
console.log("d=",d);
d -= 5; //d = d - 5
d *= 5; //d = d * 5
d /= 5; //d = d/5
d %= 5; //d = d%5
d **= 5; //d = d**5
//comparison operators
console.log("a==b",a==b); //returns a boolean value
console.log("is a not equal to b?",a!=b);
// in js strings can ne converted into numbers and if we don't want that to happen we can use === and !== operators(in case of diff data types)
console.log("a>=b",a>=b);
//logical operators
let cond1 = a>5;
let cond2 = b<5;
let cond3 = b<=5;
console.log(cond1 && cond2); //logical AND 
console.log(cond1 && cond3);
console.log(cond1 || cond2); //logical OR
console.log(!(cond1 || cond3)); //logical NOT
//conditional statements
let age = 18;
if(age>=18){
    console.log("can vote");
}
 //theme toggle
 let mode = "dark";
 let color;
 // if statement
 if (mode == "dark") {
    color = "black";
 }
 if (mode == "light") {
    color = "while";
 }
console.log(color);

// if else statement
if (mode == "dark") {
    color = "black";
}
 else {
    color = "while";
}
 
 console.log(color);

 //if a number is even or odd
 let num = 5;
 if(num%2===0){
    console.log("even");
 }
 else{
    console.log("odd");
 }
 //syntax -> rules
 //else if statement
 let num2 = 0;
 if(num2===0){
    console.log("zero");
 }
 else if(num2%2===0){
    console.log("even");
 }
 else{
    console.log("odd");
 }
 //ternary operator
 let num3 = 5;
 let result = num3%2 ===0 ? "even" : "odd"; // condition ? true : false
 console.log(result);
  
 //mdn documentation : good habit to read 
 //switch statement ( not really used)
 /* syntax
 switch(expression){
  cases : 
  break;
    deafault:
.......} */

//get user to enter a number using prompt and check if the number is multiple of 5 or not
/*prompt("enter a number:");
if(num%5===0){
    console.log("yes");
} else {
    console.log("no");
}*/
//write a code that will grade students based on their scores
prompt("enter your score:");
let score= 85;
if(score>=90 && score<=100){
    console.log("A");
}
else if (score>=80 && score<90){
    console.log("B");
}
else if(score>=70 && score<80){
    console.log("C");
}
else {
    console.log("you litrally failed acc to asian parents");
}