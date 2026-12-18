"use strict";
// Задача 7.  Подорож складається з 3 етапів.
// На кожному етапі користувач може вибрати один з видів транспорту (авто, автобус, літак - випадаючий список), 
// харчування (сніданок, обід, вечеря – checkbоx) та одного з 3-х гідів(використати  - radio buttons). 
// Ціни визначте самі. Підрахувати загальну вартість.
function getCost() {
    const transportPrices = document.querySelectorAll(".form__transport_select");
    const foodAndGuidesPrices = document.querySelectorAll(".checkradio");
    const totalCost = document.getElementById("results");
    let totalSum = 0;
    // загальна ціна для транспорту
    for (const transportPrice of transportPrices) {
        totalSum += Number(transportPrice.value);
    }
    // загальна ціна для харчування і гідів
    for (const foodAndGuidesPrice of foodAndGuidesPrices) {
        if (foodAndGuidesPrice.checked) {
            totalSum += Number(foodAndGuidesPrice.value);
        }
    }
    totalCost.innerText = `Загальна вартість: ${totalSum}`;
}
const resultButton = document.querySelector(".result-btn");
resultButton.onclick = getCost;
