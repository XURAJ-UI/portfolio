

const cards = document.querySelectorAll(".skill-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x = e.offsetX;
const y = e.offsetY;

card.style.background =
`radial-gradient(circle at ${x}px ${y}px,
rgba(0,255,255,.15),
rgba(255,255,255,.05))`;

});

card.addEventListener("mouseleave",()=>{

card.style.background =
"rgba(255,255,255,0.05)";

});

});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", ()=>{

reveals.forEach((item)=>{

const top = item.getBoundingClientRect().top;

const height = window.innerHeight;

if(top < height - 100){

item.classList.add("active");

}

});

});

/* LOADER */

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},1500);

});


/* TYPEWRITER */

const typingText =
document.querySelector(".typing-text");

const words = [

"Student Developer",

"Frontend Designer",

"Future Software Engineer",

"Creative Coder"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

let current = words[wordIndex];

if(!deleting){

typingText.textContent =
current.substring(0,charIndex++);

if(charIndex > current.length){

deleting = true;

setTimeout(typeEffect,1200);

return;
}

}else{

typingText.textContent =
current.substring(0,charIndex--);

if(charIndex < 0){

deleting = false;

wordIndex++;

if(wordIndex >= words.length){

wordIndex = 0;
}
}

}

setTimeout(typeEffect,
deleting ? 60 : 120);

}

typeEffect();


/* COUNTER */

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update = ()=>{

const target =
+counter.getAttribute("data-target");

const current =
+counter.innerText;

const increment =
target / 60;

if(current < target){

counter.innerText =
Math.ceil(current + increment);

setTimeout(update,25);

}else{

counter.innerText = target;
}

};

update();

});

/* BACK TO TOP */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/* ACTIVE NAVBAR */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop =
section.offsetTop - 200;

if(pageYOffset >= sectionTop){

current = section.getAttribute("id");
}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")
=== "#" + current){

link.classList.add("active");
}

});

});

const modal =
document.getElementById("projectModal");

const openBtns =
document.querySelectorAll(".open-modal");

const closeBtn =
document.querySelector(".close-modal");

const title =
document.getElementById("modalTitle");

const desc =
document.getElementById("modalDescription");


openBtns.forEach((btn,index)=>{

btn.addEventListener("click",()=>{

modal.style.display="flex";

if(index===0){

title.innerText="Troll Website";

desc.innerText=
"Fun interactive website with animations and effects.";

}

if(index===1){

title.innerText="Portfolio Website";

desc.innerText=
"Professional portfolio hosted using GitHub Pages.";

}

if(index===2){

title.innerText="Future Project";

desc.innerText=
"Coming soon.";

}

});

});


closeBtn.addEventListener("click",()=>{

modal.style.display="none";

});


window.addEventListener("click",(e)=>{

if(e.target===modal){

modal.style.display="none";

}

});



console.log(
"%cWelcome To Suraj Portfolio",
"color:cyan;font-size:25px;font-weight:bold"
);

console.log(
"%cFuture Software Engineer",
"color:white;font-size:15px"
);

document.addEventListener(
"keydown",
(e)=>{

if(e.key==="s"){

alert(
"🚀 Welcome Developer!"
);

}

});

window.addEventListener("load",()=>{

document.querySelector(".html").style.width="95%";

document.querySelector(".css").style.width="90%";

document.querySelector(".js").style.width="75%";

document.querySelector(".python").style.width="70%";

});

const menuToggle =
document.querySelector(".menu-toggle");

const navMenu =
document.querySelector("nav ul");

menuToggle.addEventListener("click",()=>{

navMenu.classList.toggle("active");

});

document.querySelectorAll("nav ul a")
.forEach(link=>{

link.addEventListener("click",()=>{

navMenu.classList.remove("active");

});

});

menuToggle.addEventListener("click",()=>{

navMenu.classList.toggle("active");

menuToggle.classList.toggle("active");

});


menuToggle.addEventListener("click",()=>{

console.log("CLICKED");

navMenu.classList.toggle("active");

menuToggle.classList.toggle("active");

});
document.querySelectorAll(".project-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const rotateY = (x / rect.width - 0.5) * 10;
const rotateX = (y / rect.height - 0.5) * -10;

card.style.transform =
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"perspective(1000px) rotateX(0) rotateY(0)";

});

});