//var c = 300
let a = 300
if (true) {
    let a = 10
    const b = 20
    // console.log("INNER: ", a);
    
}



// console.log(a);
// console.log(b);
// console.log(c);


function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

     two()

}

// one()

if (true) {
    const username = "hitesh"
    if (username === "hitesh") {
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website);
}

// console.log(username);


// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))  // output : 6

function addone(num){
    return num + 1
}



addTwo(5)  // error (This happens because addTwo is not function declaration it is function expression and it called before defining it)
const addTwo = function(num){
    return num + 2
}

// This will work when written as

// const addTwo = function(num){
//     return num + 2
// }
// console.log(addTwo(5))  // Output : 7