let myDate=new Date();
console.log(myDate.toString());

console.log(myDate.toISOString());
console.log(myDate.toDateString());
console.log(myDate.toDateString());
console.log(typeof myDate);

console.log(myDate.getUTCDay());//0-Sunday,6-Saturday
console.log(myDate.getDate());
console.log(myDate.getMonth());//0-January,11-December
console.log(myDate.getFullYear());
console.log(myDate.getHours());
console.log(myDate.getMinutes());
console.log(myDate.getSeconds());
console.log(myDate.getMilliseconds());
console.log(myDate.getUTCDate());
console.log(myDate.getTime());
 
//timestamp 
let my_Timestap=Date.now();
console.log(my_Timestap);
console.log(Date.now());//milliseconds 
console.log(Date.now()/1000);//seconds 


