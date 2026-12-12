let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active');
}

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".project-card .btn");

    buttons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation(); 
            const card = btn.closest(".project-card");
            card.classList.toggle("expanded");
            if (card.classList.contains("expanded")) {
                btn.textContent = "Collapse";
            } else {
                btn.textContent = "Review Project";
            }
        });
    });
});