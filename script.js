/* ================= SCROLL REVEAL ================= */

const hiddenElements = document.querySelectorAll(".hidden");

const revealObserver = new IntersectionObserver((entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

}, { threshold:0.2 });

hiddenElements.forEach(el => revealObserver.observe(el));



/* ================= CUSTOM CURSOR ================= */

const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {

if(cursor){

cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";

}

});



/* ================= FLAME CURSOR TRAIL ================= */

document.addEventListener("mousemove", (e) => {

const flame = document.createElement("div");

flame.className = "flame";

flame.style.left = e.pageX + "px";
flame.style.top = e.pageY + "px";

document.body.appendChild(flame);

setTimeout(() => {

flame.remove();

}, 800);

});



/* ================= MUSIC TOGGLE ================= */

const music = document.getElementById("bgMusic");
const toggle = document.getElementById("musicToggle");

if(toggle && music){

toggle.addEventListener("click", () => {

if(music.paused){

music.play();

}else{

music.pause();

}

});

}



/* ================= SCREEN SWORD SLASH ================= */

document.addEventListener("click", (e) => {

const slash = document.createElement("div");

slash.className = "slash-effect";

slash.style.left = e.clientX + "px";
slash.style.top = e.clientY + "px";

document.body.appendChild(slash);

setTimeout(() => {

slash.remove();

}, 600);

});



/* ================= CINEMATIC CAMERA MOVEMENT ================= */

const video = document.getElementById("fightVideo");

document.addEventListener("mousemove", (e) => {

if(video){

const x = (e.clientX / window.innerWidth - 0.5) * 20;
const y = (e.clientY / window.innerHeight - 0.5) * 20;

video.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;

}

});
