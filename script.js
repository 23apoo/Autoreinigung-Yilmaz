// ================================
// GSAP AVAILABILITY CHECK
// ================================
// GSAP is loaded from an external CDN. If it fails to load (blocked
// network, offline, ad-blocker), the rest of this file must still run
// so the menu, cookie banner, configurator and contact form keep working.

const hasGSAP = typeof gsap !== "undefined";

// ================================
// LOADER
// ================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (hasGSAP) {

        gsap.to(".loader-progress", {
            width: "100%",
            duration: 1.2,
            ease: "power2.out"
        });

        gsap.to("#loader", {
            opacity: 0,
            duration: 0.8,
            delay: 1.2,
            pointerEvents: "none",
            onComplete: () => {
                if (loader) loader.style.display = "none";
            }
        });

    } else if (loader) {

        loader.style.display = "none";

    }

});

// Failsafe: never let the loader block the page for more than 4 seconds,
// even if the load event or GSAP misbehaves.
setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
}, 4000);

// ================================
// HERO INTRO
// ================================

if (hasGSAP) {

    gsap.from(".hero-hotspots .hotspot",{
        opacity:0,
        scale:.5,
        stagger:.2,
        delay:2.2
    });

}

// ================================
// MOBILE NAV
// ================================

const navToggle=document.getElementById("navToggle");
const navMobile=document.getElementById("navMobile");

if(navToggle && navMobile){

navToggle.addEventListener("click",()=>{

const isOpen=navMobile.classList.toggle("open");

navToggle.classList.toggle("open");

navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");

});

navMobile.querySelectorAll("a").forEach(link=>{

link.addEventListener("click",()=>{

navMobile.classList.remove("open");

navToggle.classList.remove("open");

navToggle.setAttribute("aria-expanded","false");

});

});

}

// ================================
// HOTSPOTS
// ================================

document.querySelectorAll(".hotspot").forEach(hotspot=>{

hotspot.addEventListener("click",()=>{

const target=document.getElementById(hotspot.dataset.target);

if(!target) return;

target.scrollIntoView({

behavior:"smooth"

});

});

});

// ================================
// BACK TO TOP
// ================================

const back=document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>600){

back.style.opacity="1";
back.style.pointerEvents="auto";

}else{

back.style.opacity="0";
back.style.pointerEvents="none";

}

});

back.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

// ================================
// HOTSPOT GLOW
// ================================

if (hasGSAP) {

    document.querySelectorAll(".hotspot").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

    gsap.to(item,{
    scale:1.15,
    duration:.25
    });

    });

    item.addEventListener("mouseleave",()=>{

    gsap.to(item,{
    scale:1,
    duration:.25
    });

    });

    });

}
// ================================
// CONFIGURATOR
// ================================

const vehicles = document.querySelectorAll(".vehicle");
const packages = document.querySelectorAll(".package");
const extras = document.querySelectorAll(".extras-grid input");

const vehicleOutput = document.getElementById("vehicleOutput");
const packageOutput = document.getElementById("packageOutput");
const extrasOutput = document.getElementById("extrasOutput");
const priceOutput = document.getElementById("priceOutput");

let vehiclePrice = 0;
let packagePrice = 69;

function updatePrice() {

let extrasPrice = 0;
let extrasText = [];

extras.forEach(extra => {

if(extra.checked){

extrasPrice += Number(extra.value);

extrasText.push(
extra.parentElement.textContent.trim()
);

}

});

if(extrasText.length===0){

extrasOutput.textContent="Keine";

}else{

extrasOutput.textContent=extrasText.join(", ");

}

const total =
vehiclePrice+
packagePrice+
extrasPrice;

priceOutput.textContent=total+" €";

}

vehicles.forEach(vehicle=>{

vehicle.addEventListener("click",()=>{

vehicles.forEach(v=>v.classList.remove("active"));

vehicle.classList.add("active");

vehiclePrice=Number(vehicle.dataset.price);

vehicleOutput.textContent=vehicle.dataset.label || vehicle.textContent.trim();

updatePrice();

});

});

packages.forEach(pack=>{

pack.addEventListener("click",()=>{

packages.forEach(p=>p.classList.remove("active"));

pack.classList.add("active");

packagePrice=Number(pack.dataset.price);

packageOutput.textContent=pack.textContent.trim();

updatePrice();

});

});

extras.forEach(extra=>{

extra.addEventListener("change",updatePrice);

});

updatePrice();

// ================================
// SMOOTH SCROLL TO CONTACT
// ================================

document.querySelectorAll('a[href="#kontakt"]').forEach(button=>{

button.addEventListener("click",(e)=>{

const target = document.getElementById("kontakt");

if (!target) return;

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

});

});

// ================================
// CONTACT FORM
// Die Anfrage wird als fertige Nachricht in WhatsApp oder
// im E-Mail-Programm geöffnet. Es werden keine Daten über
// einen Drittanbieter oder Server dieser Website übertragen.
// ================================

const contactForm=document.getElementById("contactForm");
const formStatus=document.getElementById("formStatus");
const WA_NUMBER="4915908445660";
const MAIL_TO="autoreinigung.yilmaz@gmx.de";

function showFormStatus(type, text){
    if(!formStatus) return;
    formStatus.className = "form-status " + type;
    formStatus.textContent = text;
}

