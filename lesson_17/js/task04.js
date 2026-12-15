"use strict";
// Задача 4. Створити клас Нагадувач.
// Кожні вказані кількості секунд (використати setInterval) програма нагадує про якусь подію (це просто текст) і також виводиться порядковий номер скільки раз вже нагадування було.
// Зробити так, щоб неможна було зробити одночасно декілька об’єктів-нагадувачів.
// Методи зупинки таймера, метод зміни повідомлення без зупинки таймера.
class Reminder {
    constructor(message) {
        this.message = "";
        this.counter = 1;
        this.timerId = 0;
        if (Reminder.reminderObjectRef)
            return Reminder.reminderObjectRef;
        this.message = message;
        Reminder.reminderObjectRef = this;
    }
    // Функція запуска таймера
    startTimer(interval) {
        // перевіряємо чи запущений таймер, якщо так - зупиняємо метод, новий таймер вже не створиться
        if (this.timerId > 0)
            return;
        // переводимо секунди в мілісекунди (для зручності)
        interval = interval * 1000;
        this.timerId = setInterval(() => {
            document.write(`${this.counter}: ${this.message} <br>`);
            this.counter += 1;
        }, interval);
    }
    // Функція зупинки таймера
    stopTimer() {
        clearInterval(this.timerId);
        // встановлюємо таймер у початковий стан
        this.timerId = 0;
    }
    // Функція зміни повідомлення без зупинки таймера
    changeMessage(message, timeout) {
        // зробив через setTimeout щоб на сторінці було видно різницю з початковим повыдомленням,
        // тому що після зміни через цю функцію на сторінку одразу виводиться змінене повідомлення
        timeout = timeout * 1000;
        setTimeout(() => {
            this.message = message;
        }, timeout);
    }
}
const reminder = new Reminder("Пора повчити теорію");
reminder.startTimer(3);
// reminder.stopTimer()
// переыряємо що працює лише один екземпляр
const reminder2 = new Reminder("Пора відпочити");
reminder2.startTimer(3);
// console.log(reminder === reminder2)
// змінюємо повідомлення
reminder.changeMessage("Пора зробити домашку", 4);
