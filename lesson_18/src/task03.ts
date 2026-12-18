// Задача 3. Користувач задає рік народження. Визначити кількість років користувача.

function getAge(currentYear = 2026) {
	const userYearOfBirth = Number((document.getElementById("year_of_birth") as HTMLInputElement).value)
	const resultInput = document.querySelector(".age") as HTMLSpanElement

	const userAge = currentYear - userYearOfBirth

	resultInput.innerText = userAge.toString()
}

document.getElementById("year_of_birth")!.onchange = () => getAge()