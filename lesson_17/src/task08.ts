// Задача 8. // Онлайн магазин
// 								- Назва магазину
// 								- список продавців (id продавця, ПІБ, рік реєстрації, рейтинг)
// 								- список покупців (id покупця,ПІБ, рейтинг, кількість покупок)
// 								- список складів (id складу, номер складу, адреса)
// 								- список товарів (назва, ціна, id продавця, id складу)

// OnlineStore:
// --SellersList: [Seller]
// -------Seller:
// ------------#sellerID: number
// ------------readonly sellerName: string
// ------------readonly registrationYear: number
// ------------private sellerRating: number
// --BuyersList: [Buyer]
// ----------Buyer:
// ------------#buyerID : number
// ------------private buyerName: string
// ------------private  buyerRating: number
// ------------private puschasesAmount:number
// --WarehousesList: [Warehouse]
// ---------Warehouse:
// ------------#warehouseID :number
// ------------private warehouseNumber: string
// ------------private warehouseAddress: string
// --ProductsList: [Product]
// ---------Product:
// ------------readonly productName :string
// ------------private productPrice: number
// ------------readonly sellerID: number
// ------------readonly wareHouseID: number

// Продавець: id продавця, ПІБ, рік реєстрації, рейтинг
class Seller {
	#sellerID: number = 0
	static #nextSellerID: number = 1
	constructor(
		readonly name: string,
		readonly registrationYear: number,
		private _sellerRating: number,
	) {
		// ID повинен бути унікальним для кожного продавця (покупця/складу), тому забезпечуємо його унікальність за допомогою статичного поля:
		//  id належить класу, тому при створенні кожного нового екземпляру новий ID буде змінюватись автоматично
		this.#sellerID = Seller.#nextSellerID
		Seller.#nextSellerID += 1
	}

	get SellerID() {
		return this.#sellerID
	}
	get sellerRating() {
		return this._sellerRating
	}

	toString() {
		return `
			ID продавця: ${this.SellerID}<br>
			Ім'я продавця: ${this.name}<br>
			Рік реєстрації: ${this.registrationYear}<br>
			Рейтинг: ${this.sellerRating}<br>
		`
	}
}

class SellersList {
	private _sellers: Seller[] = []
	constructor(initSellers: Seller[] = []) {
		this._sellers = this.getSellersCopy(initSellers)
	}
	getSellersCopy(initSellers: Seller[]) {
		const sellersList: Seller[] = []
		for (const seller of initSellers) {
			sellersList.push(new Seller(seller.name, seller.registrationYear, seller.sellerRating))
		}
		return sellersList
	}
	get sellers() {
		return this._sellers
	}

	toString() {
		return this.sellers.map((seller, i) => `${i + 1}. ${seller.toString()}`).join("<br>")
	}
}

// Покупець: id покупця, ПІБ, рейтинг, кількість покупок
class Buyer {
	#buyerID: number = 0
	static #nextBuyerID: number = 1
	constructor(
		readonly buyerName: string,
		private _buyerRating: number,
		private _purchasesAmount: number,
	) {
		this.#buyerID = Buyer.#nextBuyerID
		Buyer.#nextBuyerID += 1
	}
	get BuyerID() {
		return this.#buyerID
	}
	get buyerRating() {
		return this._buyerRating
	}
	get purchasesAmount() {
		return this._purchasesAmount
	}

	toString() {
		return `
			ID покупця: ${this.BuyerID}<br>
			Ім'я покупця: ${this.buyerName}<br>
			Рейтинг: ${this.buyerRating}<br>
			Кількість покупок: ${this.purchasesAmount}<br>
		`
	}
}

class BuyersList {
	private _buyers: Buyer[] = []
	constructor(initBuyers: Buyer[] = []) {
		this._buyers = this.getBuyersCopy(initBuyers)
	}
	getBuyersCopy(initBuyers: Buyer[]) {
		const buyersList: Buyer[] = []
		for (const buyer of initBuyers) {
			buyersList.push(new Buyer(buyer.buyerName, buyer.buyerRating, buyer.purchasesAmount))
		}
		return buyersList
	}
	get buyers(){
		return this._buyers
	}
	toString() {
		return this.buyers.map((buyer, i) => `${i + 1}. ${buyer.toString()}`).join("<br>")
	}
}

// Склад: id складу, номер складу, адреса
class Warehouse {
	#warehouseID: number = 0
	static #nextWarehouseID: number = 1
	constructor(
		private _warehouseNumber: string,
		private _warehouseAddress: string,
	) {
		this.#warehouseID = Warehouse.#nextWarehouseID
		Warehouse.#nextWarehouseID += 1
	}

