// #### Task 1

// Create function `getDivisors` that takes a number as a parameter and returns an array of its divisors 
// (the numbers that divide the given number from 1 to the this number). 
// This function has to validate the input parameter, because function can accept only a number greater than 0.
// (To add a new element in existing array, use array.push(element) method.)

// ```
// // Push example:
// const arr = [1,2];
// console.log(arr); // [1,2]
// arr.push(5);
// console.log(arr) // [1,2,5];
// ```

// ```js
// getDivisors(12); // [1, 2, 3, 4, 6, 12]
// getDivisors("Content"); // Error: parameter type is not a Number
// getDivisors(0); // Error: parameter can't be a 0
// ```

// Now handle error and log message in console

const getDivisors = function(n){
    const arr = []
    if(typeof n === "number" && n>0){
        let result = 0
        for(let i=1;i<(n+1); i++){
        result = n % i
          if(result === 0){
            arr.push(i) 
            }
        }
        console.log(arr)
        
    }else if(n === 0){
        throw Error("parameter can't be a 0")
    }else{
        throw Error("parameter type is not a Number")
    }
    
}

try {
    getDivisors(12)
    getDivisors("Content")
    getDivisors(0)
} catch (error) {
    console.log(error.message)
}