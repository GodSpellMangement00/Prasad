/* scroll reveal */

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show")

}

})

})

document.querySelectorAll(".hidden").forEach(el => observer.observe(el))


/* flame cursor */

document.addEventListener("mousemove", e => {

let flame = document.createElement("div")

flame.style.left = e.pageX + "px"
flame.style.top = e.pageY + "px"

flame.className = "flame"

document.body.appendChild(flame)

setTimeout(()=>{

flame.remove()

},600)

})
