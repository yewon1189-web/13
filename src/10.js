const fly = document.querySelector('#fly');
const racket = document.querySelector('#racket');

let isDragging = false;

racket.ontouchstart = (e) => {
    isDragging = true;
    console.log("채 드래그 시작!");
};

racket.ontouchmove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    racket.style.left = touch.clientX - 30 + "px";
    racket.style.top = touch.clientY - 100 + "px";

    const rRect = racket.getBoundingClientRect();
    const fRect = fly.getBoundingClientRect();

    const overlap =
        rRect.right > fRect.left &&
        rRect.left < fRect.right &&
        rRect.bottom > fRect.top &&
        rRect.top < fRect.bottom;

    if (overlap) {

        const width = window.innerWidth - 50;
        const height = window.innerHeight - 50;
        const ranX = Math.random() * width;
        const ranY = Math.random() * height;
        fly.style.left = ranX + 'px';
        fly.style.top = ranY + 'px';
        console.log("fly fly!");
    }
};

racket.ontouchend = () => {
    isDragging = false;
    console.log("무기 드래그 끝!");
};
