// Задача 1. Дано 10 рядків тексту «Hello!» у окремих div. При кліку на якийсь із них усі наступні повинні бути зафарбовані у червоний колір.

// function colorText(event: PointerEvent) {
// 	let el = event.target as HTMLElement
	
// 	while (el?.nextElementSibling) {
// 		el = el.nextElementSibling as HTMLElement
// 		el.style.backgroundColor = "red"
// 	}
// }

// const divList = document.querySelectorAll(".results__hello") as NodeListOf<HTMLElement>
// for (const div of divList) {
// 	div.onclick = colorText
// }

// Варіант з делегуванням 
function colorText(event: MouseEvent) {
	const target = event.target as HTMLElement
	
	let el = target
	while (el?.nextElementSibling) {
		el = el.nextElementSibling as HTMLElement
		el.style.backgroundColor = "red"
	}
}

const result = document.querySelector(".results") as HTMLElement
result.addEventListener('click', colorText)
