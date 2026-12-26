// Задача 3. На формі вводять 7 числових значень (вік, зріст, вага, заробітна плата, стаж, номер відділу, порядковий номер).
// Додати подію обробки події click на форму і якщо клік на внутрішньому input, то автоматично замінювати значення його на 0. Використати делегування

class EmployeeDetailsForm {
	constructor(private _placeholders: string[]) {}

	createInput(placeholder: string, id:string) {
		const input = document.createElement("input") as HTMLInputElement
		input.setAttribute("type", "number")
		input.setAttribute("placeholder", placeholder)
		input.setAttribute("id", id)
		input.classList.add("results__input")
		return input
	}

	changeInputValue(e:Event){
		const targetElement = e.target as HTMLInputElement
		// зробив другу умову для перевірки, щоб при повторному кліку на заповнений інпут його значення не змінювалось на 0
		if(targetElement.classList.contains("results__input") && targetElement.value === ""){
			targetElement.value = "0"
		}
	}

	render(targetContainerSelector: string) {
		const form = document.createElement("form") as HTMLFormElement
		form.setAttribute("action", "#")
		form.classList.add("results__form")

		let idCounter = 0
		for (const placeholder of this._placeholders) {
			form.append(this.createInput(placeholder, `id_${idCounter}`))
			idCounter++
		}
		
		// form.append(this.createInput("Вік"))
		// form.append(this.createInput("Зріст"))
		// form.append(this.createInput("Вага"))
		// form.append(this.createInput("Заробітна плата"))
		// form.append(this.createInput("Стаж"))
		// form.append(this.createInput("Номер відділу"))
		// form.append(this.createInput("Порядковий номер"))

		if (targetContainerSelector) {
			document.querySelector(targetContainerSelector)?.append(form)
		}
		form.addEventListener('click', this.changeInputValue.bind(this))
	}
}

const placeholders = ["Вік", "Зріст", "Вага", "Заробітна плата", "Стаж", "Номер відділу", "Порядковий номер"]
const form = new EmployeeDetailsForm(placeholders)
form.render(".results")