	get WarehouseID() {
		return this.#warehouseID
	}
	get warehouseNumber() {
		return this._warehouseNumber
	}
	get warehouseAddress() {
		return this._warehouseAddress
	}
	toString() {
		return `
			ID складу: ${this.WarehouseID}<br>
			Номер складу: ${this.warehouseNumber}<br>
			Адреса складу: ${this.warehouseAddress}<br>
		`
	}
}

class WarehousesList {
	private _warehouses: Warehouse[] = []
	constructor(initWarehouses: Warehouse[] = []) {
		this._warehouses = this.getWarehousesCopy(initWarehouses)
	}
	getWarehousesCopy(initWarehouses: Warehouse[]) {
		const warehousesList: Warehouse[] = []
		for (const warehouse of initWarehouses) {
			warehousesList.push(new Warehouse(warehouse.warehouseNumber, warehouse.warehouseAddress))
		}
		return warehousesList
	}
	get warehouses(){
		return this._warehouses
	}
	toString() {
		return this.warehouses.map((warehouse, i) => `${i + 1}. ${warehouse.toString()}`).join("<br>")
	}
}

// Товар: назва, ціна, id продавця, id складу
class Product {
	constructor(
		readonly productName: string,
		private _productPrice: number,
		readonly sellerID: number,
		readonly warehouseID: number,
	) {}
	get productPrice() {
		return this._productPrice
	}
	toString() {
		return ` 
		Назва продукту: ${this.productName}<br>
		Ціна: ${this.productPrice}<br>
		ID продавця: ${this.sellerID}<br>
		ID складу: ${this.warehouseID}<br>
	`
	}
}

class ProductsList {
	private _products: Product[] = []
	constructor(initProducts: Product[] = []) {
		this._products = this.getProductsCopy(initProducts)
	}
	getProductsCopy(initProducts: Product[]) {
		const productList: Product[] = []
		for (const product of initProducts) {
			productList.push(
				new Product(product.productName, product.productPrice, product.sellerID, product.warehouseID),
			)
		}
		return productList
	}
	get products(){
		return this._products
	}
	toString() {
		return this.products.map((product, i) => `${i + 1}. ${product.toString()}`).join("<br>")
	}
}


// Онлайн магазин: назва магазину, список продавців, список покупців, список складів, список товарів
class OnlineStore {
	constructor(
		readonly storeName: string,
		private _sellersList: SellersList,
		private _buyersList: BuyersList,
		private _warehousesList: WarehousesList,
		private _productsList: ProductsList,
	) {}
	get sellersList() {
		return this._sellersList
	}
	get buyersList() {
		return this._buyersList
	}
	get warehousesList() {
		return this._warehousesList
	}
	get productsList() {
		return this._productsList
	}

	toString() { return `
		Назва магазину: ${this.storeName}<br>
		Список продавців:<br> ${this.sellersList}<br>
		Список покупців:<br> ${this.buyersList}<br>
		Список складів:<br> ${this.warehousesList}<br>
		Список товарів:<br> ${this.productsList}<br>
	`}
}


const sellers = [new Seller("Ivan", 2025, 4), new Seller("Olga", 2021, 5), new Seller("Oleg", 2026, 3)]
// Перевіряємо ID
// for (const element of sellers) {
// 	document.write(`${element.SellerID}<br>`)
// }
const buyers = [new Buyer("Maria", 4, 20), new Buyer("Andrew", 5, 10), new Buyer("Nina", 4, 30)]
const warehouses = [
	new Warehouse("1A", "м. Київ, вул. Індустріальна"),
	new Warehouse("19", "м. Тернопіль, вул. Складська"),
	new Warehouse("20", "м. Вінниця, вул. Тепловозна"),
]

const sellersList = new SellersList(sellers)
const buyersList = new BuyersList(buyers)
const warehousesList = new WarehousesList(warehouses)
const products = [
	new Product("Клавіатура", 20, sellersList.sellers[2].SellerID, warehousesList.warehouses[2].WarehouseID),
	new Product("Комп'ютерна миша", 10, sellersList.sellers[1].SellerID, warehousesList.warehouses[0].WarehouseID),
	new Product("Ноутбук", 2000, sellersList.sellers[2].SellerID, warehousesList.warehouses[1].WarehouseID),
	new Product("Планшет", 1000, sellersList.sellers[0].SellerID, warehousesList.warehouses[0].WarehouseID)
]
const productList = new ProductsList(products)
const onlineStore = new OnlineStore("АТБ", sellersList, buyersList, warehousesList, productList)

// const onlineStore = new OnlineStore("АТБ", new SellersList(sellers), new BuyersList(buyers), new WarehousesList(warehouses), new ProductsList(products))

document.write(onlineStore.toString())