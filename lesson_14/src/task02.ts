// Задача 2. Розробити функцію, у яку передають об’єкт (день, місяць, рік). Визначити, який буде рік через N місяців.

// Розв'язок та вивід на сторінку

type DateObj = {
	day: number
	month: number
	year: number
}

const userDate: DateObj = {
	day: 30,
	month: 11,
	year: 2026,
}

function getShiftedYear({ month, year }: DateObj, numberOfMonths: number) {
	let sumMonth: number = month + numberOfMonths
	let shiftedYear: number = year + Math.floor(sumMonth / 12)
	return shiftedYear
}
const months: number = parseInt(prompt("Вкажіть число місяців=")!)
const shiftedYear = getShiftedYear(userDate, months)
alert(`Через ${months} місяців буде ${shiftedYear} рік`)