if(contactForm){

let sendVia="whatsapp";

contactForm.querySelectorAll("[data-send]").forEach(btn=>{
    btn.addEventListener("click",()=>{ sendVia=btn.dataset.send; });
});

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

const name = contactForm.name.value.trim();
const phone = contactForm.telefon.value.trim();
const email = contactForm.email.value.trim();
const car = contactForm.fahrzeug.value.trim();
const msg = contactForm.nachricht.value.trim();

if(!name){
    showFormStatus("error","Bitte gib deinen Namen an.");
    contactForm.name.focus();
    return;
}

if(!phone && !email){
    showFormStatus("error","Bitte gib eine Telefonnummer oder E-Mail-Adresse an, damit wir dich erreichen können.");
    contactForm.telefon.focus();
    return;
}

const lines = [
    "Hallo, ich möchte eine Fahrzeugaufbereitung anfragen.",
    "",
    "Name: " + name,
    phone ? "Telefon: " + phone : null,
    email ? "E-Mail: " + email : null,
    car ? "Fahrzeug: " + car : null,
    "",
    "Konfigurator:",
    "Fahrzeugklasse: " + (vehicleOutput ? vehicleOutput.textContent.trim() : "-"),
    "Paket: " + (packageOutput ? packageOutput.textContent.trim() : "-"),
    "Extras: " + (extrasOutput ? extrasOutput.textContent.trim() : "-"),
    "Richtpreis: ab " + (priceOutput ? priceOutput.textContent.trim() : "-"),
    msg ? "" : null,
    msg ? "Nachricht: " + msg : null
].filter(l => l !== null).join("\n");

if(sendVia==="email"){
    const subject = "Anfrage Fahrzeugaufbereitung – " + name;
    window.location.href = "mailto:" + MAIL_TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines);
    showFormStatus("success","Dein E-Mail-Programm wurde mit deiner Anfrage geöffnet. Bitte dort noch auf „Senden“ tippen. Falls sich nichts geöffnet hat, schreib uns an " + MAIL_TO + ".");
}else{
    window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines), "_blank", "noopener");
    showFormStatus("success","WhatsApp wurde mit deiner Anfrage geöffnet. Bitte dort noch auf „Senden“ tippen.");
}

});

}

// ================================
// SCROLL ANIMATIONS
// ================================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

if (hasGSAP) {

gsap.fromTo(

entry.target,

{
opacity:0,
y:80
},

{
opacity:1,
y:0,
duration:1,
ease:"power3.out"
}

);

}

observer.unobserve(entry.target);

}

});

},{
threshold:.15
});

document.querySelectorAll(

".experience-card,.price-card,.review-card,.stat,.summary-card,.contact-card"

).forEach(item=>{

observer.observe(item);

});

// ================================
// PARALLAX HERO
// ================================

const heroVideo=document.getElementById("heroVideo");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if(heroVideo && !reduceMotion && window.innerWidth>768){

window.addEventListener("scroll",()=>{

const y=window.scrollY;

if(y<window.innerHeight){
heroVideo.style.transform=`scale(1.08) translateY(${y*0.18}px)`;
}

},{passive:true});

}

// ================================
// NAVBAR BACKGROUND
// ================================

window.addEventListener("scroll",()=>{

const nav=document.querySelector("nav");

if(window.scrollY>80){

nav.style.background="rgba(5,5,5,.82)";
nav.style.backdropFilter="blur(18px)";

}else{

nav.style.background="rgba(8,8,8,.6)";
nav.style.backdropFilter="blur(20px)";

}

});

// ================================
// END
// ================================


if (hasGSAP) {

const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

heroTl
.from(".hero-top", {
    y: 40,
    opacity: 0,
    duration: .8
}, .3)
.from(".hero-content h1 .word", {
    y: 90,
    opacity: 0,
    rotate: 4,
    duration: 1,
    stagger: .12
}, .5)
.from(".hero-text", {
    y: 40,
    opacity: 0,
    duration: .8
}, "-=.4")
.from(".hero-buttons", {
    y: 40,
    opacity: 0,
    duration: .8
}, "-=.5")
.from(".hero-badge", {
    y: 20,
    opacity: 0,
    duration: .7
}, "-=.4")
.from(".scroll-indicator", {
    opacity: 0,
    duration: 1
}, "-=.3")
.from(".hero-marquee", {
    y: 30,
    opacity: 0,
    duration: 1
}, "-=.8");

}

// ================================
// HERO MOUSE PARALLAX
// ================================

const heroSection = document.querySelector(".hero");
const glowLeft = document.querySelector(".hero-glow-left");
const glowRight = document.querySelector(".hero-glow-right");

if (heroSection && glowLeft && glowRight) {

    heroSection.addEventListener("mousemove", (e) => {

        const { innerWidth, innerHeight } = window;

        const relX = (e.clientX / innerWidth - 0.5) * 2;
        const relY = (e.clientY / innerHeight - 0.5) * 2;

        glowLeft.style.transform = `translate(${relX * -30}px, ${relY * -30}px)`;
        glowRight.style.transform = `translate(${relX * 30}px, ${relY * 30}px)`;

    });

    heroSection.addEventListener("mouseleave", () => {

        glowLeft.style.transform = "translate(0,0)";
        glowRight.style.transform = "translate(0,0)";

    });

}