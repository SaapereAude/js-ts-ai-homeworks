"use strict";
// Задача 0. Дано два об’єкта. Обидва містять масив цілих чисел.
//  При цьому у одному з них є функція знаходження суми,
// а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням.
// Використати обидва методи стосовно обидвох об’єктів (використати call, apply)
const obj1 = {
    numbersList: [21, 36, 12, 15, 5, 30, 50, 77, 25, 17],
    getSum: function () {
        return this.numbersList.reduce((previousNumber, currentNumber) => previousNumber + currentNumber, 0);
    },
};
const obj2 = {
    numbersList: [10, 13, 500, 36, 72, 65, 23, 93, 59, 7],
    multiplyMinMaxRange: function (minNum, maxNum) {
        return this.numbersList.reduce((multNumber, currentNumber) => {
            if (currentNumber >= minNum && currentNumber <= maxNum) {
                return multNumber * currentNumber;
            }
            else {
                return multNumber;
            }
        }, 1);
    },
};
// obj1
const sumNumbersInObj1 = obj1.getSum();
document.write(`1. Сума чисел в масиві першого об'єкту ${sumNumbersInObj1} <br>`);
const multCallMinMaxInObj1 = obj2.multiplyMinMaxRange.call(obj1, 21, 50);
document.write(`2. Добуток чисел між мінімальним і максимальним в масиві першого об'єкту за допомогою .call(): ${multCallMinMaxInObj1}<br>`);
const multApplyminMaxInObj1 = obj2.multiplyMinMaxRange.apply(obj1, [21, 50]);
document.write(`3. Добуток чисел між мінімальним і максимальним в масиві першого об'єкту за допомогою .apply(): ${multApplyminMaxInObj1}<br><br>`);
// obj2
const sumCallNumbersInObj2 = obj1.getSum.call(obj2);
document.write(`4. Сума чисел в масиві другого об'єкту за допомогою .call(): ${sumCallNumbersInObj2} <br>`);
const sumApplyNumbersInObj2 = obj1.getSum.apply(obj2);
document.write(`5. Сума чисел в масиві другого об'єкту за допомогою .apply(): ${sumApplyNumbersInObj2} <br>`);
const multCallMinMaxInObj2 = obj2.multiplyMinMaxRange(23, 500);
document.write(`6. Добуток чисел між мінімальним і максимальним в масиві другого об'єкту : ${multCallMinMaxInObj2} <br>`);
