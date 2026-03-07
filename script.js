/* ================= INTRO SCREEN ================= */

window.addEventListener("load", () => {

const intro = document.getElementById("intro")

if(intro){

setTimeout(()=>{

intro.style.opacity="0"

setTimeout(()=>{
intro.style.display="none"
},1000)

},2500)

}

})



/* ================= SCROLL REVEAL (FIXED) ================= */

const hiddenElements = document.querySelectorAll(".hidden")

const revealObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show")

}

})

},{ threshold:0.2 })

hiddenElements.forEach(el => revealObserver.observe(el))



/* ================= CUSTOM CURSOR ================= */

const cursor = document.querySelector(".custom-cursor")

document.addEventListener("mousemove",(e)=>{

if(cursor){

cursor.style.left=e.clientX+"px"
cursor.style.top=e.clientY+"px"

}

})



/* ================= FLAME CURSOR TRAIL ================= */

document.addEventListener("mousemove",(e)=>{

const flame=document.createElement("div")

flame.className="flame"

flame.style.left=e.pageX+"px"
flame.style.top=e.pageY+"px"

document.body.appendChild(flame)

setTimeout(()=>{

flame.remove()

},700)

})



/* ================= MUSIC TOGGLE ================= */

const music=document.getElementById("bgMusic")
const toggle=document.getElementById("musicToggle")

if(toggle && music){

toggle.addEventListener("click",()=>{

if(music.paused){

music.play()

}else{

music.pause()

}

})

}



/* ================= PARALLAX BANNER ================= */

const banner=document.querySelector(".banner-section")

window.addEventListener("scroll",()=>{

if(banner){

const scroll=window.scrollY

banner.style.transform=`translateY(${scroll * -0.05}px)`

}

})



/* ================= SWORD SLASH CLICK EFFECT ================= */

document.addEventListener("click",(e)=>{

const slash=document.createElement("div")

slash.style.position="fixed"
slash.style.left=e.clientX+"px"
slash.style.top=e.clientY+"px"

slash.style.width="120px"
slash.style.height="4px"

slash.style.background="linear-gradient(90deg, transparent, #ff4b4b, transparent)"

slash.style.transform="rotate(45deg)"

slash.style.boxShadow="0 0 15px #ff4b4b"

slash.style.pointerEvents="none"

slash.style.animation="slashAnim 0.6s ease forwards"

document.body.appendChild(slash)

setTimeout(()=>{

slash.remove()

},600)

})



/* ================= FLOATING EMBERS ================= */

setInterval(()=>{

const ember=document.createElement("div")

ember.style.position="fixed"

ember.style.left=Math.random()*100+"vw"
ember.style.bottom="-10px"

ember.style.width="3px"
ember.style.height="3px"

ember.style.background="#ff4b4b"

ember.style.borderRadius="50%"

ember.style.boxShadow="0 0 10px #ff4b4b"

ember.style.pointerEvents="none"

ember.style.animation="emberRise 6s linear"

document.body.appendChild(ember)

setTimeout(()=>{

ember.remove()

},6000)

},500)
