const textElement = document.querySelector('.hero h1');

const textToType = "Bandile Lubanyana";

textElement.innerHTML = "";

let i = 0;

function typeWriter() {
    if (i < textToType.length) {
        textElement.innerHTML += textToType.charAt(i);

        i++;

        setTimeout(typeWriter, 100);
    }
}

window.onload = typeWriter;