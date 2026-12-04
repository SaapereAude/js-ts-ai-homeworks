// Задача 5. Розробити клас «Керівник танців»
// Поля:
// 		1. Масив імен хлопців.
// 		2. Масив імен дівчат.
// Методи:
// 		1. Метод випадкового вибору імені хлопця.
// 		2. Метод випадкового вибору імені дівчини.
// 		3. Метод виведення пари для танців.
// 		4. Метод run , який ініціює через кожні 5 секунд виведення нової пари для танців

class DanceDirector {
	boysNamesList: string[] //1. Масив імен хлопців.
	girlsNamesList: string[] //2. Масив імен дівчат.
	constructor(boysNamesList: string[], girlsNamesList: string[]) {
		this.boysNamesList = boysNamesList
		this.girlsNamesList = girlsNamesList
	}
	// 1. Метод випадкового вибору імені хлопця.
	generateRandomBoysName() {
		return this.boysNamesList[Math.floor(Math.random() * this.boysNamesList.length)]
	}

	// 2. Метод випадкового вибору імені дівчини.
	generateRandomGirlsName() {
		return this.girlsNamesList[Math.floor(Math.random() * this.girlsNamesList.length)]
	}

	// 3. Метод виведення пари для танців.
	generateDanceCouple(){
		const boy = this.generateRandomBoysName()
		const girl = this.generateRandomGirlsName()
		const danceCouple = `${boy} and ${girl} <br>`
		
		return danceCouple
	}

	// 4. Метод run , який ініціює через кожні 5 секунд виведення нової пари для танців
	run(){
		setInterval(() => document.write(`${this.generateDanceCouple()}`), 5000);
	}
}
// Масиви з іменами
const boysNamesArray = ["Ivan", "John", "Taras", "Andrew", "Dima"]
const girlsNamesArray = ["Olga", "Maria", "Julia", "Anna", "Nina"]
// Створення єкземпляру классу та виклик методу run()
const danceCouple = new DanceDirector(boysNamesArray, girlsNamesArray);
danceCouple.run()