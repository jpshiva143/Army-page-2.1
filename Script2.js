const slides = [
    { src: "img2.jpg", caption: "IMP EVENTS - ANNUAL TRAINING INSPECTION" },
    { src: "img3.jpg", caption: "TECHNICAL WORKSHOP & LAB DEMONSTRATION" },
    { src: "img4.jpg", caption: "PASSING OUT PARADE & AWARDS CEREMONY" },
    { src: "img5.jpg", caption: "INTER-UNIT SPORTS CHAMPIONSHIP" }
];

let currentIndex = 0;
let slideInterval;

const slideImg = document.getElementById("slide-img");
const slideCaption = document.getElementById("slide-caption");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    if (index >= slides.length) currentIndex = 0;
    else if (index < 0) currentIndex = slides.length - 1;
    else currentIndex = index;

    slideImg.src = slides[currentIndex].src;
    slideCaption.textContent = slides[currentIndex].caption;

    dots.forEach((dot, i) => {
        dot.classList.toggle("dot-active", i === currentIndex);
    });
}

function changeSlide(step) {
    showSlide(currentIndex + step);
    resetTimer();
}

function goToSlide(index) {
    showSlide(index);
    resetTimer();
}

function startTimer() {
    slideInterval = setInterval(() => {
        showSlide(currentIndex + 1);
    }, 4000);
}

function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
}

// Start automatic slideshow on load
startTimer();
