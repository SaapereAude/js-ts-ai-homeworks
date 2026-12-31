"use strict";
// Задача 4. Користувач задає місяць навчання учня (перевіряти
// 																	 	чи є числом,
// 																		чи від 1 до 12,
// 																		чи не канікули)
// 									та оцінку (перевіряти
// 															чи є числом,
// 															чи від 1 до 100).
// Вивести чи зможе він виправити оцінку
// 										(якщо оцінка погана
// 										і це не останній місяць у семестрі).
// Обробку усіх помилок зробити з використанням відповідних класів.
class PupilInputError extends Error {
    constructor(message) {
        super(message);
        // автоматично задаємо назву помилки відповідно до назви її класу
        this.name = this.constructor.name;
    }
}
// дочірні класи автоматично успадковують конструктор батьківського класу, якщо не оголушує свій власний конструктор
class InvalidMonthError extends PupilInputError {
}
class HolidaysError extends PupilInputError {
}
class InvalidScoreError extends PupilInputError {
}
class Pupil {
    pupilClass;
    constructor(pupilClass) {
        this.pupilClass = pupilClass;
    }
    // базові перевірки для інпута вводу місяця
    checkMonth(month) {
        // чи є числом
        if (Number.isNaN(month)) {
            throw new InvalidMonthError("введіть числове значення місяця");
        }
        // чи від 1 до 12
        if (month < 1 || month > 12) {
            throw new InvalidMonthError("номер місяця повинен бути від 1 до 12");
        }
        // чи не канікули
        if (month > 5 && month < 9) {
            throw new HolidaysError("ви ввели номер місяця, який перепадає на канікули");
        }
        return month;
    }
    // базові перевірки для інпута вводу оцінки
    checkScore(score) {
        // чи є числом
        if (Number.isNaN(score)) {
            throw new InvalidScoreError("введіть числове значення оцінки");
        }
        // чи від 1 до 100
        if (score < 1 || score > 100) {
            throw new InvalidScoreError("оцінка повинна бути від 1 до 100");
        }
        return score;
    }
    //функція перевірки чи можна виправити оцінку
    isAbleToCorrectScore(month, score) {
        return score < 60 && month !== 12 && month !== 5;
    }
    render(selectorContainer) {
        // form
        const form = document.createElement("form");
        form.className = this.pupilClass;
        form.action = "#";
        // label + input для місяця
        const monthLabel = document.createElement("label");
        monthLabel.className = `${this.pupilClass}__label`;
        monthLabel.innerText = "Місяць: ";
        const monthInput = document.createElement("input");
        monthInput.className = `${this.pupilClass}__input`;
        monthInput.type = "text";
        monthInput.id = "month_input_1";
        monthLabel.append(monthInput);
        // label + input для оцінки
        const scoreLabel = document.createElement("label");
        scoreLabel.className = `${this.pupilClass}__label`;
        scoreLabel.innerText = "Оцінка: ";
        const scoreInput = document.createElement("input");
        scoreInput.className = `${this.pupilClass}__input`;
        scoreInput.type = "text";
        scoreInput.id = "score_input_1";
        scoreLabel.append(scoreInput);
        //button
        const formButton = document.createElement("button");
        formButton.className = `${this.pupilClass}__button`;
        formButton.type = "submit";
        formButton.innerText = "Перевірити";
        // результат
        const resultDiv = document.createElement("div");
        resultDiv.className = `${this.pupilClass}__result`;
        form.append(monthLabel);
        form.append(scoreLabel);
        form.append(formButton);
        form.append(resultDiv);
        // контейнер для форми
        const resultContainer = document.querySelector(selectorContainer);
        if (resultContainer) {
            resultContainer.append(form);
            form.addEventListener("submit", (e) => {
                // так як ця форма не буде нічого відправляти на сервер, тому відміняємо стандартну поведінку форми при події submit
                e.preventDefault();
                // отримуємо значення інпутів
                const monthValue = Number(monthInput.value);
                const scoreValue = Number(scoreInput.value);
                // перевіряємо коректність введених даних в інпути
                try {
                    this.checkMonth(monthValue);
                    this.checkScore(scoreValue);
                    // Перевіряємо чи можна виправити оцінку
                    const canCorrect = this.isAbleToCorrectScore(monthValue, scoreValue);
                    if (canCorrect) {
                        resultDiv.innerText = "Учень може виправити оцінку";
                    }
                    else {
                        resultDiv.innerText = "Учень не може виправити оцінку";
                    }
                }
                catch (error) {
                    if (error instanceof HolidaysError) {
                        resultDiv.innerText = `${error}`;
                    }
                    else if (error instanceof InvalidMonthError) {
                        resultDiv.innerText = `${error}`;
                    }
                    else if (error instanceof InvalidScoreError) {
                        resultDiv.innerText = `${error}`;
                    }
                    else {
                        resultDiv.innerText = "Невідома помилка";
                    }
                }
            });
        }
    }
}
const pupilForm = new Pupil("pupil-form");
pupilForm.render(".solution__result");
