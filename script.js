const player = document.getElementById("player");
const star = document.getElementById("star");
const enemy = document.getElementById("enemy");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const timerText = document.getElementById("timer");

let started = false;

let x = 100;
let y = 350;

let score = 0;
let lives = 3;
let time = 60;

let enemyX = 1200;
let direction = -4;

function startGame(){
    document.getElementById("startScreen").style.display="none";
    started = true;
}

document.addEventListener("keydown",(e)=>{

    if(!started) return;

    if(e.key==="ArrowRight") x+=20;
    if(e.key==="ArrowLeft") x-=20;
    if(e.key==="ArrowUp") y-=20;
    if(e.key==="ArrowDown") y+=20;

    if(x<0) x=0;
    if(y<0) y=0;

    if(x>window.innerWidth-150)
        x=window.innerWidth-150;

    if(y>window.innerHeight-150)
        y=window.innerHeight-150;

    player.style.left=x+"px";
    player.style.top=y+"px";

    checkStar();
    checkEnemy();

});

function checkStar(){

    const p = player.getBoundingClientRect();
    const s = star.getBoundingClientRect();

    if(
        p.left < s.right &&
        p.right > s.left &&
        p.top < s.bottom &&
        p.bottom > s.top
    ){

        score++;

        scoreText.innerText="⭐ " + score;

        star.style.left =
        Math.random()*(window.innerWidth-100)+"px";

        star.style.top =
        Math.random()*(window.innerHeight-100)+"px";

        if(score>=15){

            alert("🏆 فوز! أنقذتِ المملكة السحرية!");
            location.reload();

        }

    }

}

function checkEnemy(){

    const p = player.getBoundingClientRect();
    const e = enemy.getBoundingClientRect();

    if(
        p.left < e.right &&
        p.right > e.left &&
        p.top < e.bottom &&
        p.bottom > e.top
    ){

        lives--;

        if(lives===2)
            livesText.innerText="❤️❤️";

        if(lives===1)
            livesText.innerText="❤️";

        if(lives===0){

            livesText.innerText="";

            alert("💀 خسرتِ اللعبة");

            location.reload();
        }

        x = 100;
        y = 350;

        player.style.left=x+"px";
        player.style.top=y+"px";
    }

}

setInterval(()=>{

    enemyX += direction;

    if(enemyX < 600)
        direction = 4;

    if(enemyX > 1200)
        direction = -4;

    enemy.style.left = enemyX + "px";

},20);

setInterval(()=>{

    if(!started) return;

    time--;

    timerText.innerText="⏱️ " + time;

    if(time<=0){

        alert("⏰ انتهى الوقت!");

        location.reload();

    }

},1000);