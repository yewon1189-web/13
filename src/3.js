const serch = document.querySelector('#serch');
const star = document.querySelector('#star');

let isTouching = false;

serch.ontouchstart = (e) => {
    isTouching = true;
    const touch = e.touches[0];
    const rect = serch.getBoundingClientRect();
    offsetX = touch.clientX - rect.left;
    offsetY = touch.clientY - rect.top;
    console.log("터치 시작!");
};



serch.ontouchmove = (e) => {
    if (!isTouching) return;

    const touch = e.touches[0];
    serch.style.left = touch.clientX - 40 + "px";
    serch.style.top = touch.clientY - 40 + "px";

    if (touch.clientX > 150 && touch.clientX < 230 && touch.clientY > 200 && touch.clientY < 280) {
        star.textContent = "💎";
        console.log("심봤다~~~!");
    } else {
        star.textContent = "🌟";
    }
};

serch.ontouchend = (e) => {
    isTouching = false;
    console.log("터치 끝!");
};