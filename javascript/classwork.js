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

//operations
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

console.log(true);
console.log(+true);
console.log(+"");
true
1
0
//activity2=why it happens

let gamecounter=100;
gamecounter++;
console.log(gamecounter);

let score=200;
++score;
console.log(score);