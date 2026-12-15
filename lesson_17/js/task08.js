"use strict";
// Задача 8. // Онлайн магазин
// 								- Назва магазину
// 								- список продавців (id продавця, ПІБ, рік реєстрації, рейтинг)
// 								- список покупців (id покупця,ПІБ, рейтинг, кількість покупок)
// 								- список складів (id складу, номер складу, адреса)
// 								- список товарів (назва, ціна, id продавця, id складу)
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _a, _Seller_sellerID, _Seller_nextSellerID, _b, _Buyer_buyerID, _Buyer_nextBuyerID, _c, _Warehouse_warehouseID, _Warehouse_nextWarehouseID;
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
    constructor(name, registrationYear, _sellerRating) {
        var _d;
        this.name = name;
        this.registrationYear = registrationYear;
        this._sellerRating = _sellerRating;
        _Seller_sellerID.set(this, 0);
        // ID повинен бути унікальним для кожного продавця (покупця/складу), тому забезпечуємо його унікальність за допомогою статичного поля:
        //  id належить класу, тому при створенні кожного нового екземпляру новий ID буде змінюватись автоматично
        __classPrivateFieldSet(this, _Seller_sellerID, __classPrivateFieldGet(_a, _a, "f", _Seller_nextSellerID), "f");
        __classPrivateFieldSet(_d = _a, _a, __classPrivateFieldGet(_d, _a, "f", _Seller_nextSellerID) + 1, "f", _Seller_nextSellerID);
    }
    get SellerID() {
        return __classPrivateFieldGet(this, _Seller_sellerID, "f");
    }
    get sellerRating() {
        return this._sellerRating;
    }
    toString() {
        return `
			ID продавця: ${this.SellerID}<br>
			Ім'я продавця: ${this.name}<br>
			Рік реєстрації: ${this.registrationYear}<br>
			Рейтинг: ${this.sellerRating}<br>
		`;
    }
}
_a = Seller, _Seller_sellerID = new WeakMap();
_Seller_nextSellerID = { value: 1 };
class SellersList {
    constructor(initSellers = []) {
        this._sellers = [];
        this._sellers = this.getSellersCopy(initSellers);
    }
    getSellersCopy(initSellers) {
        const sellersList = [];
        for (const seller of initSellers) {
            sellersList.push(new Seller(seller.name, seller.registrationYear, seller.sellerRating));
        }
        return sellersList;
    }
    get sellers() {
        return this._sellers;
    }
    toString() {
        return this.sellers.map((seller, i) => `${i + 1}. ${seller.toString()}`).join("<br>");
    }
}
// Покупець: id покупця, ПІБ, рейтинг, кількість покупок
class Buyer {
    constructor(buyerName, _buyerRating, _purchasesAmount) {
        var _d;
        this.buyerName = buyerName;
        this._buyerRating = _buyerRating;
        this._purchasesAmount = _purchasesAmount;
        _Buyer_buyerID.set(this, 0);
        __classPrivateFieldSet(this, _Buyer_buyerID, __classPrivateFieldGet(_b, _b, "f", _Buyer_nextBuyerID), "f");
        __classPrivateFieldSet(_d = _b, _b, __classPrivateFieldGet(_d, _b, "f", _Buyer_nextBuyerID) + 1, "f", _Buyer_nextBuyerID);
    }
    get BuyerID() {
        return __classPrivateFieldGet(this, _Buyer_buyerID, "f");
    }
    get buyerRating() {
        return this._buyerRating;
    }
    get purchasesAmount() {
        return this._purchasesAmount;
    }
    toString() {
        return `
			ID покупця: ${this.BuyerID}<br>
			Ім'я покупця: ${this.buyerName}<br>
			Рейтинг: ${this.buyerRating}<br>
			Кількість покупок: ${this.purchasesAmount}<br>
		`;
    }
}
_b = Buyer, _Buyer_buyerID = new WeakMap();
_Buyer_nextBuyerID = { value: 1 };
class BuyersList {
    constructor(initBuyers = []) {
        this._buyers = [];
        this._buyers = this.getBuyersCopy(initBuyers);
    }
    getBuyersCopy(initBuyers) {
        const buyersList = [];
        for (const buyer of initBuyers) {
            buyersList.push(new Buyer(buyer.buyerName, buyer.buyerRating, buyer.purchasesAmount));
        }
        return buyersList;
    }
    get buyers() {
        return this._buyers;
    }
    toString() {
        return this.buyers.map((buyer, i) => `${i + 1}. ${buyer.toString()}`).join("<br>");
    }
}
// Склад: id складу, номер складу, адреса
class Warehouse {
    constructor(_warehouseNumber, _warehouseAddress) {
        var _d;
        this._warehouseNumber = _warehouseNumber;
        this._warehouseAddress = _warehouseAddress;
        _Warehouse_warehouseID.set(this, 0);
        __classPrivateFieldSet(this, _Warehouse_warehouseID, __classPrivateFieldGet(_c, _c, "f", _Warehouse_nextWarehouseID), "f");
        __classPrivateFieldSet(_d = _c, _c, __classPrivateFieldGet(_d, _c, "f", _Warehouse_nextWarehouseID) + 1, "f", _Warehouse_nextWarehouseID);
    }
    get WarehouseID() {
        return __classPrivateFieldGet(this, _Warehouse_warehouseID, "f");
    }
    get warehouseNumber() {
        return this._warehouseNumber;
    }
    get warehouseAddress() {
        return this._warehouseAddress;
    }
    toString() {
        return `
			ID складу: ${this.WarehouseID}<br>
			Номер складу: ${this.warehouseNumber}<br>
			Адреса складу: ${this.warehouseAddress}<br>
		`;
    }
}
_c = Warehouse, _Warehouse_warehouseID = new WeakMap();
_Warehouse_nextWarehouseID = { value: 1 };
class WarehousesList {
    constructor(initWarehouses = []) {
        this._warehouses = [];
        this._warehouses = this.getWarehousesCopy(initWarehouses);
    }
    getWarehousesCopy(initWarehouses) {
        const warehousesList = [];
        for (const warehouse of initWarehouses) {
            warehousesList.push(new Warehouse(warehouse.warehouseNumber, warehouse.warehouseAddress));
        }
        return warehousesList;
    }
    get warehouses() {
        return this._warehouses;
    }
    toString() {
        return this.warehouses.map((warehouse, i) => `${i + 1}. ${warehouse.toString()}`).join("<br>");
    }
}
// Товар: назва, ціна, id продавця, id складу
class Product {
    constructor(productName, _productPrice, sellerID, warehouseID) {
        this.productName = productName;
        this._productPrice = _productPrice;
        this.sellerID = sellerID;
        this.warehouseID = warehouseID;
    }
    get productPrice() {
        return this._productPrice;
    }
    toString() {
        return ` 
		Назва продукту: ${this.productName}<br>
		Ціна: ${this.productPrice}<br>
		ID продавця: ${this.sellerID}<br>
		ID складу: ${this.warehouseID}<br>
	`;
    }
}
class ProductsList {
    constructor(initProducts = []) {
        this._products = [];
        this._products = this.getProductsCopy(initProducts);
    }
    getProductsCopy(initProducts) {
        const productList = [];
        for (const product of initProducts) {
            productList.push(new Product(product.productName, product.productPrice, product.sellerID, product.warehouseID));
        }
        return productList;
    }
    get products() {
        return this._products;
    }
    toString() {
        return this.products.map((product, i) => `${i + 1}. ${product.toString()}`).join("<br>");
    }
}
// Онлайн магазин: назва магазину, список продавців, список покупців, список складів, список товарів
class OnlineStore {
    constructor(storeName, _sellersList, _buyersList, _warehousesList, _productsList) {
        this.storeName = storeName;
        this._sellersList = _sellersList;
        this._buyersList = _buyersList;
        this._warehousesList = _warehousesList;
        this._productsList = _productsList;
    }
    get sellersList() {
        return this._sellersList;
    }
    get buyersList() {
        return this._buyersList;
    }
    get warehousesList() {
        return this._warehousesList;
    }
    get productsList() {
        return this._productsList;
    }
    toString() {
        return `
		Назва магазину: ${this.storeName}<br>
		Список продавців:<br> ${this.sellersList}<br>
		Список покупців:<br> ${this.buyersList}<br>
		Список складів:<br> ${this.warehousesList}<br>
		Список товарів:<br> ${this.productsList}<br>
	`;
    }
}
const sellers = [new Seller("Ivan", 2025, 4), new Seller("Olga", 2021, 5), new Seller("Oleg", 2026, 3)];
// Перевіряємо ID
// for (const element of sellers) {
// 	document.write(`${element.SellerID}<br>`)
// }
const buyers = [new Buyer("Maria", 4, 20), new Buyer("Andrew", 5, 10), new Buyer("Nina", 4, 30)];
const warehouses = [
    new Warehouse("1A", "м. Київ, вул. Індустріальна"),
    new Warehouse("19", "м. Тернопіль, вул. Складська"),
    new Warehouse("20", "м. Вінниця, вул. Тепловозна"),
];
const sellersList = new SellersList(sellers);
const buyersList = new BuyersList(buyers);
const warehousesList = new WarehousesList(warehouses);
const products = [
    new Product("Клавіатура", 20, sellersList.sellers[2].SellerID, warehousesList.warehouses[2].WarehouseID),
    new Product("Комп'ютерна миша", 10, sellersList.sellers[1].SellerID, warehousesList.warehouses[0].WarehouseID),
    new Product("Ноутбук", 2000, sellersList.sellers[2].SellerID, warehousesList.warehouses[1].WarehouseID),
    new Product("Планшет", 1000, sellersList.sellers[0].SellerID, warehousesList.warehouses[0].WarehouseID)
];
const productList = new ProductsList(products);
const onlineStore = new OnlineStore("АТБ", sellersList, buyersList, warehousesList, productList);
// const onlineStore = new OnlineStore("АТБ", new SellersList(sellers), new BuyersList(buyers), new WarehousesList(warehouses), new ProductsList(products))
document.write(onlineStore.toString());
