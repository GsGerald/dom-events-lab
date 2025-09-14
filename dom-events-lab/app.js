/*-------------------------------- Constants --------------------------------*/
const display = document.getElementById("display");
/*-------------------------------- Variables --------------------------------*/
let currentNumber = '  ';
let previousNumber = '';
let operator = '';
/*------------------------ Cached Element References ------------------------*/
const buttons = document.querySelectorAll('.button');

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach(button => {
    button.addEventListener('click', () => {
        handleButtonClick(button.textContent);
    })
})
/*-------------------------------- Functions --------------------------------*/
function appendToDisplay(input) {
    display.value += input;
}


function add(num1, num2) {
    return num1 + num2;
}
function subtract(num1, num2) {
    return num1 - num2;
}
function multiply(num1, num2) {
    return num1 * num2;
}
function divide(num1, num2) {
    if (num2 === 0) {
    return "cannot divide by zero"
    }
    return num1 / num2;
}