"use strict";
// Задача 4. Наперед задано у скрипті масив зі списком бажань.
// Після завантаження сторінки випадковим чином вибираються 3 і відображаються у окремих div (їх треба створити і додати на сторінку)
const whishesList = [
    "Бажання 1",
    "Бажання 2",
    "Бажання 3",
    "Бажання 4",
    "Бажання 5",
    "Бажання 6",
    "Бажання 7",
    "Бажання 8",
    "Бажання 9",
    "Бажання 10",
];
function getWishes(wishList) {
    for (let i = 0; i < 3; i++) {
        const randomNum = Math.floor(Math.random() * wishList.length);
        const wishesContainer = document.createElement("div");
        wishesContainer.className = "wish";
        wishesContainer.innerText = wishList[randomNum];
        document.querySelector(".solution__result")?.append(wishesContainer);
    }
}
getWishes(whishesList);
