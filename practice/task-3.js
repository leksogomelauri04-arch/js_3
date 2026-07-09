// #### Task 3

// Write function `f` that takes a parameter from 1 to 7, and returns the day of the week in Georgian. This function has to validate the input parameter, function can accept only a number from 1 to 7.



// ```js
// f(1); // Sunday
// f(2); // Monday
// f(8); // Error: parameter should be in the range of 1 to 7
// f('1'); // Error: parameter type is not a Number
// ```


// Now handle error and log message in console

const f = function(n){
    if((typeof n === "number" && n >= 1 && n <= 7)){
        if(n === 1){
            console.log("sunday")
        }else if(n === 2){
            console.log("monday")
        }else if(n === 3){
            console.log("Tuesday")
        }else if(n === 4){
            console.log("Wednesday")
        }else if(n === 5){
            console.log("Thursday")
        }else if(n === 6){
            console.log("Friday")
        }else{
            console.log("Saturday")
        }
    }else{
        throw Error("parameter type is not a Number")
    }
}
try {
    f(1)
    f(2)
    f(3)
    f(8)
    f("1")
} catch (error) {
    console.log(error.message)
}