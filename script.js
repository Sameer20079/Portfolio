// ==============================
// MOBILE MENU
// ==============================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// ==============================
// CHANGE NAVBAR ON SCROLL
// ==============================

const navbar = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "rgba(0,0,0,.92)";
        navbar.style.backdropFilter = "blur(20px)";
        navbar.style.transition = ".4s";

    }

    else{

        navbar.style.background = "rgba(5,5,5,.55)";
        navbar.style.backdropFilter = "blur(15px)";

    }

});

// ==============================
// HERO FADE-IN
// ==============================

window.addEventListener("load", () => {

    document.querySelector(".left").classList.add("show");
    document.querySelector(".right").classList.add("show");

});

// ==============================
// BUTTON HOVER EFFECT
// ==============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform = "translateY(-4px)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform = "translateY(0px)";

    });

});