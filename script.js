const slides = [
    "images/city1.jpg",
    "images/city2.jpg",
    "images/city3.jpg"
];

let currentSlide = 0;

function showSlide() {
    document.getElementById("slide").src = slides[currentSlide];
}

function nextSlide() {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide();
}

function prevSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide();
}

function toggleTheme() {
    const body = document.body;

    if (body.classList.contains("light-theme")) {
        body.classList.remove("light-theme");
        body.classList.add("dark-theme");
    } else {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
    }
}