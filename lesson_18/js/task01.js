"use strict";
// Задача 1. Розробити калькулятор
function getResult(operator) {
    // отримуємо значення з інпутів
    const firstNum = Number(document.getElementById("first")?.value);
    const secondNum = Number(document.getElementById("second")?.value);
    const resulInput = document.getElementById("result"); // інпут для виведення результату (як на зображенні)
    let result = 0;
    switch (operator) {
        case "sum":
            result = firstNum + secondNum;
            break;
        case "subtraction":
            result = firstNum - secondNum;
            break;
        case "multiplication":
            result = firstNum * secondNum;
            break;
        case "division":
            result = firstNum / secondNum;
            break;
    }
    resulInput.value = result.toString();
}
document.getElementById("sum").onclick = () => getResult("sum");
document.getElementById("subtraction").onclick = () => getResult("subtraction");
document.getElementById("multiplication").onclick = () => getResult("multiplication");
document.getElementById("division").onclick = () => getResult("division");
