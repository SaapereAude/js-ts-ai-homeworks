"use strict";
// Задача 1. Гараж-майстерня.
// 								- Власник гаража
// 								- Адреса
//     									- місто
//     									- вулиця
//     									- номер
// 								- масив автомобілів (марка, номер, тип поломки, телефон власника)
class Owner {
    constructor(firstName, lastName, patronymic) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.patronymic = patronymic;
    }
    toString() {
        return `Ім'я: ${this.firstName} Прізвище: ${this.lastName} По-батькові: ${this.patronymic}`;
    }
}
class Address {
    constructor(city, street, buildingNumber) {
        this.city = city;
        this.street = street;
        this.buildingNumber = buildingNumber;
    }
    toString() {
        return `Місто: ${this.city}, Вулиця: ${this.street}, Номер будівлі: ${this.buildingNumber}`;
    }
}
class Car {
    constructor(brand, carNumber, breakdowns, ownerPhone) {
        this.brand = brand;
        this.carNumber = carNumber;
        this.ownerPhone = ownerPhone;
        this._breakdowns = [...breakdowns];
    }
    get breakdowns() {
        return [...this._breakdowns];
    }
    addBreakdown(breakdown) {
        this._breakdowns.push(breakdown);
    }
    removeBreakdown(breakdown) {
        this._breakdowns = this._breakdowns.filter(item => item !== breakdown);
    }
    toString() {
        return `Марка авто: ${this.brand}, Номер авто: ${this.carNumber}, Тип поломки: ${this.breakdowns.join(", ")}, Телефон власника: ${this.ownerPhone}<br>`;
    }
}
class Garage {
    constructor(owner, address, cars) {
        this.owner = owner;
        this.address = address;
        this._cars = [...cars];
    }
    get cars() {
        return [...this._cars];
    }
    addCar(car) {
        this._cars.push(car);
    }
    removeCar(carNumber) {
        this._cars = this._cars.filter(car => car.carNumber !== carNumber);
    }
    toString() {
        return `
			Власник майстерні: ${this.owner}<br> 
			Адреса: ${this.address}<br>
			Автомобілі в гаражі:<br> ${this.cars.join(' ')}
		`;
    }
}
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- 
const garageOwner = new Owner("Олег", "Іванов", "Олегович");
const garageAddress = new Address("Kyiv", "Тараса Шевченка", "10А");
const garageCar1 = new Car("Mercedes", "123dfds", ["Двигун", "Підвіска"], "+380123456789");
const garageCar2 = new Car("Toyota", "1dsf3dfds", ["Заміна мастила"], "+3806675756785678");
const garage = new Garage(garageOwner, garageAddress, [garageCar1, garageCar2]);
document.write(`${garage}<br><br>`);
// Додаємо автомобіль 
garage.addCar(new Car("BMW", "fdgko09", ["Заміна мастила", "Двигун", "Ходова"], "+4353678"));
document.write(`${garage.cars}<br><br>`);
// Додаємо поломку
garageCar1.addBreakdown("Лобове скло");
document.write(`${garageCar1}<br><br>`);
// Видаляємо поломку
garageCar2.removeBreakdown("Заміна мастила");
document.write(`${garageCar2}<br><br>`);
// Видаляемо автомобіль
garage.removeCar("1dsf3dfds");
document.write(`${garage.cars}<br><br>`);
