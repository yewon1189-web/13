const box1 = document.querySelector('#box1');
const cookie = document.querySelector('#cookie');

let isTouching = false;
let startY = 0;
let boxOpened = false;

box1.ontouchstart = (e) => {
    if (boxOpened) return;
    isTouching = true;
    startY = e.touches[0].clientY;
};

box1.ontouchmove = (e) => {
    if (!isTouching) return;

    const touch = e.touches[0];
    let deltaY = touch.clientY - startY;

    if (deltaY < 0) {
        box1.style.top = `${200 + deltaY}px`;
    }

    if (!boxOpened && parseInt(box1.style.top) < 170) {
        boxOpened = true;

        cookie.style.display = "block";
        cookie.style.opacity = "0";
        cookie.style.transform = "translate(-50%, 0)";


        setTimeout(() => {
            cookie.style.transition = "transform 1s ease, opacity 1s ease";
            cookie.style.transform = "translate(-50%, -100px)";
            cookie.style.opacity = "1";
        }, 300);
    }
};

box1.ontouchend = (e) => {
    isTouching = false;
};
