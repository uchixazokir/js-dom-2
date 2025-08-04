let body = document.querySelector(`body`)

let h1 = document.createElement(`h1`)

body.appendChild(h1)

let a = prompt(`write your name`)
let b = prompt(`write color`)
let c = prompt(`bg color`)

h1.style.color = b

body.style.backgroundColor = c

h1.textContent = a,b,c

