let slides;
let current = 0;

window.onload = () => {

    // get all slides after DOM loads
    slides = document.querySelectorAll(".slide");

    // NO button logic
    let noBtn = document.getElementById("noBtn");

    if (noBtn) {

        // run-away effect
        noBtn.addEventListener("mouseover", () => {
            let x = Math.random() * (window.innerWidth - 100);
            let y = Math.random() * (window.innerHeight - 50);

            noBtn.style.position = "absolute";
            noBtn.style.left = x + "px";
            noBtn.style.top = y + "px";
        });

        // if she actually clicks NO
        noBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            goToTeacherSlide();
        });
    }
};


// YES button action
function showYes() {
    let msg=document.getElementById("yesMessage"); if(msg) msg.style.display = "block";
}

// slide navigation
function nextSlide() {
    if (current < slides.length - 1) {

        slides[current].classList.remove("active");
        current++;
        slides[current].classList.add("active");

        window.scrollTo(0, 0);

        // when slide 3 opens
        if (current === 2) {
            showChemistryLine();
        }
    }
}

// heart click → go slide2
function showLove() {
    nextSlide();
}

// chemistry reveal animation
function showChemistryLine() {

    setTimeout(() => {

        document.getElementById("chemA").style.display = "block";
        document.getElementById("gif3").style.display = "block";
        document.getElementById("songText").style.display = "block";
        document.getElementById("qr3").style.display = "block";

        // show final love text after delay
        setTimeout(() => {

            let love = document.getElementById("finalLove");

            if (love) {
                love.style.display = "block";

                setTimeout(() => {
                    love.classList.add("show");
                    createHearts();
                }, 50);
            }

        }, 2000);

    }, 5000);
}

// floating hearts effect
function createHearts() {

    for (let i = 0; i < 15; i++) {

        let heart = document.createElement("div");
        heart.className = "heart-float";
        heart.innerHTML = "💖";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 2) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}

// NO click → teacher slide
function goToTeacherSlide() {

    slides[current].classList.remove("active");

    current = 3;
    slides[current].classList.add("active");

    // chalk typing animation trigger
    setTimeout(() => {
        typeChalkText();
    }, 300);
}

// teacher slide → back to slide2
function goBack() {

    slides[current].classList.remove("active");

    current = 1;
    slides[current].classList.add("active");
}

function typeChalkText(){

    let chalk = document.querySelector(".chalk-text");
    let text = "But teacher knows correct answer is YES 😉";
    let index = 0;

    chalk.innerHTML = "";

    let typing = setInterval(() => {

        if(index < text.length){

            chalk.innerHTML += text[index];

            createDustFromText(chalk);

            index++;

        } else {
            clearInterval(typing);
        }

    }, 60);
}

function createDustFromText(element){

    let rect = element.getBoundingClientRect();

    let dust = document.createElement("div");
    dust.className = "chalk-dust";

    dust.style.left = (rect.left + rect.width - 5) + "px";
    dust.style.top = (rect.top + 10) + "px";

    dust.style.animationDuration = (1 + Math.random()) + "s";

    document.body.appendChild(dust);

    setTimeout(() => {
        dust.remove();
    }, 1500);
}