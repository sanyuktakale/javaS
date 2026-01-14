//number->string
let num=33;
let num_string =String(num);

console.log(num_string);
console.log(typeof(num_string));

//string->number
let st="sakshi";
let st_no=Number(st);
console.log(st_no);
console.log(typeof(st_no));

let jj="36";
let number=Number(jj);
console.log(number);

/*activity=
1.conversion of all data types*/
 //Number Conversions
let n3 = true;
console.log(Number(n3)); 
// String Conversions
let s3 = null;
console.log(String(s3));
// Boolean Conversions
let b3 = "Hello";
console.log(Boolean(b3));


//arithmetic operations
console.log(2*2);
console.log(2/2);
console.log(2-2);
console.log(2+2);

//string addition
let str1="Hello";
let str2="sanyukta";
console.log(str1 + str2);

//imp note=java script only automatically convert a string to numbers in arithmetical operations.
console.log("1 "+ 2);
console.log("1 "+ 2+2);
console.log(1 + "2");
console.log(1 + 2 +"3");

console.log(true);//true
console.log(+true);//1
console.log(+"");//0

//activity2=why it happens
//This is about type conversion in JavaScript.
/*1.console.log(true); // true
true is a boolean
JavaScript prints it as it is

2.console.log(+true); // 1
+(unary operator) converts a value into a number
(true → 1
false → 0)
So, +true becomes 1

3.console.log(+""); // 0
"" is an empty string
+"" converts the string into a number
+"" → 0
*/


let gamecounter=100;
gamecounter++;
console.log(gamecounter);

let score=200;
++score;
console.log(score);