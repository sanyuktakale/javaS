/*notes on var , let ,const
There are three ways to declare variables: var, let, and const.

1.const =Used for fixed values
       and Cannot be re-declared or re-assigned.
// const a = 10;
//a =20;
// console.log(a);*/

//let and var =Used for variable values
// Can be re-assigned
// var= var can be re-declared and have Function scoped.
// let=let cannot be re-declared and have Block scoped ({ }).
  var a1=100;
  let b1=200;

{
   var a1=10;
   let b1=20;

    console.log(a1);
    document.writeln(a1);
    console.log(b1);
    document.writeln(b1);
}
console.log(a1);
document.writeln(a1);
console.log(b1);
document.writeln(b1);



//activity 1
console.log("Activity 1");
document.writeln("Activity 1"); //types of variables
let name1="Sanyukta"; //string
let age=20;     //number
let rollno="23UAM042"//string
let email="sakshikale026@gmail.com";//string
let undef;//undefined
let pass=null;//null
let istrue=true;//boolean

console.log(name1);
document.writeln(name1);
console.log(age);
document.writeln(age);
console.log(rollno);
document.writeln(rollno);
console.log(email);
document.writeln(email);
console.log(undef);
document.writeln(undef);
console.log(pass);
document.writeln(pass);

//activity 2
console.log("Activity 2");
document.writeln("Activity 2");
let num1=10;

if(num1%2==0){
    console.log("The number is even");
    document.writeln("The number is even");
}       
else{
    console.log("The number is odd");
    document.writeln("The number is odd");
}

//activity 3
console.log("Activity 3");
document.writeln("Activity 3");
let marks=85;

if(marks>=35){
    console.log("pass");
    document.writeln("pass");
}
else{
    console.log("fail");
    document.writeln("fail");
}

//activity 4
console.log("Activity 4");
document.writeln("Activity 4");

for(let i=1;i<=10;i++){
    console.log(i);
    document.writeln(i);
}

//activity 5
console.log("Activity 5");
document.writeln("Activity 5");
let a2=10;
b2=a2;
a2=20;
console.log(a2);//20
document.writeln(a2);
console.log(b2);//10
document.writeln(b2);


//activity 6
 //create a html file (exp1.html) and link this js file and run the file in browser 
 // and check the output in console and in browser.

//activity 7
//try to print variable values both in console and in browser using 
//console.log() and document.writeln() 
