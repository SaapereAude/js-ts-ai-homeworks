// Задача 3: Розробити клас MultChecker для перевірки таблиці множення
// 			Поля:
// 				1. Число, яке перевіряємо (наприклад, перевірка частини таблиці множення на 7).
// 				2. Кількість правильних відповідей.
// 				3. Кількість неправильних відповідей
// 			Методи:
// 				1. Генерування прикладу (метод випадковим чином визначає друге число, перше число фіксоване).
// 				2. Перевірка правильності вказаної відповіді.
// 				3. render - виведення інформації про тестування на екран

// Розв'язок та вивід на сторінку

class MultChecker {
	checkNumber: number //перше число, це число для якого ми перевіряємо таблицю множення
	multiplier: number = 0 //друге число (множник), це число на яке ми будемо множити перше число, це випадкове число від 1 до 10
	userAnswer: number = 0 //відповідь користувача
	correctAnswer: number = 0 // правильна відповідь
	correctAnswers: number = 0 //кількість правильних відповідей
	wrongAnswers: number = 0 //кількість неправильних відповідей

	constructor(checkNumber: number) {
		this.checkNumber = checkNumber
	}

	//1.  Функція для генерування прикладу
	generateExpression(): number {
		this.multiplier = Math.floor(Math.random() * 10) + 1
		return this.checkNumber * this.multiplier
	}
	//2. Перевірка правильності вказаної відповіді.
	checkUserAnswer(): void {
		this.correctAnswer = this.generateExpression()
		this.userAnswer = parseInt(prompt(`${this.checkNumber} x ${this.multiplier} = ?`)!)

		if (this.userAnswer === this.correctAnswer) {
			this.correctAnswers++
		} else {
			this.wrongAnswers++
		}
	}
	// 3. render - виведення інформації про тестування на екран
	render(): void {
		document.write(`
			Перевірка таблиці множення на ${this.checkNumber}<br>
			Правильних відповідей:${this.correctAnswers}<br>
			Неправильних відповідей: ${this.wrongAnswers}`)
	}
}
// Створення єкземпляру классу та виклик методу checkUserAnswer() та render()
const check = new MultChecker(5)

check.checkUserAnswer()
check.checkUserAnswer()
check.checkUserAnswer()
check.checkUserAnswer()
check.checkUserAnswer()
check.render()
