"use strict";
// Задача 2. Розробити функцію, у яку передають об’єкт (день, місяць, рік). Визначити, який буде рік через N місяців.
const userDate = {
    day: 30,
    month: 11,
    year: 2026,
};
function getShiftedYear({ month, year }, numberOfMonths) {
    let sumMonth = month + numberOfMonths;
    let shiftedYear = year + Math.floor(sumMonth / 12);
    return shiftedYear;
}
const months = parseInt(prompt("Вкажіть число місяців="));
const shiftedYear = getShiftedYear(userDate, months);
alert(`Через ${months} місяців буде ${shiftedYear} рік`);
