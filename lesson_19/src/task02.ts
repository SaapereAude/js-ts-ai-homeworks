// Задача 2. Дано 5 елементів input.
// При введенні значення у якийсь із них необхідно автоматично заповнювати інші
// (усі попередні у спадному порядку(кожен попередній має значення на 1 менше за наступний),
// усі наступні на 1 більше (кожен наступне на 1 більше за попереднього)

function fillInputs(e: Event) {
	let targetInput = e.target as HTMLInputElement
	const targetInputValue = Number(targetInput.value)

	let previousInputValue = targetInputValue
	let nextInputValue = targetInputValue
	const startInput = targetInput

	while (targetInput.parentElement?.previousElementSibling) {
		const previousInput = targetInput.parentElement?.previousElementSibling?.children[0] as HTMLInputElement
		targetInput = previousInput

		previousInputValue -= 1
		previousInput.value = previousInputValue.toString()
	}
	targetInput = startInput
	while (targetInput.parentElement?.nextElementSibling) {
		const nextInput = targetInput.parentElement?.nextElementSibling?.children[0] as HTMLInputElement
		targetInput = nextInput

		nextInputValue += 1
		nextInput.value = nextInputValue.toString()
	}
}

// const inputsList = document.querySelectorAll(".results__input") as NodeListOf<HTMLInputElement>
// for (const input of inputsList) {
// 	input.onchange = fillInputs
// }

const results = document.querySelector(".results") as HTMLDivElement
results.addEventListener("change", fillInputs)
