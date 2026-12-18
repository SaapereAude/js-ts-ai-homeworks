"use strict";
// Задача 6. Користувач задає кількість оцінок і натискає на кнопку «get table».
// В результаті формується таблиця з input, куди користувач вводить оцінки.
//  Після цього натискає на кнопку “get sum” і знаходить середнє значення.
function getTable() {
    const gradesAmountInput = Number(document.getElementById("grades_amount").value);
    const tableEl = document.createElement("table");
    const resultEl = document.querySelector(".result-task");
    resultEl?.append(tableEl);
    for (let rows = 0; rows < gradesAmountInput; rows++) {
        const row = document.createElement("tr");
        for (let columns = 0; columns < 1; columns++) {
            const tableDataEl = document.createElement("td");
            row.append(tableDataEl);
            const inputEl = document.createElement("input");
            inputEl.className = "result__grade";
            tableDataEl.append(inputEl);
        }
        tableEl.append(row);
    }
    const buttoneEl = document.createElement("button");
    buttoneEl.setAttribute("id", "get_sum");
    buttoneEl.innerText = "Get sum";
    resultEl?.append(buttoneEl);
    document.getElementById("get_sum").onclick = getSum;
}
function getSum() {
    const grades = document.querySelectorAll(".result__grade");
    let sumGrades = 0;
    for (const grade of grades) {
        sumGrades += Number(grade.value);
    }
    const averageGrade = sumGrades / grades.length;
    const averageGradeContainer = document.createElement("div");
    averageGradeContainer.innerText = `Середній бал: ${averageGrade.toFixed(1)}`;
    document.querySelector(".result-task")?.append(averageGradeContainer);
}
const getTableButton = document.getElementById("get_table");
getTableButton.onclick = getTable;
