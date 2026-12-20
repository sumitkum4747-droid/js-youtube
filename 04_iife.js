// Immediately Invoked Function Expression (IIFE)

// Named IIFE
(function chai(){
    console.log("DB CONNECTED");
})();

// UnNamed IIFE
((name) => {
    console.log(`DB2 CONNECTED ${name}`)    
})("Sumit");