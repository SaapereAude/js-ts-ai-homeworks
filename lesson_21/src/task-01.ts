// Задача 1. Виводити на екран скільки хвилин користувач вже на сайті
// Задача 2. Вводимо час початку процедури (процедура триває 30хв). Визначити, чи процедура ще триває.
// Задача 3. Визначити скільки залишилось до кінця робочого дня (до 17.00)
// Задача 4. Створити функцію, яка дозволяє визначити, чи знаходиться вказана дата і час у межах поточного тижня (від понеділка 0 год, 0хв, до неділі 23год.59хв)
// Задача 5. При заході на сайт вітати користувача або відображати повідомлення про те,  скільки хвилин залишилось до початку робочого дня (початок о 8.00).
// Задача 6. Вивести скільки зараз годин у Лондоні, Парижі, Сіднеї.
// Задача 7. Дано список студентів (ім’я і дата народження: у формі тексту (день.місяць.рік). Знайти найстаршого студента
// Задача 8. Визначити скільки пройшло секунд після заходу на сайт перш ніж користувач зробив рух мишкою.
// Задача  9. Користувачка планувала оформила дектретну відпустку на 200 днів (дата початку відпустки вводиться). Визначити чи відпустка вже триває і чи не закінчилась.
// Задача 10 . Дано дата виробництва йогурта (вводимо рік, місяць, день) та кількість днів придатності. Визначити чи є він придатним на даний момент.
// Задача 12. Сформувати масив з 1000 елементів від 1 до 800. Порівняти час сортування бульбашкою і  вставкою.
// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 1. Виводити на екран скільки хвилин користувач вже на сайті
function getTimeOnPage() {
	const enterPageTime = Date.now()
	const resultContainer = document.getElementById("result_task_1") as HTMLDivElement
	function getCurrentTime() {
		const currentTime = Date.now()
		const timeOnPage = Math.floor((currentTime - enterPageTime) / 60000)
		if (resultContainer) {
			resultContainer.innerText = `Завдання 1: Ви провели на сторінці ${timeOnPage} хвилин(и)`
		}
	}
	getCurrentTime()
	setInterval(() => {
		getCurrentTime()
	}, 60000)
}
window.addEventListener("load", getTimeOnPage)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 2. Вводимо час початку процедури (процедура триває 30хв). Визначити, чи процедура ще триває.

