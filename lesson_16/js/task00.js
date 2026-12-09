"use strict";
// Задача 0. Наплічник. Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10кг.
class Backpack {
    #weight = 0;
    #items = 0;
    constructor(items) {
        this.Items = items;
    }
    get Items() {
        return this.#items;
    }
    set Items(newItemWeight) {
        if (this.#weight + newItemWeight > 10) {
            throw new Error("Загальна вага перевищує 10кг");
        }
        this.#weight += newItemWeight;
        this.#items += 1;
    }
    get Weight() {
        return this.#weight;
    }
}
try {
    const backpack = new Backpack(5);
    backpack.Items = 3;
    document.write(`${backpack.Items}`);
}
catch (error) {
    document.write(`${error?.message}`);
}
