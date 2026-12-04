// Задача 2. Створити об’єкт «Авто».
// Поля(властивості):
// 	1. Марка.
// 	2. Розмір бака.
// 	3. Кількість наявних літрів.
// 	4. Кількість місць.
// 	5. Кількість пасажирів.
// Методи (дії):
// 	1. Заправка на вказану кількість літрів.
// 	2. Виведення кількості пасажирів.
// 	3. Додавання пасажирів.
// 	4. Висадка пасажирів.

// Пишемо клас
class Car {
	// Вказуємо типи
	brand: string //Марка
	tankCapacity: number //Розмір бака
	fuelLitersAvailable: number //Кількість наявних літрів
	seatsCount: number //Кількість місць
	passengersCount: number //Кількість пасажирів

	constructor(
		brand: string,
		tankCapacity: number,
		fuelLitersAvailable: number,
		seatsCount: number,
		passengersCount: number,
	) {
		this.brand = brand
		this.tankCapacity = tankCapacity
		this.fuelLitersAvailable = fuelLitersAvailable
		this.seatsCount = seatsCount
		this.passengersCount = passengersCount
	}

	// 	1. Заправка на вказану кількість літрів.
	refuel(requiredAmountOfFuel: number):number {
		if (this.tankCapacity < this.fuelLitersAvailable + requiredAmountOfFuel) {
			throw new Error("Кількість пального перевищує об'єм баку. Введіть коректне значення")
		} else {
			this.fuelLitersAvailable += requiredAmountOfFuel
		}
		return this.fuelLitersAvailable
	}

	// 	2. Виведення кількості пасажирів.
	showPassengersCount():number {
		return this.passengersCount
	}

	// 	3. Додавання пасажирів.
	addPassengers(passengersCountToAdd: number):number{
		const availableSeats: number = this.seatsCount - this.passengersCount
		if (availableSeats < passengersCountToAdd) {
			throw new Error("Забагато пасажирів. Введіть коректне значення");
		} else {
			return this.passengersCount += passengersCountToAdd
		}
	}

	// 	4. Висадка пасажирів.
	removePassengers(passengersCountToRemove: number):number{
		if (this.passengersCount < passengersCountToRemove) {
			throw new Error("В салоні немає такої кількості пасажирів. Введіть коректне значення");
		} else {
			return this.passengersCount -= passengersCountToRemove
		}
	}

	toString(){
		return `Марка авто: ${this.brand} <br> Розмір бака: ${this.tankCapacity} <br> Кількість наявних літрів: ${this.fuelLitersAvailable} <br> Кількість місць: ${this.seatsCount} <br> Кількість пасажирів: ${this.passengersCount}<br><br>  `
	}
}

// Виводимо значення
const carWithPassengers = new Car("Mercedes", 100, 57, 5, 2);
document.write(`${carWithPassengers}`)

// 1. Заправка на вказану кількість літрів. 
carWithPassengers.refuel(20)
document.write(`1. Літрів пального після заправки: ${carWithPassengers.fuelLitersAvailable}<br>`)

// 	2. Виведення кількості пасажирів.
document.write(`2. Кількість пасажирів: ${carWithPassengers.showPassengersCount()}<br>`)

// 	3. Додаємо пасажирів.
carWithPassengers.addPassengers(3)
document.write(`3. Кількість пасажирів після додавання: ${carWithPassengers.showPassengersCount()}<br>`)

// 	4. Висадка пасажирів.
carWithPassengers.removePassengers(2)
document.write(`4. Кількість пасажирів після висадки: ${carWithPassengers.showPassengersCount()}<br>`)
