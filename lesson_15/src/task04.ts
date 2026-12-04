// Задача 4. Розробити клас Baner
// 			Поля:
// 					1. Масив об’єктів ( графічних зображень та посилань на сайти)
// 			Методи:
// 				   1. Метод випадкового вибору об’єкта (графічного зображення та посилання).
// 					2. Метод виведення випадкового банера.

type BannerObject = {
	imgSrc: string
	websiteLink: string
}

class Banner {
	// Масив об’єктів ( графічних зображень та посилань на сайти)
	bannerSourceArray: BannerObject[]
	constructor(bannerSourceArray: BannerObject[]) {
		this.bannerSourceArray = bannerSourceArray
	}

	//1. Метод випадкового вибору об’єкта (графічного зображення та посилання). Тут нам потрібен випадковий індекс з масиву.
	getRandomBanner(): BannerObject {
		return this.bannerSourceArray[Math.floor(Math.random() * this.bannerSourceArray.length)]
	}

	//2. Метод виведення випадкового банера.
	render(){
		const randomBanner = this.getRandomBanner()
		document.write(`
				<a href="${randomBanner.websiteLink}">
					<img src="${randomBanner.imgSrc}" alt="img">
				</a>
			`)
	}
}
// Масив з об'єктами у яких знаходяться шлях до зображення та лінк до сайту
const bannerArray: BannerObject[] = [
	{
		imgSrc:
			"https://png.pngtree.com/png-vector/20250513/ourmid/pngtree-joyful-emoji-with-thumbs-up-perfect-for-social-media-graphics-png-image_16239943.png",
		websiteLink: "https://www.google.com/",
	},
	{
		imgSrc:
			"https://media.istockphoto.com/id/868644330/photo/happy-emoji-isolated-on-white-background-emoticon-with-raised-hands-3d-rendering.jpg?s=612x612&w=0&k=20&c=XOlAgx55js5hRd8bQGb0IsIxKLdGvoWHvDaA5J-NNl0=",
		websiteLink: "https://github.com/",
	},
	{
		imgSrc:
			"https://st3.depositphotos.com/1472772/17102/i/450/depositphotos_171022090-stock-photo-lol-emoji-isolated-on-white.jpg",
		websiteLink: "https://www.ukr.net/",
	},
]
// Створення єкземпляру классу та виклик методу render()
const banner = new Banner(bannerArray)
banner.render()