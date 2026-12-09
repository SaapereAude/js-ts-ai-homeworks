"use strict";
// Задача 1. Магазин. Клас із полями #stock (масив з товарами (назва, кількість)) і #revenue.
// 			 Дозвольте продавати товар, якщо є запас.
class Store {
    #stock; //Склад товарів (масив з об'єктами)
    #revenue = 0; //Дохід (я не дуже зрозумів що робити з цим полем, тому зробив метод buy() щоб додавати суму до доходу, з цієї ж причини додав ще одну властивість (price) для об'єкту товара)
    constructor(stock) {
        this.#stock = JSON.parse(JSON.stringify(stock));
    }
    get Revenue() {
        return this.#revenue;
    }
    // мабуть тут теж було б добре зробити сеттер, але сеттер приймає лише 1 параметр (який я міг зробити за допомогою деструктуризації у сеттері Stock),
    // також тут вносяться зміни в два поля, а не в одне
    // але для практики мабуть добре зробити обидва варіанти
    buy(name, count) {
        //Знаходимо товар у масиві об'єктів
        const findProduct = this.#stock.find((product) => product.name === name);
        console.log(findProduct);
        // Перевіряємо чи такий товар існує
        if (findProduct) {
            // Якщо такий товар існує, то тоді перевіряемо чи достатня його кількість.
            if (findProduct.count < count || findProduct.count <= 0 || count <= 0) {
                throw new Error(`Заданої кількості товару ${name} наразі немає на складі. Кількість ${name} на складі: ${findProduct.count} <br><br>`);
            }
            else {
                // Якщо кількість достатня, то тоді:
                //  1) рахуємо суму скільки буде коштувати задана кількість товару і додаємо її до загального доходу #revenue
                const totalSumPerProduct = findProduct.price * count;
                //  2) вітаємо з покупкою
                document.write(`Вітаємо з покупкою! Ваш чек: ${findProduct.name}: ${count}шт. x ${findProduct.price}<br> Загальна сума: ${totalSumPerProduct}<br><br>`);
                //  3) віднімаємо вказану користувачем кількість від загальної кількості цього товару на складі
                findProduct.count -= count;
                console.log(findProduct);
                // 4)Додаємо суму прибутку до загального прибутку магазину
                this.#revenue += totalSumPerProduct;
                console.log(this.#revenue);
            }
        }
        else {
            throw new Error(`Товару ${name} немає в асортименті <br><br>`);
        }
    }
    set Stock({ name, count }) {
        const foundProduct = this.#stock.find((product) => product.name === name);
        if (foundProduct) {
            if (count <= 0) {
                throw new Error("Кількість товару яку ви хочете додати на склад на може дорівнювати 0 або бути від'ємною. <br><br>");
            }
            else {
                foundProduct.count += count;
                document.write(`Ви додали ${count} до позиції "${foundProduct.name}". Тепер на складі є ${foundProduct.count} шт<br><br>`);
            }
        }
        else {
            throw new Error("Такого товару у нас немає в асортименті<br><br>");
        }
    }
    // Виводимо асортимент магазину на сторінку
    toString() {
        return this.#stock
            .map((product, i) => `${i + 1}. ${product.name} - Ціна: ${product.price}грн, На складі: ${product.count}`)
            .join(", <br>");
    }
}
const products = [
    {
        name: "Apple",
        count: 100,
        price: 5,
    },
    {
        name: "Grapes",
        count: 50,
        price: 10,
    },
    {
        name: "Watermelon",
        count: 20,
        price: 50,
    },
];
// Створюємо єкземпляр класу
try {
    const store = new Store(products);
    document.write(`${store} <br><br>`);
    // Купляємо товари:
    //успішна покупка
    try {
        store.buy("Apple", 5);
    }
    catch (error) {
        document.write(error.message);
    }
    // взагалі немає в асортименті
    try {
        store.buy("Pineapple", 1);
    }
    catch (error) {
        document.write(error.message);
    }
    // немає такої кількості на складі
    try {
        store.buy("Grapes", 51);
    }
    catch (error) {
        document.write(error.message);
    }
    document.write(`Дохід магазину після покупок: ${store.Revenue}<br><br>`);
    document.write(`Стан товарів на складі після покупок:<br> ${store} <br><br>`);
    try {
        store.Stock = {
            name: "Apple",
            count: 1000,
        };
    }
    catch (error) {
        document.write(error.message);
    }
    try {
        store.Stock = {
            name: "Pineapple",
            count: 1000,
        };
    }
    catch (error) {
        document.write(error.message);
    }
    try {
        store.Stock = {
            name: "Grapes",
            count: 0,
        };
    }
    catch (error) {
        document.write(error.message);
    }
    document.write(`Стан товарів на складі після поповнення складу: <br>${store} <br><br>`);
}
catch (error) {
    document.write(error.message);
}