function getProcedureStatus() {
	// отримуємо введене значення з інпута, воно матиме вигляд гг:хв (наприклад: 12:00)
	const resultInputValue = (document.getElementById("inp1") as HTMLInputElement).value
	console.log(resultInputValue)

	// розбиваємо отримане значення (рядок) на масив з двох чисел (вони будуть рядкового типу, наприклад ["12", "00"]) і перетворюємо їх у масив зі значеннями number ([12, 00])
	// та за допомогою деструктуризації присвоюємо значення елементів масиву
	const [hh, mm] = resultInputValue.split(":").map((value) => Number(value))

	// Збираємо об'єкт Date для введеного значення з інпуту
	const currentDate = new Date()
	const currentYear = currentDate.getFullYear()
	const currentMonth = currentDate.getMonth()
	const currentDay = currentDate.getDate()
	const startTime = new Date(currentYear, currentMonth, currentDay, hh, mm)

	// отримуємо timestamp часу початку процедури
	const startTimeTimestamp = startTime.getTime()
	// обчислюємо timestamp завершення процедури - час який буде через 30хв
	const finishTime = startTimeTimestamp + 1000 * 60 * 30

	const resultContainer = document.getElementById("result_task_2") as HTMLDivElement
	// Перевіряємо якщо кінцевий час більше чим поточний час та якщо початковий час менше за поточний час, то тоді це означає що процедура ще виконується
	if (resultContainer) {
		if (Date.now() < finishTime && Date.now() >= startTimeTimestamp) {
			resultContainer.innerText = "Процедура ще в процессі виконання"
		} else {
			resultContainer.innerText = "Процедура вже закінчена"
		}
	}
}
const resultInputValue = document.getElementById("inp1") as HTMLInputElement
resultInputValue.addEventListener("blur", getProcedureStatus)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 3. Визначити скільки залишилось до кінця робочого дня (до 17.00)
function getRemainingWorktime() {
	const resultContainer = document.getElementById("result_task_3") as HTMLDivElement
	// Визначаємо кінець робочого дня
	const currentDate = new Date()
	const endWorkTime = new Date(
		currentDate.getFullYear(),
		currentDate.getMonth(),
		currentDate.getDate(),
		17,
		0,
	)

	// Визначаємо timestamp кінця робочого дня
	const endWorkTimeTimestamp = endWorkTime.getTime()
	// Визначаємо timestamp часу на даний момент
	const currentTimeTimestamp = Date.now()
	// Визначаємоскільки мс залишилось до кінця робочого дня
	const remainWorkTimeTimestamp = endWorkTimeTimestamp - currentTimeTimestamp
	// переводимо мілісекунди у години
	const remainWorkTimeHours = Math.floor(remainWorkTimeTimestamp / 60 / 60 / 1000)
	// кількість хвилин що залишилось
	const remainWorkTimeMinutes = Math.floor(remainWorkTimeTimestamp / 1000 / 60) % 60
	if (resultContainer) {
		resultContainer.innerText = `Задача 3: До кінця робочого дня залишилось ${remainWorkTimeHours} годин(и) ${remainWorkTimeMinutes} хвилин(и)`
	}
}
getRemainingWorktime()

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 4. Створити функцію, яка дозволяє визначити, чи знаходиться вказана дата і час у межах поточного тижня (від понеділка 0 год, 0хв, до неділі 23год.59хв)
function isDateInCurrentWeek() {
	const currentDate = new Date()
	const currentDay = currentDate.getDay()
	// Визначаємо, скільки днів потрібно відняти, щоб отримати понеділок, але так як дні тижня починаються з 0, то для неділі залишаемо 6
	const daysToSubtract = currentDay === 0 ? 6 : currentDay - 1
	// визначаємо дату понеділка поточного тижня
	currentDate.setDate(currentDate.getDate() - daysToSubtract)
	// встановлюємо час початку понеділка
	currentDate.setHours(0, 0, 0, 0)
	// currentDate ще знадобиться, тому використовуємо її копію щоб визначити понеділок наступного тижня - додаємо до поточного понеділка 7 днів
	const nextMonday = new Date(currentDate)
	nextMonday.setDate(nextMonday.getDate() + 7)

	// отримуємо значення з інпута
	const dateInputValue = (document.getElementById("inp4") as HTMLInputElement).value
	// перетворюэмо значення з ынпута у об'єкт Date
	const selectedDate = new Date(dateInputValue)

	const resultContainer = document.getElementById("result_task_4") as HTMLDivElement
	if (resultContainer) {
		if (selectedDate >= currentDate && selectedDate < nextMonday) {
			resultContainer.innerText = `Введена дата ${selectedDate} знаходиться у межах поточного тижня`
		} else {
			resultContainer.innerText = `Введена дата ${selectedDate} поза межами поточного тижня`
		}
	}
}
const dateInputValue = document.getElementById("inp4") as HTMLInputElement
dateInputValue.addEventListener("blur", isDateInCurrentWeek)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 5. При заході на сайт вітати користувача або відображати повідомлення про те,  скільки хвилин залишилось до початку робочого дня (початок о 8.00).

function getWorkDayRemainingTime() {
	// сьогодні 8:00
	const workDayStart = new Date()
	workDayStart.setHours(8, 0)

	// визначаємо скільки часу залишилось до початку робочого дня
	const remainedTime = workDayStart.getTime() - Date.now()

	const resultContainer = document.getElementById("result_task_5") as HTMLDivElement
	// визначаємо яке повідомлення побачить користувач в залежності від часу заходу на сторінку:
	// якщо він зайшов до 8:00 - значення remainedTime буде додатнє, якщо після 8:00 - від'ємне, якщо в 8:00 - 0
	const minutesRemaining = Math.floor(remainedTime / 60 / 1000)
	const hoursRemaining = Math.floor(remainedTime / 60 / 60 / 1000)
	const timeRamining = Math.floor(remainedTime / 1000 / 60) % 60
	if (resultContainer) {
		if (remainedTime > 0) {
			resultContainer.innerText = `Задача 5: До початку робочого дня залишилось ${minutesRemaining} хвилин(и) або ${hoursRemaining}годин(и) ${timeRamining}хвилин(и)`
		} else {
			resultContainer.innerText = `Задача 5: Робочий день вже розпочався`
		}
	}
}
window.addEventListener("load", getWorkDayRemainingTime)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 6. Вивести скільки зараз годин у Лондоні, Парижі, Сіднеї.
function getTimeInCities() {
	const currentDate = new Date()

	const londonTime = currentDate.toLocaleTimeString("uk-UA", { timeZone: "Europe/London" })
	const parisTime = currentDate.toLocaleTimeString("uk-UA", { timeZone: "Europe/Paris" })
	const sydneyTime = currentDate.toLocaleTimeString("uk-UA", { timeZone: "Australia/Sydney" })

	const resultContainer = document.getElementById("result_task_6") as HTMLDivElement
	if (resultContainer) {
		resultContainer.innerText = `Задача 6:
			Час у Лондоні: ${londonTime} 
			Час у Парижі: ${parisTime} 
			Час у Сіднеї: ${sydneyTime}`
	}
}
getTimeInCities()

