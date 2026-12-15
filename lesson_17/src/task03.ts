// Задача 3: Створити службове авто (водій, марка, номер). Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.

class CompanyCar {
	static companyCarObjectRef: CompanyCar
	readonly driverName: string = ""
	readonly brand: string = ""
	readonly number: string = ""
	constructor(driverName: string, brand: string, number: string) {
		if (CompanyCar.companyCarObjectRef) return CompanyCar.companyCarObjectRef
		this.driverName = driverName
		this.brand = brand
		this.number = number
		CompanyCar.companyCarObjectRef = this
	}

	toString() {
		return `Водій: ${this.driverName}<br> Марка авто: ${this.brand}<br> Реєстраційний номер: ${this.number}<br>`
	}
}

const companyCar1 = new CompanyCar("Ivan", "Mercedes", "hg434kj")
document.write(`${companyCar1}`)

const companyCar2 = new CompanyCar("Oleg", "Tavria", "ef4134kj")
document.write(`${companyCar2}`)


