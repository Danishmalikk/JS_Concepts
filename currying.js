

// currying is ->> currying is a transformation of the arguments of function in a series of function where each argument take only once. 
//Currying is an advanced technique of working with functions. It’s used not only in JavaScript, but in other languages as well.
// suppose i.e. 

function add(a, b) {
  return a + b;
}
// To curry this function, you would transform it into:
// JavaScript
function curriedAdd(a) {
    console.log("a", a)
    return function(b) {
      console.log("b", b)
    return a + b;
  };
}

const addFive = curriedAdd(4)
const result = addFive(3)
console.log(result)

// Currying is an advanced technique of working with functions. It’s used not only in JavaScript, but in other languages as well.


function curry(f) { 
    console.log("a function....", f)
    return function(a) { 
        return function (b) {
            console.log("a or b", a, b) 
            return f(a,b); 
        }
    }
}

function sum(a, b) { 
    return a+b; 
}

let curriedSum = curry(sum)
console.log(curriedSum(4+2))