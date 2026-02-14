let slides = document.querySelectorAll(".slide");
let progress = document.querySelector(".progress");
let dotsContainer = document.querySelector(".dots");

let index = 0;
let autoSlide = true;
let interval;
let audio = new Audio();

// Buat dot navigation
slides.forEach((_, i) => {
    let dot = document.createElement("span");
    dot.addEventListener("click", () => {
        index = i;
        showSlide(index);
    });
    dotsContainer.appendChild(dot);
});

function showSlide(i){
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");

    document.querySelectorAll(".dots span").forEach(dot => dot.classList.remove("active-dot"));
    document.querySelectorAll(".dots span")[i].classList.add("active-dot");

    progress.style.width = ((i+1)/slides.length)*100 + "%";

    // STOP audio sebelumnya
    audio.pause();
    audio.currentTime = 0;

    let audioSrc = slides[i].getAttribute("data-audio");
    if(audioSrc){
        audio.src = audioSrc;
        audio.play().catch(err => console.log("Audio butuh klik dulu"));
    }
}

function nextSlide(){
    index = (index + 1) % slides.length;
    showSlide(index);
}

function prevSlide(){
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

function toggleAuto(){
    if(autoSlide){
        clearInterval(interval);
        autoSlide = false;
    } else {
        startAuto();
        autoSlide = true;
    }
}

function startAuto(){
    interval = setInterval(nextSlide, 6000);
}

// WAJIB klik dulu supaya audio aktif
document.addEventListener("click", function(){
    audio.play().catch(()=>{});
});

showSlide(index);
startAuto();
