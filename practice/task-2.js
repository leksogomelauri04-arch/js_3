// #### Task 2

// Write function `f` that returns the sum of all parameters. The list of parameters can be any. This function has to validate input parameters, because function can accept only numbers.

// ```js
// f(1,2,3); // 6
// f(1,1,1,1,1,1,1,1); // 8
// f(1,2,'s',4); // Error: all parameters type should be a Number
// ```


// Now handle error and log message in consoleww
const f = function(...items){
    sum = 0
    for(item of items){
        if(typeof item === "number"){
            sum +=item
        }else{
            throw Error("all parameters type should be a Number")
        }
    }
    return sum;
}
try {
    console.log(f(1,2,3))
    console.log(f(1,1,1,1,1,1,1,1))
    console.log(f(1,2,'s',4))
} catch (error) {
    console.log(error.message)
}