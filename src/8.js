const basket = document.querySelector('#basket');
const apple = document.querySelector('#apple');
const girlfriend = document.querySelector('#girlfriend');

let isTouching = false;


basket.ontouchstart = () => {


    console.log("사과할마음!");
    apple.style.display = "block";
    apple.style.opacity = "0";
    apple.style.transform = "translate(-50%, 0)";


    setTimeout(() => {
        apple.style.transition = "transform 1s ease, opacity 1s ease";
        apple.style.transform = "translate(-50%, -100px)";
        apple.style.opacity = "1";
    }, 300);
};

apple.ontouchstart = () => {
    isTouching = true;
    console.log("사과 터치 시작!");
};


apple.ontouchmove = (e) => {
    if (!isTouching) return;
    const touch = e.touches[0];


    apple.style.left = touch.clientX + "px";
    apple.style.top = touch.clientY + 50 + "px";

    const appleRect = apple.getBoundingClientRect();
    const girlfriendRect = girlfriend.getBoundingClientRect();

    const overlap = !(
        appleRect.right < girlfriendRect.left ||
        appleRect.left > girlfriendRect.right ||
        appleRect.bottom < girlfriendRect.top ||
        appleRect.top > girlfriendRect.bottom
    );

    if (overlap) {
        girlfriend.textContent = "🤸‍♀️";
        girlfriend.classList.add("rotate");
        apple.style.display = "none";
        console.log("사과했어너한테!");
        message.textContent = "사과고마워♥️";
    }
};


apple.ontouchend = () => {
    isTouching = false;
    console.log("사과 터치 끝!");
};