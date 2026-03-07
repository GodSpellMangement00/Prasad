/* ================= INTRO SCREEN ================= */

window.addEventListener("load", () => {

const intro = document.getElementById("intro")

setTimeout(() => {

if(intro){

intro.style.opacity = "0"

setTimeout(()=>{

intro.style.display = "none"

},1000)

}

},3000)

})



/* ================= SCROLL REVEAL ================= */

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show")

}

})

})

document.querySelectorAll(".hidden").forEach(el => observer.observe(el))



/* ================= FLAME CURSOR PARTICLES ================= */

document.addEventListener("mousemove", e => {

const flame = document.createElement("div")

flame.className = "flame"

flame.style.left = e.pageX + "px"
flame.style.top = e.pageY + "px"

document.body.appendChild(flame)

setTimeout(() => {

flame.remove()

}, 800)

})



/* ================= CUSTOM CURSOR ================= */

const cursor = document.querySelector(".custom-cursor")

document.addEventListener("mousemove", e => {

if(cursor){

cursor.style.left = e.clientX + "px"
cursor.style.top = e.clientY + "px"

}

})



/* ================= MUSIC TOGGLE ================= */

const music = document.getElementById("bgMusic")
const toggle = document.getElementById("musicToggle")

if(toggle && music){

toggle.onclick = () => {

if(music.paused){

music.play()

}else{

music.pause()

}

}

}



/* ================= PARALLAX BANNER ================= */

const banner = document.querySelector(".banner-section")

window.addEventListener("scroll", () => {

let scroll = window.scrollY

if(banner){

banner.style.transform = "translateY(" + scroll * -0.05 + "px)"

}

})
