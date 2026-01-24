function add(a, b){
    return a+b;
}

function subtract(a, b){
    return a-b;
}
function multiply(a, b){
    return a*b;
}
function divide(a, b){
    return a/b;
}
console.log('addition', add(5, 4));
console.log('subtraction', subtract(10, 6));
module.exports = { add, subtract, multiply, divide} ; 