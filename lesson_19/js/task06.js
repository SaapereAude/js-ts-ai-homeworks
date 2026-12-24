"use strict";
// Задача 6. Дано список спортсменів. Потрібно сформувати список тих, які будуть брати участь у змаганні.
// При цьому є два стовпці. В одному відображені всі спортсмени, в іншому – список тих, хто був вибраний.
// При натисканні на зелену стрілку спортсмен переміщається у список для змагань.
// При натисканні на червону стрілку спортсмен переміщається у загальний список.
function changeList(e) {
    const targetEl = e.target;
    // знаходимо контейнер з загальним списком гравців
    const sectionContainer = targetEl.closest(".team__section");
    // знаходимо гравця якого обрали натиснвши на кнопку ⇒
    const currentPlayer = targetEl.closest(".team__player");
    // натискаємо на зелену кнопку
    if (targetEl.classList.contains("team__button--right")) {
        // знаходимо контейнер з обраними гравцями
        const nextSection = sectionContainer?.nextElementSibling;
        // знаходимо список з обраними гравцями у контейнері
        const nextSectionItems = nextSection?.querySelector(".team.team--selected");
        // додаємо гравця до списку
        nextSectionItems?.append(currentPlayer);
        // міняємо колір і напрямок стрілки
        // targetEl.classList.remove("team__button--right")
        // targetEl.classList.add("team__button--left")
        targetEl.classList.replace("team__button--right", "team__button--left");
        // натискаємо на червону кнопку
    }
    else if (targetEl.classList.contains("team__button--left")) {
        const sectionContainer = targetEl.closest(".team__section");
        const previousSection = sectionContainer?.previousElementSibling;
        const previousSectionItems = previousSection?.querySelector(".team.team--common");
        const currentPlayer = targetEl.closest(".team__player");
        previousSectionItems?.append(currentPlayer);
        targetEl.classList.replace("team__button--left", "team__button--right");
    }
}
const teams = document.querySelector(".teams");
teams.addEventListener("click", changeList);
