const Team = [
    {
        id: 1,
        name: "Chaparapu Ashok reddy",
        img: "ashok.jpeg",
        position: "Frontend Developer",
        about: "Innovative MERN Stack Developer skilled in building scalable, user-friendly web apps. Proficient in responsive design, modern UI/UX, problem-solving, and collaboration, with a passion for continuous learning and emerging technologies..",
    },
    {
        id: 2,
        name: "Pyla Revanth",
        img: "rev.png",
        position: "MERN stack Developer",
        about: "Passionate MERN Stack Developer skilled in building responsive, scalable, and user-friendly web apps. Proficient in MongoDB, Express.js, React, and Node.js, with a focus on clean code, modern UI/UX, problem-solving, and continuous learning.",
    },
    {
        id: 3,
        name: "Medida Gowtham",
        img: "go.png",
        position: "Full Stack Developer",
        about: "Passionate Full Stack Developer skilled in building responsive, scalable web applications. Experienced with front-end and back-end technologies, focusing on clean code, modern UI/UX, problem-solving, and continuous learning.",
    },
];


const img = document.querySelector("#person img"); 
const namee = document.getElementById("namee");     
const position = document.getElementById("position");
const info  = document.getElementById("info");

const nxtbtn = document.querySelector(".nxtbtn");
const prevbtn = document.querySelector(".prevbtn");

let currentItem = 0;
let autoSlide; 


window.addEventListener("DOMContentLoaded", function () {
    showperson();
    startAutoSlide();
});


function showperson() {
    const item = Team[currentItem];
    img.src = item.img;
    namee.textContent = item.name;
    position.textContent = item.position;
    info.textContent = item.about;
}


nxtbtn.addEventListener("click", function () {
    nextPerson();
    resetAutoSlide();
});
nxtbtn.addEventListener("dblclick", function () {
   
    if (currentItem === Team.length-1) {
        window.location.href = "password.html";
    }
});


prevbtn.addEventListener("click", function () {
    prevPerson();
    resetAutoSlide();
});

function nextPerson() {
    currentItem++;
    if (currentItem >= Team.length) {
        currentItem = 0; 
    }
    showperson();
}


function prevPerson() {
    currentItem--;
    if (currentItem < 0) {
        currentItem = Team.length - 1;
    }
    showperson();
}

// Auto-slide 
function startAutoSlide() {
    autoSlide = setInterval(nextPerson, 5000); 
}


function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
}


