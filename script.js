const n = 7;

const index = (n % 10) + 1;

const elements = document.querySelectorAll("body *");

if (elements.length > index + 1) {

    elements[index].id = "firstTarget";
    elements[index + 1].id = "secondTarget";

    const el1 = document.getElementById("firstTarget");
    const el2 = document.querySelector("#secondTarget");

    const colors1 = {
        background: "red",
        text: "black"
    };

    const colors2 = {
        background: "green",
        text: "white"
    };

    let toggled = false;

    el1.addEventListener("click", function () {
        if (!toggled) {
            el1.style.backgroundColor = colors1.background;
            el1.style.color = colors1.text;
        } else {
            el1.style.backgroundColor = colors2.background;
            el1.style.color = colors2.text;
        }
    });

    el2.addEventListener("click", function () {
        if (!toggled) {
            el2.style.backgroundColor = colors2.background;
            el2.style.color = colors2.text;
        } else {
            el2.style.backgroundColor = colors1.background;
            el2.style.color = colors1.text;
        }

        toggled = !toggled;
    });

} else {
    console.warn("На сторінці недостатньо елементів для обраного номера варіанта.");
}


const addBtn = document.getElementById("addImage");
const increaseBtn = document.getElementById("increaseImage");
const decreaseBtn = document.getElementById("decreaseImage");
const removeBtn = document.getElementById("removeImage");
const container = document.querySelector(".container");

let image = document.getElementById("cityImage");

let scale = 1;

addBtn.addEventListener("click", function () {
    if (!image) {
        image = document.createElement("img");
        image.src = "lviv.jpg";
        image.alt = "Львів";
        image.id = "cityImage";
        image.style.width = "400px";
        image.style.display = "block";
        container.appendChild(image);
    } else {
        alert("Зображення вже додано!");
    }
});

increaseBtn.addEventListener("click", function () {
    if (image) {
        scale += 0.1;
        image.style.width = `${400 * scale}px`;
    }
});

decreaseBtn.addEventListener("click", function () {
    if (image && scale > 0.3) {
        scale -= 0.1;
        image.style.width = `${400 * scale}px`;
    }
});


removeBtn.addEventListener("click", function () {
    if (image) {
        image.remove();
        image = null;
        scale = 1;
    }
});
