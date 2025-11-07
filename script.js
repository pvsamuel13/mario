// ======================= SUPER MARIO GAME EVOLUÍDO ==========================

const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const gameOver = document.querySelector('.game-over');
const score = document.querySelector('.score');
const highScore = document.querySelector('#high-score');

// Sons
const jumpSound = new Audio('sounds/jump.wav');
const dieSound = new Audio('sounds/mariodie.wav');
const powerUpSound = new Audio('sounds/powerup.wav');
const bgMusic = new Audio('sounds/game.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.4;

// Cookies simples
const setCookie = (name, value, days) => {
  const d = new Date();
  d.setTime(d.getTime() + (days*24*60*60*1000));
  document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
};
const getCookie = (name) => {
  const cname = name + "=";
  const ca = document.cookie.split(';');
  for(let c of ca){
    while(c.charAt(0)==' ') c = c.substring(1);
    if(c.indexOf(cname)==0) return c.substring(cname.length);
  }
  return "";
};

let scoreValue = 0;
let highScoreValue = parseInt(getCookie('high-score')) || 0;
highScore.textContent = highScoreValue;

let loop;
let obstacles = ['images/pipe.png', 'images/turtle.gif', 'images/bullet.png'];

const setMarioEvolution = () => {
  if(scoreValue <= 5) mario.src = 'images/mario-starter.gif';
  else if(scoreValue <= 10) mario.src = 'images/mario-beginner.gif';
  else mario.src = 'images/mario-pro.gif';
};

const jump = () => {
  if(mario.classList.contains('jump') || gameOver.style.display === 'block') return;
  mario.classList.add('jump');
  jumpSound.currentTime = 0;
  jumpSound.play();

  scoreValue++;
  score.textContent = scoreValue;

  if(scoreValue > highScoreValue){
    highScoreValue = scoreValue;
    setCookie('high-score', highScoreValue, 365);
    highScore.textContent = highScoreValue;
  }

  setMarioEvolution();

  if(scoreValue === 6 || scoreValue === 11) powerUpSound.play();

  if(scoreValue >= 11){
    mario.src = 'images/mario-flying.gif';
  }

  setTimeout(()=>{
    setMarioEvolution();
    mario.classList.remove('jump');
  },600);
};

const randomObstacle = () => {
  pipe.src = obstacles[Math.floor(Math.random()*obstacles.length)];
};

const waitingFailure = () => {
  const pipePosition = pipe.offsetLeft;
  const marioPosition = +window.getComputedStyle(mario).bottom.replace('px','');

  if(pipePosition <= 120 && pipePosition > 0 && marioPosition < 112){
    mario.style.animationPlayState = 'paused';
    mario.style.bottom = `${marioPosition}px`;
    pipe.style.animation = 'none';
    pipe.style.left = `${pipePosition}px`;

    mario.src = 'images/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '50px';

    dieSound.play();
    bgMusic.pause();
    gameOver.style.display = 'block';

    clearInterval(loop);
    document.removeEventListener('keydown', jump);
    document.removeEventListener('touchstart', jump);
  }
};

const restartGame = () => {
  gameOver.style.display = 'none';
  mario.style.animationPlayState = 'running';
  mario.style.width = '150px';
  mario.style.marginLeft = '0';
  mario.style.bottom = '0';
  mario.src = 'images/mario-starter.gif';

  scoreValue = 0;
  score.textContent = scoreValue;

  pipe.style.left = 'auto';
  pipe.style.animation = 'pipe-animation 1.5s infinite linear';
  randomObstacle();

  bgMusic.currentTime = 0;
  bgMusic.play();

  document.addEventListener('keydown', jump);
  document.addEventListener('touchstart', jump);

  loop = setInterval(waitingFailure, 10);
};

document.querySelector('.retry').addEventListener('click', restartGame);
document.addEventListener('keydown', jump);
document.addEventListener('touchstart', jump);

randomObstacle();
loop = setInterval(waitingFailure, 10);
