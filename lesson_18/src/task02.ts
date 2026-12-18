// Задача 2. Зробити конвертер валют (курси валют – константи у скрипті)

function convertMoney(dollarRate = 46, euroRate = 49) {
	const grnAmount = Number((document.getElementById("grn") as HTMLInputElement).value)

	const dollarInput = document.getElementById("dollars") as HTMLInputElement
	const euroInput = document.getElementById("euro") as HTMLInputElement

	const dollarAmount = grnAmount / dollarRate
	const euroAmount = grnAmount / euroRate

	dollarInput.value = dollarAmount.toFixed(2)
	euroInput.value = euroAmount.toFixed(2)
}
(document.querySelector(".convert-button") as HTMLButtonElement)!.onclick = () => convertMoney()
