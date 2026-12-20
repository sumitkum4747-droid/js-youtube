// Dates

let myDate = new Date()
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(myDate.toJSON());
console.log(myDate.toLocaleString());
console.log(myDate.toLocaleDateString());

console.log(typeof myDate);

let myCreatedDate = new Date(2023, 0, 23)  // Here you notice that in JS month numbering starts with 0
console.log(myCreatedDate.toDateString());

myCreatedDate = new Date(2023, 0, 23, 1, 4)
console.log(myCreatedDate.toLocaleString());  // Now here time will be also printed in output

let myTimeStamp = Date.now()

console.log(myTimeStamp);  //It will print the milisecond from the 01/01/1987 till now
console.log(myCreatedDate.getTime());  // It will print exact milisecond value of that time
console.log(Math.floor(Date.now()/1000));  // It will print exact seconds from that standard date

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1); // +1 because in JS the month starts from 0
console.log(newDate.getDay());
