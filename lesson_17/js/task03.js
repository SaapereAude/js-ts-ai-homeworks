"use strict";
// Задача 3: Створити службове авто (водій, марка, номер). Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.
class CompanyCar {
    constructor(driverName, brand, number) {
        this.driverName = "";
        this.brand = "";
        this.number = "";
        if (CompanyCar.companyCarObjectRef)
            return CompanyCar.companyCarObjectRef;
        this.driverName = driverName;
        this.brand = brand;
        this.number = number;
        CompanyCar.companyCarObjectRef = this;
    }
    toString() {
        return `Водій: ${this.driverName}<br> Марка авто: ${this.brand}<br> Реєстраційний номер: ${this.number}<br>`;
    }
}
const companyCar1 = new CompanyCar("Ivan", "Mercedes", "hg434kj");
document.write(`${companyCar1}`);
const companyCar2 = new CompanyCar("Oleg", "Tavria", "ef4134kj");
document.write(`${companyCar2}`);
