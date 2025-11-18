const slider = document.querySelector(".slider_work");
const btnPrev = document.querySelector(".btn_previus");
const btnNext = document.querySelector(".btn_next");

let isMoving = false;

// Función para mover slider con animación
function animate(direction) {
    if (isMoving) return;
    isMoving = true;

    const slideWidth = slider.querySelector("li").offsetWidth + 20; // 20 = gap
    slider.style.transition = "transform 0.4s ease";
    slider.style.transform = `translateX(${direction * -slideWidth}px)`;

    slider.addEventListener("transitionend", function handler() {
        slider.style.transition = "none";
        slider.style.transform = "translateX(0)";

        // SI ES DERECHA → mover primero al final
        if (direction === 1) {
            slider.appendChild(slider.firstElementChild);
        }

        // SI ES IZQUIERDA → mover último al inicio
        else {
            slider.insertBefore(slider.lastElementChild, slider.firstElementChild);
        }

        isMoving = false;
        slider.removeEventListener("transitionend", handler);
    });
}

// Flecha derecha → siguiente
btnNext.addEventListener("click", () => animate(1));

// Flecha izquierda → anterior
btnPrev.addEventListener("click", () => animate(-1));
