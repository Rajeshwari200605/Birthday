/* ==========================================
   ELEMENTS
========================================== */

const passwordPage = document.getElementById("passwordPage");
const birthdayPage = document.getElementById("birthdayPage");
const letterPage = document.getElementById("letterPage");
const galleryPage = document.getElementById("galleryPage");
const questionPage = document.getElementById("questionPage");

const unlockBtn = document.getElementById("unlockBtn");
const birthdayNext = document.getElementById("birthdayNext");
const letterNext = document.getElementById("letterNext");
const galleryNext = document.getElementById("galleryNext");

const music = document.getElementById("music");

/* ==========================================
   PASSWORD
========================================== */

const PASSWORD = "110706";   // Change this to anything

unlockBtn.onclick = function(){

    const value = document
        .getElementById("password")
        .value;

    if(value === PASSWORD){

        passwordPage.classList.remove("active");

        birthdayPage.classList.add("active");

        startBirthdayAnimation();

        music.play();

    }

    else{

        const error = document.getElementById("error");

        error.innerHTML = "❌ Wrong Password";

        document
        .querySelector(".card")
        .classList.add("shake");

        setTimeout(()=>{

            document
            .querySelector(".card")
            .classList.remove("shake");

        },500);

    }

}

/* ==========================================
   NEXT BUTTONS
========================================== */

birthdayNext.onclick = ()=>{

    birthdayPage.classList.remove("active");

    letterPage.classList.add("active");

    startLetter();

}

letterNext.onclick = ()=>{

    letterPage.classList.remove("active");

    galleryPage.classList.add("active");

}

galleryNext.onclick = ()=>{

    galleryPage.classList.remove("active");

    questionPage.classList.add("active");

}

/* ==========================================
   STARS
========================================== */

const stars = document.getElementById("stars");

for(let i=0;i<180;i++){

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.width=Math.random()*3+"px";

    star.style.height=star.style.width;

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*100+"%";

    star.style.animationDuration=
    2+Math.random()*4+"s";

    stars.appendChild(star);

}

/* ==========================================
   FLOATING HEARTS
========================================== */

const hearts = document.getElementById("hearts");

function createHeart(){

    const heart=document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=
    15+Math.random()*25+"px";

    heart.style.animationDuration=
    5+Math.random()*5+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,400);

/* ==========================================
   HAPPY BIRTHDAY ANIMATION
========================================== */

const birthdayTitle =
document.getElementById("birthdayTitle");

const birthdayMessage =
"🎉 Happy Birthday My Baby ❤️";

function startBirthdayAnimation(){

    birthdayTitle.innerHTML="";

    let i=0;

    const typing=setInterval(()=>{

        birthdayTitle.innerHTML += birthdayMessage.charAt(i);

        i++;

        if(i>=birthdayMessage.length){

            clearInterval(typing);

        }

    },120);

}

/* ==========================================
   LOVE LETTER
========================================== */

const letterContent =
document.getElementById("letterContent");

const loveLetter =

`My Dearest Love ❤️,

Happy Birthday to the most beautiful soul in my life.

Every single day with you has become one of my favorite memories.

Your smile gives me peace.
Your laugh gives me happiness.
Your love gives me strength.

Thank you for coming into my life.

No matter where life takes us...

I promise...

I'll always stand beside you.

I'll support you.

I'll protect you.

I'll make you smile.

I Love You Forever ❤️

Happy Birthday My Baby ❤️`;

function startLetter(){

    letterContent.innerHTML="";

    let i=0;

    const type=setInterval(()=>{

        letterContent.innerHTML += loveLetter.charAt(i);

        i++;

        if(i>=loveLetter.length){

            clearInterval(type);

        }

    },35);

}

/* ==========================================
   YES BUTTON
========================================== */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");
const emoji = document.getElementById("emoji");

const closePopup = document.getElementById("closePopup");

/* ==============================
   YES BUTTON
============================== */

yesBtn.onclick = function(){

    popup.style.display="flex";

    emoji.innerHTML="🥰";
    
    popupTitle.innerHTML="Thank You ❤️";

    popupMessage.innerHTML=

    `Thank you Challo!! ❤️

I knew you would say YES.

Happy Birthday My Baby ❤️

I Love You Forever ❤️`;

    heartExplosion();

    startFireworks();

}

/* ==============================
   CLOSE POPUP
============================== */

closePopup.onclick=function(){

    popup.style.display="none";

}

/* ==============================
   NO BUTTON RUNS AWAY
============================== */

noBtn.addEventListener("mouseover",moveButton);

function moveButton(){

    const x=Math.random()*300-150;

    const y=Math.random()*200-100;

    noBtn.style.transform=
    `translate(${x}px,${y}px)`;

}

/* ==========================================
   HEART EXPLOSION
========================================== */

function heartExplosion(){

    for(let i=0;i<120;i++){

        let heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left="50%";

        heart.style.top="50%";

        heart.style.fontSize=
        (10+Math.random()*30)+"px";

        heart.style.pointerEvents="none";

        heart.style.zIndex="99999";

        document.body.appendChild(heart);

        const angle=Math.random()*Math.PI*2;

        const distance=150+Math.random()*300;

        const x=Math.cos(angle)*distance;

        const y=Math.sin(angle)*distance;

        heart.animate([

            {

                transform:"translate(0,0) scale(1)",

                opacity:1

            },

            {

                transform:
                `translate(${x}px,${y}px) scale(0)`,

                opacity:0

            }

        ],{

            duration:1800,

            easing:"ease-out"

        });

        setTimeout(()=>{

            heart.remove();

        },1800);

    }

}

/* ==========================================
   FIREWORKS
========================================== */

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

function random(min,max){

    return Math.random()*(max-min)+min;

}

function drawFirework(){

    let x=random(100,canvas.width-100);

    let y=random(100,canvas.height-200);

    for(let i=0;i<80;i++){

        const angle=Math.random()*Math.PI*2;

        const radius=random(20,180);

        ctx.beginPath();

        ctx.arc(

            x+Math.cos(angle)*radius,

            y+Math.sin(angle)*radius,

            3,

            0,

            Math.PI*2

        );

        ctx.fillStyle=

        `hsl(${Math.random()*360},100%,60%)`;

        ctx.fill();

    }

}

function startFireworks(){

    let count=0;

    const fire=setInterval(()=>{

        ctx.clearRect(0,0,canvas.width,canvas.height);

        drawFirework();

        count++;

        if(count>12){

            clearInterval(fire);

            ctx.clearRect(0,0,canvas.width,canvas.height);

        }

    },400);

}

/* ==========================================
   IMAGE POPUP
========================================== */

const images=document.querySelectorAll(".gallery img");

images.forEach(image=>{

    image.addEventListener("click",()=>{

        let overlay=document.createElement("div");

        overlay.style.position="fixed";

        overlay.style.left="0";

        overlay.style.top="0";

        overlay.style.width="100%";

        overlay.style.height="100%";

        overlay.style.background="rgba(0,0,0,.9)";

        overlay.style.display="flex";

        overlay.style.justifyContent="center";

        overlay.style.alignItems="center";

        overlay.style.cursor="pointer";

        overlay.style.zIndex="9999";

        let img=document.createElement("img");

        img.src=image.src;

        img.style.maxWidth="85%";

        img.style.maxHeight="85%";

        img.style.borderRadius="20px";

        img.style.border="5px solid white";

        img.style.boxShadow="0 0 40px white";

        overlay.appendChild(img);

        document.body.appendChild(overlay);

        overlay.onclick=function(){

        overlay.remove();

        }

    });

});

/* ==========================================
   WINDOW RESIZE
========================================== */

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

});