// const timeZones = Intl.supportedValuesOf("timeZone")
// console.log(timeZones)
// console.log(Intl.supportedValuesOf('timeZone').filter(tz => tz.includes('Sydney')))
// https://www.techonthenet.com/js/language_tags.php

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 7. Дано список студентів (ім’я і дата народження: у формі тексту (день.місяць.рік). Знайти найстаршого студента

type Student = {
	studentsName: string
	studentsDateOfBirth: string
}

const studentList: Student[] = [
	{
		studentsName: "Oleg",
		studentsDateOfBirth: "15.03.2007",
	},
	{
		studentsName: "Olga",
		studentsDateOfBirth: "10.06.2005",
	},
	{
		studentsName: "John Doe",
		studentsDateOfBirth: "05.08.2000",
	},
	{
		studentsName: "Jane Doe",
		studentsDateOfBirth: "23.05.2001",
	},
]
function getTheOldestStudent(studentsArray: Student[]) {
	// для знаходження найстаршого студента візьмемо першого студента зі списку як найстаршого
	let theOldestStudent = studentsArray[0]
	const [dd, mm, yyyy] = studentsArray[0].studentsDateOfBirth.split(".").map((value) => Number(value))
	let theOldestStudentBirthDate = new Date(yyyy, mm - 1, dd)
	// перебираємо масив студентів
	for (const student of studentsArray) {
		// формат заданої дати не підходить для конструктора Date,тому за дпомогою деструктуризації розбиваємо дату на окремі частини та перетворюємо їх у Number
		// щоб потім окремо вставити їх у конструктор
		const [dd, mm, yyyy] = student.studentsDateOfBirth.split(".").map((value) => Number(value))
		// місяці рахуються починаючи з 0, тому mm - 1
		const currentStudentvBirthDate = new Date(yyyy, mm - 1, dd)
		if (theOldestStudentBirthDate > currentStudentvBirthDate) {
			theOldestStudent = student
			theOldestStudentBirthDate = currentStudentvBirthDate
		}
	}

	const resultContainer = document.getElementById("result_task_7") as HTMLDivElement
	if (resultContainer) {
		resultContainer.innerText = `Задача 7: Найстарший студент - ${theOldestStudent.studentsName}, його рік народження: ${theOldestStudent.studentsDateOfBirth}`
	}
}
getTheOldestStudent(studentList)
// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 8. Визначити скільки пройшло секунд після заходу на сайт перш ніж користувач зробив рух мишкою.

function getTimeBeforeMouseMove() {
	const enterPageTime = Date.now()
	function getTimeDifference() {
		const firstMouseMove = Date.now()
		const timeDifference = (firstMouseMove - enterPageTime) / 1000
		const resultContainer = document.getElementById("result_task_8") as HTMLDivElement
		if (resultContainer) {
			resultContainer.innerText = `Задача 8: Ви поворухнули мишею через ${timeDifference}с після входу на сторінку`
		}
	}
	document.addEventListener("mousemove", getTimeDifference, { once: true })
}
window.addEventListener("load", getTimeBeforeMouseMove)
// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 9. Користувачка планувала оформила дектретну відпустку на 200 днів (дата початку відпустки вводиться). Визначити чи відпустка вже триває і чи не закінчилась.

function getMaternityLeave() {
	const userInputValue = (document.getElementById("inp9") as HTMLInputElement).value
	const userInputDateFormat = new Date(userInputValue)
	const startVacationTimestamp = userInputDateFormat.getTime()

	const endVacationTimestamp = userInputDateFormat.setDate(userInputDateFormat.getDate() + 200)

	const currentDate = Date.now()

	const resultContainer = document.getElementById("result_task_9") as HTMLDivElement
	if (resultContainer) {
		if (currentDate <= endVacationTimestamp && currentDate >= startVacationTimestamp) {
			resultContainer.innerText = `На сьогодняшній день відпустка ще триває`
		} else if (currentDate > endVacationTimestamp) {
			resultContainer.innerText = `На сьогодняшній день відпустка вже закінчилась`
		} else {
			resultContainer.innerText = `На сьогодняшній день відпустка ще не почалась`
		}
	}
}
const userInputValue = document.getElementById("inp9") as HTMLInputElement
userInputValue.addEventListener("blur", getMaternityLeave)
// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 10 . Дано дата виробництва йогурта (вводимо рік, місяць, день) та кількість днів придатності. Визначити чи є він придатним на даний момент.
function getExpirationDate() {
	const dateOfManufacture = new Date((document.getElementById("inp10") as HTMLInputElement).value)
	const numberOfDaysOfShelfLife = (document.getElementById("inp11") as HTMLInputElement).value

	// переводимо введені значення у Number
	const dateOfManufactureTimeStamp = dateOfManufacture.getTime()
	const numberOfDaysOfShelfLifeMs = Number(numberOfDaysOfShelfLife) * 1000 * 60 * 60 * 24

	// дата кінця терміну придатності
	const expirationDate = new Date(dateOfManufactureTimeStamp + numberOfDaysOfShelfLifeMs)

	const currentDate = new Date()

	const resultContainer = document.getElementById("result_task_10") as HTMLDivElement
	if (resultContainer) {
		if (expirationDate > currentDate && dateOfManufacture <= currentDate) {
			resultContainer.innerText = "На даний момент йогурт придатний"
		} else {
			resultContainer.innerText = "На даний момент йогурт непридатний"
		}
	}
}
const userButton = document.getElementById("button1") as HTMLButtonElement
userButton.addEventListener("click", getExpirationDate)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Задача 12. Сформувати масив з 1000 елементів від 1 до 800. Порівняти час сортування бульбашкою і  вставкою.
function getRandNumArray(min: number, max: number, amount: number) {
	return Array.from({ length: amount }, () => min + Math.floor(Math.random() * (max - min + 1)))
}

// щоб результати заміру часу сортування були більш коректними - зробив 2 однакові масиви
const arrayForBubblesort = getRandNumArray(1, 800, 1000)
const arrayForInsertionSort = [...arrayForBubblesort]

// сортування бульбашкою
function bubbleSort(arr: number[]): [number[], number] {
	let changeStatus: boolean
	let lastIndex: number = arr.length
	let swapCount: number = 0
	do {
		changeStatus = false
		for (let i = 1; i < lastIndex; i++) {
			if (arr[i - 1] > arr[i]) {
				const temp = arr[i - 1]
				arr[i - 1] = arr[i]
				arr[i] = temp
				changeStatus = true
				swapCount++
			}
		}
		lastIndex--
	} while (changeStatus)
	return [arr, swapCount]
}
const bubbleStartTime = new Date().getTime()
const [arr, swapCount] = bubbleSort(arrayForBubblesort)
const bubbleFinishTime = new Date().getTime()

const bubbleTime = (bubbleFinishTime - bubbleStartTime) / 1000

// Сортування вставкою
function insertionSort(randomArr: number[]): [number[], number] {
	let countSwaps: number = 0
	for (let i = 1; i < randomArr.length; i++) {
		const currentElement = randomArr[i]
		let k = i - 1
		while (k >= 0 && randomArr[k] > currentElement) {
			randomArr[k + 1] = randomArr[k]
			k--
			countSwaps++
		}
		randomArr[k + 1] = currentElement
	}
	return [randomArr, countSwaps]
}
const insertionStartTime = new Date().getTime()
const [randomArr, countSwaps] = insertionSort(arrayForInsertionSort)
const insertionFinishTime = new Date().getTime()

const insertionTime = (insertionFinishTime - insertionStartTime) / 1000

// результати на сторінку
const resultsContainer = document.getElementById("result_task_12") as HTMLDivElement
if (resultsContainer) {
	resultsContainer.innerText = `Задача 12: 
Час сортування бульбашкою: ${bubbleTime}с
Час сортування вставкою: ${insertionTime}с`
}
