function printMyName(){
    console.log("Sumit")
    console.log("Sumit")
    console.log("Sumit")
    console.log("Sumit")
}

printMyName()   // Output : print Sumit 4times
// Its just an example how fuction works.

// creating function which takes no. as input and print sum of that two numbers
function addTwoNumbers(n1, n2){
    console.log(n1 + n2);
}
// calling function 
addTwoNumbers(2.5,5.5)  // Output : 7

// New Example of function for better understanding
function userLogIn(username){
    if(!username){
        console.log("Please Enter Username")
        return
    }
    return `${username} just logged in`
}

console.log(userLogIn("Sumit"))  // Output : Sumit just logged in
console.log(userLogIn())   // Output : undefined


// If you don't know customer will add howmany items in cart whenever they add item to cart one space should be created for that "..." is there
// a function without Rust(...)
// function calculateCartprice(num1){
//     return num1
// }
// console.log(calculateCartprice(10,20,30,40))  // Output : 10 
// Only one or the first item will be printed as output because only one variable or parameter is given in function

// a function with Rust(...)
function calculateCartprice(...num1){
    return num1
}
console.log(calculateCartprice(10,20,30,40))   // Output : [ 10, 20, 30, 40 ]
console.log(calculateCartprice(400,500,700,800,200))   // Output : [ 400, 500, 700, 800, 200 ]
// if you put (...) in parameter of any function it take any no. of input which you want

// One more example with some changes which you should know
function calculateCartPrice2(val1, val2, ...num){
    return num
}
console.log(calculateCartPrice2(400,500,700,800,200))  // Output : [ 700, 800, 200 ]
// This happens because 400 and 500 taken by val1 and val2 respectively and in function there is only "return num"


// Now invloving object and array in function
// 1.Object
const user = {
    username : "Sumit",
    roll : 251
}

function handleObject(userinfo){
    return `${userinfo.username} have roll ${userinfo.roll}`
}

console.log(handleObject(user))
console.log(handleObject({
    username : "Sumant",
    roll : 252
}));

// 2.Array
const myNewArray = [10, 20, 30, 40, 50]

function returnSecondValue(inputArray){
    return inputArray[1]
}
console.log(returnSecondValue(myNewArray))
console.log(returnSecondValue([100, 200, 300, 400]))
