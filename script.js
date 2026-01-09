let slides = document.querySelectorAll(".slide");
let current = 0;

function nextSlide() {
  slides[current].classList.remove("active");
  current++;
  slides[current].classList.add("active");
}

function startMusic() {
  const music = document.getElementById("bgMusic");
  music.volume = 0.35;
  music.play();
}

function tapEffect(el) {
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
}

function photoBlast() {
  for (let i = 0; i < 10; i++) createBalloon();
  firework(25);
}

/* BALLOONS */
const balloonBox = document.getElementById("balloons");
const colors = ["#ff6f91","#ff9671","#ffc75f","#d65db1"];

function createBalloon() {
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.color = colors[Math.floor(Math.random()*colors.length)];
  b.style.left = Math.random()*100 + "vw";
  b.style.top = window.innerHeight + "px";
  b.style.animationDuration = (8+Math.random()*5)+"s";
  balloonBox.appendChild(b);
  setTimeout(()=>b.remove(),14000);
}
setInterval(createBalloon,2000);

/* CONFETTI */
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");
confettiCanvas.width = innerWidth;
confettiCanvas.height = innerHeight;

let confetti = Array.from({length:200},()=>({
  x:Math.random()*innerWidth,
  y:Math.random()*innerHeight,
  r:Math.random()*4+2,
  d:Math.random()*3+2
}));

setInterval(()=>{
  ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  ctx.fillStyle="#ffb3c6";
  confetti.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.y+=p.d;
    if(p.y>confettiCanvas.height)p.y=0;
  });
},30);

/* FIREWORKS */
const fireCanvas = document.getElementById("fireworks");
const fx = fireCanvas.getContext("2d");
fireCanvas.width = innerWidth;
fireCanvas.height = innerHeight;

function firework(power){
  const x=Math.random()*fireCanvas.width;
  const y=Math.random()*fireCanvas.height/2;
  let parts=[];
  for(let i=0;i<power;i++){
    parts.push({
      x,y,
      vx:Math.random()*5-2.5,
      vy:Math.random()*5-2.5,
      life:50,
      color:`hsl(${Math.random()*360},100%,70%)`
    });
  }
  function animate(){
    fx.clearRect(0,0,fireCanvas.width,fireCanvas.height);
    parts.forEach((p,i)=>{
      fx.fillStyle=p.color;
      fx.beginPath();
      fx.arc(p.x,p.y,3,0,Math.PI*2);
      fx.fill();
      p.x+=p.vx;
      p.y+=p.vy;
      p.life--;
      if(p.life<=0) parts.splice(i,1);
    });
    if(parts.length) requestAnimationFrame(animate);
  }
  animate();
}