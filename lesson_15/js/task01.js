"use strict";
// Задача 1. 	Створити об’єкт «Тир». У масиві зберігаються 1, якщо у цьому квадраті є заєць і 0 в іншому випадку.
// Поля(властивості):
// 	1. Масив, у якому зберігається поле з зайцями
// Методи (дії):
// 1. Метод пострілу (задається позиція пострілу).
// 2. Виведення ігрового поля
class ShootingRange {
    constructor(targetsCount, fieldSize) {
        this.targetsCount = targetsCount;
        this.fieldSize = fieldSize;
        // Генеруємо поле і зберігаємо його у властивості об'єкта
        this.shootingRange = this.generateShootingRangeField();
    }
    // 1. Метод пострілу (задається позиція пострілу).
    fire(target) {
        // Перевірка щоб користувач не вийшов за границі поля
        if (target >= 1 && target <= this.fieldSize) {
            // Перевірка чи попав користувач
            if (this.shootingRange[target - 1] === 1) {
                document.write(`Ви попали в зайця!<br>`);
                // якщо є попадання, то змінюємо значення клітинки на 0,
                // тому при наступному пострілі в цю ж клітинку тут вже буде промахом
                this.shootingRange[target - 1] = 0;
            }
            else {
                document.write(`Ви промазали<br>`);
            }
        }
        else {
            document.write(`Ви вийшли за границі поля, спробуйте ще<br>`);
        }
    }
    // Функція генерування ігрового поля
    generateShootingRangeField() {
        let i = 0;
        const field = new Array(this.fieldSize).fill(0);
        while (i < this.targetsCount) {
            const randomPosition = Math.floor(Math.random() * this.fieldSize);
            if (field[randomPosition] === 0) {
                field[randomPosition] = 1;
                i++;
            }
        }
        // console.log(field)
        return field;
    }
    // 2. Виведення ігрового поля
    toString() {
        return this.shootingRange.join("-");
    }
}
// Створення єкземпляра классу
const shootingRange = new ShootingRange(3, 10);
document.write(`Ігрове поле до пострілів: ${shootingRange} <br>`);
//Користувач рахує починаючи з 1, тому 0 - за межею ігрового поля
shootingRange.fire(0);
shootingRange.fire(1);
shootingRange.fire(1); //повторюємо постріл в ту ж клітинку, тут завжди буде промах
shootingRange.fire(5);
shootingRange.fire(7);
shootingRange.fire(10); //все ще в межах поля
shootingRange.fire(11); //за межею поля
document.write(`Ігрове поле після пострілів: ${shootingRange} <br>`);
