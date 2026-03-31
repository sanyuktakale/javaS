let date = new Date(); // Current date & time
console.log(date); 

console.log(date.getFullYear());   // get Year
console.log(date.getMonth() + 1);  // get Month start from 0=January
console.log(date.getDate());        // get Day of month
console.log(date.getDay());         // get Day of week start from=Sunday

console.log(date.getHours());       // Get Hours 
console.log(date.getMinutes());     // Get Minutes
console.log(date.getSeconds());     // Get Seconds 
console.log(date.getMilliseconds()); // Get Milliseconds

let d = new Date();

d.setFullYear(2025);   // Set year
d.setMonth(5);         // Set month
d.setDate(15);         // Set day
d.setHours(10);        // Set hours
d.setMinutes(30);      // Set minutes
d.setSeconds(45);      // Set seconds

//Date formates
console.log(d.toString());
console.log(d.toDateString());
console.log(d.toTimeString());
console.log(d.toLocaleString());

//create date object
console.log(new Date("2025-01-01"));        // From date string
console.log(new Date(2025, 0, 1));          // Year, Month, Day
console.log(new Date(2025, 0, 1, 10, 30));  // Year, Month, Day, Time

//timestamps
console.log(Date.now()); // Current timestamp in milliseconds
console.log(date.getTime()); // Timestamp of current date