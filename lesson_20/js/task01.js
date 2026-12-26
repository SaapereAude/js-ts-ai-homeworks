"use strict";
// Задача 1. Сяючі зорі. Вказана кількість зірочок повинна з’являтися у випадковій частині екрану.
// Кожна зірка (це екземпляр класу Star) з певним кроком і інтервалом збільшується від мінімального до максимального розміру.
// Як тільки досягнути максимального розміру зірочка повинна з’являтися у іншій випадковій позиції.
class Star {
    imgPath;
    initialWidth;
    interval;
    currentWidth;
    _starImage;
    _minWidth;
    _maxWidth;
    _step;
    _isExist = false;
    constructor(imgPath, initialWidth, interval) {
        this.imgPath = imgPath;
        this.initialWidth = initialWidth;
        this.interval = interval;
        // випадкові значення для ширини і висоти
        this._minWidth = this.initialWidth * this.getRandomValue(0.3, 0.8);
        this._maxWidth = this.initialWidth * this.getRandomValue(1.2, 1.8);
        // поточна ширина спочатку буде мінімальна
        this.currentWidth = this._minWidth;
        // крок, на який буде збільшуватись зображення
        this._step = Math.floor(this.getRandomValue(1, 11));
    }
    // Знаходження випадкового дробового числа (потрібно для this._minWidth і this._maxWidth)
    getRandomValue(min = 0, max = 100) {
        return min + Math.random() * (max - min);
    }
    // Знаходження випадкової позиції так щоб зірка не виходила за межі вьюпорта 
    // (але при збільшенні вона всеодно виходить за межі, якщо знаходиться близько до краю)
    getRandomPosition() {
        this._starImage.style.top = `${this.getRandomValue(0, innerHeight - this.currentWidth)}px`;
        this._starImage.style.left = `${this.getRandomValue(0, innerWidth - this.currentWidth)}px`;
    }
    // функція збільшення зображення зірки
    zoomStar() {
        // при досягненні максимального роміру міняємо розсташування і скидаємо розмір до мінімального
        if (this.currentWidth >= this._maxWidth) {
            this.currentWidth = this._minWidth;
            this.getRandomPosition();
            this._starImage.style.width = `${this.currentWidth}px`;
        }
        else { //якщо максимальний розмір ще не досягнуто, то продовжуємо збільшувати розмір на step px
            // розміри зірки не повинні перевищувати максимальний заданий розмір, тому використав Math.min, який вибере менше значення
            this.currentWidth = Math.min(this.currentWidth + this._step, this._maxWidth);
            this._starImage.style.width = `${this.currentWidth}px`;
        }
    }
    animation() {
        setInterval(() => this.zoomStar(), this.interval);
    }
    render(targetContainerSelector) {
        // перевіряємо чи вже існує зображення на сторінці
        if (this._isExist === true) {
            return;
        }
        // Створюємо зірку: задаємо основні атрибути та розміри
        this._starImage = document.createElement("img");
        this._starImage.setAttribute("src", this.imgPath);
        this._starImage.style.width = `${this.currentWidth}px`;
        // Позицюювання на сторінці
        this._starImage.style.position = "absolute";
        this._starImage.style.transition = `width ${this.interval}ms linear`; //додав трохи плавності, з'явився ефект зменшення зірки при зміні позиції
        // Змінюємо позицію
        this.getRandomPosition();
        // Вставляємо зображення на сторінку
        if (targetContainerSelector) {
            document.querySelector(targetContainerSelector)?.append(this._starImage);
            this._isExist = true;
        }
        // запускаємо анімацію
        this.animation();
        // document.body.append(this.starImage)
    }
}
for (let stars = 0; stars < 100; stars++) {
    const starSky = new Star("img/star.png", 50, 1000);
    starSky.render(".result");
}
