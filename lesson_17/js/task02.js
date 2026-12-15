"use strict";
// Задача 2. Створити клас, що дозволяє виконувати такі операції над масивами:
// - знаходження кількості додатних,
// - кількості від’ємних,
// - кількість входжень деякого числа (статичні методи)
class FindAmount {
    // constructor(){}
    static findPositiveAmountOfNumbers(array) {
        let count = 0;
        for (const item of array) {
            if (item > 0)
                count += 1;
        }
        return count;
    }
    static findNegativeAmountOfNumbers(array) {
        let count = 0;
        for (const item of array) {
            if (item < 0)
                count += 1;
        }
        return count;
    }
    static findOccurrencesAmountOfNumbers(array, num) {
        const occurences = array.filter((value) => value === num);
        return occurences.length;
    }
}
const numArray = [0, 5, -1, 4, -5, 10, 5, 20, -100, 5];
const positiveNumbers = FindAmount.findPositiveAmountOfNumbers(numArray);
const negativeNumbers = FindAmount.findNegativeAmountOfNumbers(numArray);
const occurencesAmount = FindAmount.findOccurrencesAmountOfNumbers(numArray, 5);
document.write(`Масив з числами: ${numArray.join(', ')}<br>`);
document.write(`Кількість додатних чисел: ${positiveNumbers}<br>`);
document.write(`Кількість від'ємних чисел: ${negativeNumbers}<br>`);
document.write(`Кількість входжень числа 5: ${occurencesAmount}<br>`);
