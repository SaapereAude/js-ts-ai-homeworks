"use strict";
// Задача 5. Відобразити таблицю з випадковими числами (її треба динамічно створити і вставити на сторінку). 
// Кількість рядків і стовпців задає користувач. 
function drawTable() {
    const rowsInput = Number(document.getElementById("rows").value);
    const columnsInput = Number(document.getElementById("columns").value);
    const tableEl = document.createElement("table");
    document.querySelector(".result")?.append(tableEl);
    for (let rows = 0; rows < rowsInput; rows++) {
        const row = document.createElement("tr");
        for (let columns = 0; columns < columnsInput; columns++) {
            const column = document.createElement("td");
            column.innerText = Math.random().toFixed(3);
            row.append(column);
        }
        tableEl.append(row);
    }
}
const drawTableButton = document.querySelector(".button-table");
drawTableButton.onclick = drawTable;
