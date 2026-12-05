
function checkPin() {
    let pin = document.getElementById("pin").value;
    let message = document.getElementById("message");
    if (pin === "1234") {
        sessionStorage.setItem("birthdayUnlocked", "yes");
        document.getElementById("pinCard").style.display = "none";
        document.getElementById("birthdayPage").classList.add("show");
    } else {
        message.innerHTML = "Wrong PIN! Please try again. ❌";
    }
}
document.addEventListener("DOMContentLoaded", function () {
    let pinCard = document.getElementById("pinCard");
    let birthdayPage = document.getElementById("birthdayPage");

    if (pinCard && birthdayPage) {
        if (sessionStorage.getItem("birthdayUnlocked") === "yes") {
            pinCard.style.display = "none";
            birthdayPage.classList.add("show");
        }
    }
});
function showSurprise() {
    alert("Surprise! 🎉 Happy Birthday Slwa Rzan! ❤️");
}
 function cutCake() {
    let cakeMessage = document.getElementById("cakeMessage");
    let cake = document.getElementById("cake");
    if (cake.classList.contains("cut")) {
        return;
    }
    cake.classList.add("cut");
    cakeMessage.innerHTML =
        "Yay! Cake has been cut! 🎂❤️";
    createConfetti();
}
function createConfetti() {
    let colors = ["#ff69b4", "#b47bea", "#76c7ed", "#ffd65a", "#ffffff"];
    for (let i = 0; i < 40; i++) {
        let confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-15px";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = "50%";
        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";
        document.body.appendChild(confetti);
        let distance = 500 + Math.random() * 300;
        let duration = 1500 + Math.random() * 1500;
        confetti.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                {
                    transform: "translateY(" + distance + "px) rotate(720deg)",
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-out"
            }
        );
        setTimeout(function () {
            confetti.remove();
        }, duration);
    }
}
function popBalloon(balloon, wishId) {
    if (balloon.dataset.popped === "yes") {
        return;
    }
    balloon.dataset.popped = "yes";
    balloon.classList.add("popped");
    let wish = document.getElementById(wishId);
    if (wish) {
        wish.classList.add("show");
    }
    let poppedBalloons =
        document.querySelectorAll(".balloon[data-popped='yes']").length;
    if (poppedBalloons === 4) {
        let finalWish = document.getElementById("finalWish");
        if (finalWish) {
            finalWish.classList.add("show");
        }
    }
}
function revealSurprise() {
    let surpriseMessage = document.getElementById("surpriseMessage");
    if (surpriseMessage) {
        surpriseMessage.innerHTML =
            "🎉 Happy Birthday Slwa Rzan! 🎉<br><br>" +
            "You are special and deserve all the happiness in the world. " +
            "May your life always shine with love, joy and success. " +
            "Keep smiling forever! ❤️💕";
        surpriseMessage.classList.add("show");
        createConfetti();
    }
}
document.addEventListener("DOMContentLoaded", function () {
    let gallery = document.getElementById("swipeGallery");
    if (!gallery) return;
    let pictures = gallery.querySelectorAll("img");
    let imageNumber = document.getElementById("imageNumber");
    let currentImage = 0;
    let startX = 0;
    pictures[currentImage].classList.add("active");
    function showImage() {
        pictures.forEach(function (pic) {
            pic.classList.remove("active");
        });
        pictures[currentImage].classList.add("active");
        imageNumber.innerHTML =
            (currentImage + 1) + " / " + pictures.length;
    }
    function changeImage(difference) {
        if (Math.abs(difference) < 50) return;
        if (difference < 0) {
            currentImage++;
            if (currentImage >= pictures.length) {
                currentImage = 0;
            }
        } else {
            currentImage--;
            if (currentImage < 0) {
                currentImage = pictures.length - 1;
            }
        }
        showImage();
    }
    gallery.addEventListener("touchstart", function (event) {
        startX = event.touches[0].clientX;
    });

    gallery.addEventListener("touchend", function (event) {
        let endX = event.changedTouches[0].clientX;
        changeImage(endX - startX);
    });
    gallery.addEventListener("mousedown", function (event) {
        startX = event.clientX;
    });

    gallery.addEventListener("mouseup", function (event) {
        let endX = event.clientX;
        changeImage(endX - startX);
    });

});
