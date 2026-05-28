/*STARFIELD */

const starCanvas =
document.getElementById("starfield");

const starCtx =
starCanvas.getContext("2d");

let stars = [];

function resizeCanvas(){

  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener(
  "resize",
  resizeCanvas
);

for(let i = 0; i < 250; i++){

  stars.push({

    x:Math.random() * starCanvas.width,

    y:Math.random() * starCanvas.height,

    radius:Math.random() * 2,

    opacity:Math.random(),

    speed:Math.random() * .5

  });

}

function animateStars(){

  starCtx.clearRect(
    0,
    0,
    starCanvas.width,
    starCanvas.height
  );

  stars.forEach(star => {

    star.y += star.speed;

    if(star.y > starCanvas.height){

      star.y = 0;

    }

    starCtx.beginPath();

    starCtx.arc(
      star.x,
      star.y,
      star.radius,
      0,
      Math.PI * 2
    );

    starCtx.fillStyle =
    `rgba(255,255,255,${star.opacity})`;

    starCtx.fill();

  });

  requestAnimationFrame(animateStars);

}

animateStars();

/* =========================
   FIREWORKS
========================= */

const fireCanvas =
document.getElementById("fireworks");

const fireCtx =
fireCanvas.getContext("2d");

fireCanvas.width = window.innerWidth;
fireCanvas.height = window.innerHeight;

let particles = [];

class Particle{

  constructor(x,y,color){

    this.x = x;
    this.y = y;
    this.color = color;

    this.velocity = {

      x:(Math.random() - .5) * 8,

      y:(Math.random() - .5) * 8

    };

    this.alpha = 1;
  }

  draw(){

    fireCtx.save();

    fireCtx.globalAlpha = this.alpha;

    fireCtx.beginPath();

    fireCtx.arc(
      this.x,
      this.y,
      3,
      0,
      Math.PI * 2
    );

    fireCtx.fillStyle = this.color;

    fireCtx.fill();

    fireCtx.restore();

  }

  update(){

    this.draw();

    this.x += this.velocity.x;
    this.y += this.velocity.y;

    this.alpha -= .01;

  }

}

function createFirework(x,y){

  const colors = [
    "#f0c96a",
    "#2e8b5c",
    "#ffffff",
    "#d4a843"
  ];

  for(let i = 0; i < 80; i++){

    particles.push(

      new Particle(

        x,
        y,

        colors[
          Math.floor(
            Math.random() * colors.length
          )
        ]

      )

    );

  }

}

function animateFireworks(){

  requestAnimationFrame(
    animateFireworks
  );

  fireCtx.clearRect(
    0,
    0,
    fireCanvas.width,
    fireCanvas.height
  );

  particles.forEach((particle,index)=>{

    if(particle.alpha <= 0){

      particles.splice(index,1);

    }else{

      particle.update();

    }

  });

}

animateFireworks();

/* BUTTON */

document
.getElementById("celebrateBtn")
.addEventListener("click",()=>{

  for(let i = 0; i < 10; i++){

    setTimeout(()=>{

      createFirework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight / 2
      );

    }, i * 250);

  }

});

/* SCROLL REVEAL */

const reveals =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(entries=>{

  entries.forEach(entry=>{

    if(entry.isIntersecting){

      entry.target.classList.add("active");

    }

  });

},{
  threshold:.2
});

reveals.forEach(reveal=>{

  observer.observe(reveal);

});

/* One MINUTE COUNTDOWN*/

let totalSeconds = 60;

const minutesEl =
document.getElementById("minutes");

const secondsEl =
document.getElementById("seconds");

function updateCountdown(){

  const minutes =
  Math.floor(totalSeconds / 60);

  const seconds =
  totalSeconds % 60;

  minutesEl.innerText =
  String(minutes).padStart(2,"0");

  secondsEl.innerText =
  String(seconds).padStart(2,"0");

  if(totalSeconds > 0){

    totalSeconds--;

  }

}

setInterval(updateCountdown,1000);

updateCountdown();