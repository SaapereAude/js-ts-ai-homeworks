// Задача 1. Описати масив об’єктів – сайтів розроблених компанією з такими властивостями
// ----- Властивості ------
// -	назва компанії на час розробки (назву періодично змінюють)
// -	власник компанії
// -	спонсори (масив спонсорів)
//             прізвище спонсора
//       		ім’я  спонсора
//       		сума вкладень спонсора
// -	рік випуску
// -	вартість сайту
// Знайти:
// 1) загальну вартість усіх сайтів
// 2) кількість сайтів, що було зроблено між 2000 та 2009 рр.
// 3) кількість сайтів, де сума спонсорських вкладень була більшою за 100000
// 4) створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
// 5) знайти рік, коли прибуток був найбільшим
// 6) упорядкувати список за спаданням прибутку
// 7) Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000

// Описуємо типи
type Website = {
	companyName: string
	companyOwner: string
	sponsors: Sponsor[]
	releaseYear: number
	websiteCost: number
}
type Sponsor = {
	sponsorLastName: string
	sponsorName: string
	sponsorInvestmentAmount: number
}

const websites: Website[] = [
	{
		companyName: "Intel",
		companyOwner: "Gordon Moore",
		sponsors: [
			{
				sponsorLastName: "Intel Sponsor's Last Name",
				sponsorName: "Intel Sponsor's First Name",
				sponsorInvestmentAmount: 2000000,
			},
			{
				sponsorLastName: "Intel Second Sponsor's Last Name",
				sponsorName: "Intel Second Sponsor's First Name",
				sponsorInvestmentAmount: 5000000,
			},
		],
		releaseYear: 2001,
		websiteCost: 500000,
	},
	{
		companyName: "AMD",
		companyOwner: "Lisa Su",
		sponsors: [
			{
				sponsorLastName: "AMD Sponsor's Last Name",
				sponsorName: "AMD Sponsor's First Name",
				sponsorInvestmentAmount: 7000000,
			},
			{
				sponsorLastName: "Intel Second Sponsor's Last Name",
				sponsorName: "Intel Second Sponsor's First Name",
				sponsorInvestmentAmount: 4000000,
			},
		],
		releaseYear: 2021,
		websiteCost: 10000,
	},
	{
		companyName: "nVidia",
		companyOwner: "Jensen Huang",
		sponsors: [
			{
				sponsorLastName: "nVidia Sponsor's Last Name",
				sponsorName: "nVidia Sponsor's First Name",
				sponsorInvestmentAmount: 1000000,
			},
			{
				sponsorLastName: "Intel Second Sponsor's Last Name",
				sponsorName: "Intel Second Sponsor's First Name",
				sponsorInvestmentAmount: 6000000,
			},
		],
		releaseYear: 2007,
		websiteCost: 7000,
	},
]
// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 1) загальну вартість усіх сайтів
const totalWebsiteSum: number = websites.reduce(
	(previousSum, currentValue) => previousSum + currentValue.websiteCost,
	0,
)
document.write(`1) Загальна вартість усіх сайтів: ${totalWebsiteSum}<br>`)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 2) кількість сайтів, що було зроблено між 2000 та 2009 рр.
const websitesQuantityBetweenYears: number = websites.reduce((previousSum, currentValue) => {
	if (currentValue.releaseYear >= 2000 && currentValue.releaseYear <= 2009) previousSum += 1
	return previousSum
}, 0)
document.write(
	`2) Кількість сайтів, що було зроблено між 2000 та 2009 рр.: ${websitesQuantityBetweenYears}<br>`,
)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 3) кількість сайтів, де сума спонсорських вкладень була більшою за 100000
const investmentAmountMoreThan100000: number = websites.reduce((previousValue, website) => {
	let investmentMoreThan1000PerWebsite: number = website.sponsors.reduce(
		(previousSum, sponsor) => previousSum + sponsor.sponsorInvestmentAmount,
		0,
	)
	return investmentMoreThan1000PerWebsite > 100000 ? previousValue + 1 : previousValue
}, 0)
document.write(
	`3) Кількість сайтів, де сума спонсорських вкладень була більшою за 100000: ${investmentAmountMoreThan100000}<br>`,
)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 4) створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
const totalSponsorsList: Sponsor[] = websites.map((website) => website.sponsors).flat()
document.write('4) Результат виведений у консолі <br>')
// document.write(`4) Загальний масив усіх спонсорів: ${JSON.stringify(totalSponsorsList)}<br>`)
console.log("4) Загальний масив усіх спонсорів:")
console.table(totalSponsorsList)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 5) знайти рік, коли прибуток був найбільшим

const maxProfitableYear = websites.reduce(
	(maxProfit, currentValue) => {
		const currentWebsiteTotalInvestment = currentValue.sponsors.reduce(
			(previousSponsor, currentSponsor) => previousSponsor + currentSponsor.sponsorInvestmentAmount,
			0,
		)
		if (currentWebsiteTotalInvestment > maxProfit.maxInvestment) {
			return {
				maxInvestment: currentWebsiteTotalInvestment,
				maxProfitableYear: currentValue.releaseYear,
			}
		} else {
			return maxProfit
		}
	},
	{
		maxInvestment: -Infinity,
		maxProfitableYear: 0,
	},
)
document.write(`5) Рік, коли прибуток був найбільшим: ${JSON.stringify(maxProfitableYear)}<br>`)
// console.log("5) Рік, коли прибуток був найбільшим:")
// console.table(maxProfitableYear)

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 6) упорядкувати список за спаданням прибутку
// const copyWebsites = [...websites]
const copyWebsites: Website[] = JSON.parse(JSON.stringify(websites))
const profitDescendingList = copyWebsites.sort((a, b) => {
	const firstCompany = a.sponsors.reduce(
		(previousValue, currentValue) => previousValue + currentValue.sponsorInvestmentAmount,
		0,
	)
	const secondCompany = b.sponsors.reduce(
		(previousValue, currentValue) => previousValue + currentValue.sponsorInvestmentAmount,
		0,
	)
	return secondCompany - firstCompany
})
// document.write(`6) Список за спаданням прибутку: ${JSON.stringify(profitDescendingList)}<br>`)
document.write('6) Результат виведений у консолі <br>')
console.table(websites)
console.log("6) Список за спаданням прибутку:")
console.table(profitDescendingList)

// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- 

// 7) Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000

// Варіант розв'язку 1
// const websitesCopy: Website[] = JSON.parse(JSON.stringify(websites))
// const websitesLessThan10000: Website[] = websitesCopy.filter((website) => website.websiteCost < 10000)
// const websitesGreaterThan10000: Website[] = websitesCopy.filter((website) => website.websiteCost >= 10000)

// Варіант розв'язку 2
const websitesLessThan10000: Website[] = websites.filter((website) => website.websiteCost < 10000)
	.map((website) => JSON.parse(JSON.stringify(website)))

const websitesGreaterThan10000: Website[] = websites.filter((website) => website.websiteCost >= 10000)
	.map((website) => JSON.parse(JSON.stringify(website)))

document.write('7) Результат виведений у консолі <br>')
console.log("7) Копіїї об’єктів, що містять сайти з вартість до 10000:")
console.table(websitesLessThan10000)
console.log("7) Копіїї об’єктів, що містять сайти з вартість більше 10000:")
console.table(websitesGreaterThan10000)