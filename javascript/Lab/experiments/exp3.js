//function definition :- it is a block of code that execute multiple times when called

function add(num1, num2){
    let result = num1 + num2;
    return result;
    console.log("Hello JS");//after return statement the code will not execute
}

console.log(add(2, 3));

function userMessage(userName){
    if(userName === undefined){
        console.log(`Please enter username`);
    } 
    return `${userName} just login!;`
}
console.log(userMessage("sanykta"));
//when string is empty output is undefined

function calculatePrice(...num1){//...spread operator or rest operator
    return num1;
}

console.log(calculatePrice(200,300,400));

const userName = {
    name : "sanykta",
    age : 21
}
function handleObject(obj){
    console.log(`Username is ${obj.name}`);
    console.log(`Age is ${obj.age}`);

}
handleObject(userName);

const arr = [1,2,3,4,5];
function handleArray(a){
    console.log(`first Array elements is ${a[0]}`);
}                                                                   
console.log(handleArray);

//ARROW FUNCTION =>  () => {}
//this keyword used for inform current contex
function myFun(){
    let name = "sanyukta";
    console.log(this.name);
    //console.log(this);


}
const addition = () => {
    let username = "sanyukta"
    console.log(username);
    console.log(this.username);
    //console.log(this);


}
const myFun1 = () => {
    let userName = "sanyukta";
    console.log(this);

}
addition();
myFun();
myFun1();

const addNums = (num1, num2) => {
    return num1, num2;
}
console.log(addNums(2,3));

//Activities
//write code for arrow function with 2 examples;
console.log("Activity 1");
const totalCalculate = (s1, s2, s3) => {
    let total = s1 + s2 + s3;
    return total;
}
console.log(totalCalculate(78,89,86));

const isVote = (age) => {
    if(age >= 18){
        console.log(`can Vote`);
    }
    else{
        console.log(`cannot Vote`);
    }
}
isVote(21);

//switch case code
console.log("Activity 2");
console.log(`1.Addition`);
console.log(`2.Subtraction`);
console.log(`3.Multiplication`);
console.log(`4.Division`);

let choice = 3;
switch(choice){
    case 1 :
        console.log(`3 + 2 =` + (3 + 2));
        break;
    case 2 :
        console.log(`5 - 3 = ` + 5 - 3);
        break;
    case 3 :
        console.log(`3 x 2 =` + (3 * 2));
        break;
    case 4 :
        console.log(`5 / 2 =` + (3 / 2));
        break;
}



//how to use truthy and falsy values with examples
console.log("Activity 3");
const username = "";

if (username) {
  console.log("Username is set."); 
} else {
  console.log("Username is empty.");
}

const name1 = "Sanyukta";
if (name1) {
  console.log("Name is set."); 
}

//how to use ternary operators in javascript
console.log("Activity 4");
const a = 10, b = 20;
const result1 = a > b ? a : b;
console.log(result1);

//write a code for how to use loops in array
console.log("Activity 5");
const array = ["sanyukta", "janhavi", "sakshi", "suraj", "rohit"];

for( let i = 0; i < array.length; i++){
    console.log(array[i]);
}
//for of and for in and all loops
console.log("Activity 6");
console.log("For Loop");
for ( let i = 1; i <= 10; i++){
    console.log(i);
}

console.log("While Loop");
let i = 5;
while(i >= 1){
    console.log(i);
    i--;
}

console.log("Do-While Loop");
let j = 1, num3 = 3;
do{
    console.log(j*num3);
    j++;
}while(j <= 10);

console.log("For-Of Loop");
const friuts = ['apple', 'banana', 'cherry', 'mango'];
for( const fruit of friuts){
    console.log(fruit);
}

console.log("For-In Loop");
const fullName = {
    userName : "Sanyukta",
    middleName : "Ramakant",
    lastName : "Kale"
}
let fName = ""
for(let k in fullName){
    fName += fullName[k] + " ";
}
console.log(fName);

// map() is used when you want to change every element in an array.
// Example of double the numbers in array
// map creates a new array 
// original array is remains unchanged

console.log("map() function");
let numbers = [1, 2, 3, 4, 5];

let doubled = numbers.map(function(num){
    return num * 2;
});

console.log(doubled);

//filter function
//filter() is used when you want to keep only certain elements based on a condition.
//Example of get Even Numbers form array.
console.log("filter() function");
let numbers1 = [1, 2, 3, 4, 5, 6];

let evens = numbers1.filter(function(num) {
  return num % 2 === 0;
});

console.log(evens);
