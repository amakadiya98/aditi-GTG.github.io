// Mobile Menu Toggle Script
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const menuOverlay = document.getElementById("menuOverlay");


hamburger.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    menuOverlay.classList.add("active");
});

menuOverlay.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
});


mobileMenu.addEventListener("click", (e) => {
    e.stopPropagation();
});

// Header Scroll Effect
const header = document.querySelector(".theme-header-part");

window.addEventListener("scroll", () => {
    if (window.scrollY > 1) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

//counting section
const counters = document.querySelectorAll(".counter-box h6");

const animateCounter = (counter, duration = 5000) => {
    const target = +counter.dataset.target;
    const startTime = performance.now();

    const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(progress * target);

        counter.innerText = value + "%";

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.innerText = target + "%";
        }
    };

    requestAnimationFrame(update);
};


const observer = new IntersectionObserver(
    (entries) => {
        if (entries[0].isIntersecting) {
            counters.forEach((counter) => animateCounter(counter, 5000));
            observer.disconnect();
        }
    },
    { threshold: 0.5 }
);

observer.observe(document.querySelector(".counter-section"));

// subscription accordions 
const singleRadio = document.getElementById("single-subscription");
const doubleRadio = document.getElementById("double-subscription");

const singleDetails = document.querySelector(
    '[data-subscription="single"] .details-part'
);
const doubleDetails = document.querySelector(
    '[data-subscription="double"] .details-part'
);

// Default state
singleRadio.checked = true;
singleDetails.classList.add("active");
doubleDetails.classList.remove("active");

singleRadio.addEventListener("change", () => {
    if (singleRadio.checked) {
        singleDetails.classList.add("active");
        doubleDetails.classList.remove("active");
    }
});

doubleRadio.addEventListener("change", () => {
    if (doubleRadio.checked) {
        doubleDetails.classList.add("active");
        singleDetails.classList.remove("active");
    }
});

// Accordion Script
const items = document.querySelectorAll(".accordion-item");

items.forEach(item => {
    const header = item.querySelector(".accordion-header");
    const icon = item.querySelector(".icon");

    header.addEventListener("click", () => {

        items.forEach(i => {
            if (i !== item) {
                i.classList.remove("active");
                i.querySelector(".icon").src = "./assets/images/icon/plus.svg";
            }
        });

        item.classList.toggle("active");
        icon.src = item.classList.contains("active") ? "./assets/images/icon/minus.svg" : "./assets/images/icon/plus.svg";


    });
});

// slider 
let autoSlideInterval = null;
const AUTO_SLIDE_DELAY = 3000; 

let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let prev = document.querySelector(".prev");
let next = document.querySelector(".next");

let index = 0;

function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    slides[i].classList.add("active");
    dots[i].classList.add("active");
}

next.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
    startAutoSlide();

});

prev.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
    startAutoSlide();

});

function attachDotEvents() {
    dots.forEach((dot, i) => {
        dot.onclick = () => {
            index = i;
            showSlide(index);
            startAutoSlide();
        };
    });
}

attachDotEvents();
startAutoSlide();

function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
        index = (index + 1) % slides.length;
        showSlide(index);
    }, AUTO_SLIDE_DELAY);
}

function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}


// thumnail click
const slidesContainer = document.querySelector('.slides');
const dotsContainer = document.querySelector('.dots');
const thumbnails = document.querySelectorAll('.thumnail');

function updateSlider(images) {
    slidesContainer.innerHTML = '';
    dotsContainer.innerHTML = '';

    images.forEach((src, i) => {
        const img = document.createElement('img');
        img.src = src.trim();
        img.className = 'slide' + (i === 0 ? ' active' : '');
        slidesContainer.appendChild(img);

        const dot = document.createElement('span');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dotsContainer.appendChild(dot);
    });

    slides = document.querySelectorAll(".slide");
    dots = document.querySelectorAll(".dot");

    index = 0;
    attachDotEvents();
    startAutoSlide();
}


thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
        const images = thumb.dataset.images.split(',');
        updateSlider(images);

        thumbnails.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
    });
});

// animation 
document.addEventListener("DOMContentLoaded", function () {
   const elements = document.querySelectorAll(".animate, .animate-fast");
   const observer = new IntersectionObserver(
     (entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           entry.target.classList.add("is-visible");
           observer.unobserve(entry.target);
         }
       });
     },
     { threshold: 0.3 }
   );
   elements.forEach(el => observer.observe(el));
 });
