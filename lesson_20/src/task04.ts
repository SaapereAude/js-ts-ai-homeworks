// Задача 4. На сторінці міститься певна кількість кнопок і інпутів. Підраховувати загальну кількість кліків окремо на кнопках і окремо на інпутах.

class ClickCounter {
	private _inputClickCounter : number = 0
	private _buttonClickCounter : number = 0
	private _elemInputCounterValue !: HTMLDivElement
	private _elemButtonCounterValue !: HTMLDivElement
	constructor(private _placeholders: string[], private _buttons:string[]) {}

	createInput(placeholder: string, id:string) {
		const input = document.createElement("input") as HTMLInputElement
		input.setAttribute("type", "number")
		input.setAttribute("placeholder", placeholder)
		input.setAttribute("id", id)
		input.classList.add("counter-results__input")
		return input
	}
	createButton(buttonText:string){
		const button = document.createElement("button") as HTMLButtonElement
		button.type = "button"
		button.classList.add("counter-results__btn")
		button.innerText = `${buttonText}`
		return button
	}
	createResultsFields (text:string){
		const resultField = document.createElement("div") as HTMLDivElement
		resultField.classList.add("counter-results__counter")
		resultField.innerText = `${text}`
		
		const resultFieldSpan = document.createElement("span") as HTMLSpanElement

		resultField.append(resultFieldSpan)

		return resultField
	}

	countClicks(e:MouseEvent){
		const targetElement = e.target as HTMLElement

		if(targetElement.classList.contains("counter-results__input")){
			this._inputClickCounter ++
			this._elemInputCounterValue.querySelector("span")!.textContent = `${this._inputClickCounter}`
		}

		if(targetElement.classList.contains("counter-results__btn")){
			this._buttonClickCounter ++
			this._elemButtonCounterValue.querySelector("span")!.textContent = `${this._buttonClickCounter}`
		}
	}

	render(targetContainerSelector: string) {
		const form = document.createElement("form") as HTMLFormElement
		form.setAttribute("action", "#")
		form.classList.add("counter-results__form")

		let idCounter = 0
		for (const placeholder of this._placeholders) {
			form.append(this.createInput(placeholder, `id_${idCounter}`))
			idCounter++
		}

		for (const button of this._buttons) {
			form.append(this.createButton(button))
		}


		if (targetContainerSelector) {
			const targetContainer = document.querySelector(targetContainerSelector)
			targetContainer?.append(form)

			this._elemInputCounterValue = this.createResultsFields("Натискань на інпути: ")
			this._elemButtonCounterValue = this.createResultsFields("Натискань на кнопки: ")
			
			targetContainer?.append(this._elemInputCounterValue)
			targetContainer?.append(this._elemButtonCounterValue)
		}

		form.addEventListener('click', this.countClicks.bind(this))
	}
}

const placeholdersList = ["Вік", "Зріст", "Вага", "Заробітна плата", "Стаж", "Номер відділу", "Порядковий номер"]
const buttonsList = ["Кнопка 1", "Кнопка 2", "Кнопка 3",]
const formInputs = new ClickCounter(placeholdersList, buttonsList)
formInputs.render(".counter-results")