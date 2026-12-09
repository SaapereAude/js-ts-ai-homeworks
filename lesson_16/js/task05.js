"use strict";
// Задача 5. Об’єкт “Фірма” (використати члени-класи)
// 		Поля:
// 				1. назва фірми;
// 				2. дата заснування (рік, місяць);
// 				3. послуги (назва послуги, вартість, термін виконання);
// 				4. адреси філіалів (країна, місто, вулиця, номер будинку);
// 		Методи:
// 				1. визначення кількості років існування фірми;.
// 				2. виведення всіх філіалів фірми у вказаному місті;
// 				3. виведення на екран послуг, що можуть бути виконані за вказану суму грошей та вказаний термін часу;
// послуги (назва послуги, вартість, термін виконання);
class Service {
    // Не використав параметричні властивості, тому що вони автоматично записують значення одразу в поля і таким чином сеттери не викликаються
    name;
    _price = 0;
    _deadline = 0;
    constructor(name, //назва послуги (ми не можемо змінювати назву послуги, мі можемо змінювати лише вартість і термін)
    price, // вартість
    deadline) {
        this.name = name;
        this.price = price;
        this.deadline = deadline;
    }
    get price() {
        return this._price;
    }
    set price(newPrice) {
        if (newPrice < 0) {
            throw new Error("Нова вартість не може бути від'ємною");
        }
        else {
            this._price = newPrice;
        }
    }
    get deadline() {
        return this._deadline;
    }
    set deadline(newDeadline) {
        if (newDeadline < 0) {
            throw new Error("Новий термін виконання не може бути від'ємним");
        }
        else {
            this._deadline = newDeadline;
        }
    }
    toString() {
        return `${this.name}: ${this.deadline}годин - ${this.price}грн <br>`;
    }
}
// адреси філіалів (країна, місто, вулиця, номер будинку)
class Adress {
    // припустимо, що в цій задачі фірма працює в межах тільки однієї країни, тому її змінювати не можна
    country;
    _city = "";
    _street = "";
    _house = "";
    constructor(country, city, street, house) {
        this.country = country;
        this.city = city;
        this.street = street;
        this.house = house;
    }
    get city() {
        return this._city;
    }
    get street() {
        return this._street;
    }
    get house() {
        return this._house;
    }
    set city(newCity) {
        if (newCity === "" || newCity === " ") {
            throw new Error("Введіть коректну назву міста");
        }
        else {
            this._city = newCity;
        }
    }
    set street(newStreet) {
        if (newStreet === "" || newStreet === " ") {
            throw new Error("Введіть коректну назву вулиці");
        }
        else {
            this._street = newStreet;
        }
    }
    // номер будинку може містити букви, тому тут тип String
    set house(newHouse) {
        if (newHouse === "" || newHouse === " ") {
            throw new Error("Введіть коректний номер будинку");
        }
        else {
            this._house = newHouse;
        }
    }
    toString() {
        return `
					Країна: ${this.country},
					Місто: ${this.city},
					Вулиця: ${this.street},
					Номер будинку: ${this.house} <br>
				`;
    }
}
class Company {
    _name;
    companyFoundingDate;
    _services;
    _branches;
    // тут я не робив сеттерів, тому використав параметричні властивості
    constructor(_name, //назва фірми
    companyFoundingDate, //дата заснування (рік, місяць);
    _services = [], _branches = []) {
        this._name = _name;
        this.companyFoundingDate = companyFoundingDate;
        this._services = _services;
        this._branches = _branches;
    }
    // 1. визначення кількості років існування фірми;
    getCompanyAge(currentDate) {
        let companyAge = currentDate.year - this.companyFoundingDate.year;
        if (currentDate.month < this.companyFoundingDate.month) {
            companyAge -= 1;
        }
        return companyAge;
    }
    // 2. виведення всіх філіалів фірми у вказаному місті;
    getBranchesCityList(city) {
        return this._branches.filter((branch) => branch.city === city);
    }
    // 3. виведення на екран послуг, що можуть бути виконані за вказану суму грошей та  вказаний термін часу;
    getServices(userMoneyAmount, userDeadline) {
        return this._services.filter((service) => userMoneyAmount >= service.price && userDeadline >= service.deadline);
    }
    // Додавання послуги
    addService(newService) {
        this._services.push(newService);
    }
    // Видалення послуги
    removeService(serviceName) {
        const foundService = this._services.findIndex((service) => service.name === serviceName);
        if (foundService !== -1) {
            this._services.splice(foundService, 1);
        }
    }
    // Додавання філіалу
    addBranch(newBranch) {
        this._branches.push(newBranch);
    }
    // Видалення філіалу
    removeBranch(city, street, house) {
        const foundBranch = this._branches.findIndex((branch) => city === branch.city && street === branch.street && house === branch.house);
        if (foundBranch !== -1) {
            this._branches.splice(foundBranch, 1);
        }
    }
    toString() {
        return `
			Назва компанії: ${this._name}<br> 
			Дата заснування: ${this.companyFoundingDate.year}-${this.companyFoundingDate.month} <br>
			Послуги: ${this._services.join("")}<br>
			Філіали: ${this._branches.join(" ")}<br>
		`;
    }
}
const webAppDev = new Service("Розробка веб-додатків", 20000, 48);
const mobAppDev = new Service("Розробка мобільних додатків", 20000, 72);
const webInterfaceDev = new Service("Дизайн та розробка веб-інтерфейсів", 40000, 72);
const branchKyiv = new Adress("Україна", "Київ", "Тараса Шевченка", "15Б");
const branchIvanoFrankivsk = new Adress("Україна", "Івано-Франківськ", "Івана Франка", "20");
const branchUzhhorod = new Adress("Україна", "Ужгород", "Лесі Українки", "1");
try {
    const webDevCompany = new Company("Web Dev", { year: 2021, month: 6 }, [webAppDev, mobAppDev, webInterfaceDev], [branchKyiv, branchIvanoFrankivsk, branchUzhhorod]);
    document.write(`${webDevCompany}`);
    document.write(`1) Кількість років існування фірми: ${webDevCompany.getCompanyAge({ year: 2026, month: 12 })} <br><br>`);
    document.write(`2) Виведення всіх філіалів фірми у вказаному місті (Івано-Франківськ):<br> ${webDevCompany.getBranchesCityList("Івано-Франківськ")}<br>`);
    document.write(`3) Виведення на екран послуг, що можуть бути виконані за вказану суму грошей та  вказаний термін часу: <br> ${webDevCompany.getServices(20000, 48)}<br>`);
    try {
        // Додаємо нову послугу
        webDevCompany.addService(new Service("Розробка сайту під ключ", 2000, 12));
        document.write(`Після додавання послуги`);
        document.write(`${webDevCompany}`);
    }
    catch (error) {
        document.write(error.message);
    }
    // Видаляємо послугу
    webDevCompany.removeService("Розробка мобільних додатків");
    document.write(`Після видалення послуги`);
    document.write(`${webDevCompany}`);
    try {
        // Додаємо новий філіал
        webDevCompany.addBranch(new Adress("Україна", "Вінниця", "Григорія Сковороди", "2А"));
        document.write(`Після додавання філіала`);
        document.write(`${webDevCompany}`);
    }
    catch (error) {
        document.write(error.message);
    }
    // Видаляємо філіал
    webDevCompany.removeBranch("Івано-Франківськ", "Івана Франка", "20");
    document.write(`Після видалення філіалу`);
    document.write(`${webDevCompany}`);
    // Помилки
    // Перевірка на від'ємну ціну послуги
    try {
        const testService = new Service("Якась послуга", -100, 10);
        document.write(testService.toString());
    }
    catch (error) {
        document.write(`Помилка: ${error.message}<br>`);
    }
    // Перевірка на від'ємний термін виконання
    try {
        const testService = new Service("Якась послуга", 1000, -10);
        document.write(testService.toString());
    }
    catch (error) {
        document.write(`Помилка: ${error.message}<br>`);
    }
    // Перевірка: незаповнене поле для вулиці
    try {
        const testAdress = new Adress("Україна", "Київ", "", "15");
        document.write(testAdress.toString());
    }
    catch (error) {
        document.write(`Помилка: ${error.message}<br>`);
    }
}
catch (error) {
    document.write(`Помилка: ${error.message}<br>`);
}
