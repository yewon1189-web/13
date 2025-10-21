const ufo = document.querySelector('#ufo');
const cow = document.querySelector('#cow');

let isTouching = false;

cow.ontouchstart = (e) => {
    isTouching = true;
    console.log("터치 시작!");
};

cow.ontouchmove = (e) => {
    if (!isTouching) return;
    const touch = e.touches[0];
    cow.style.left = touch.clientX - 10 + "px";
    cow.style.top = touch.clientY - 70 + "px";

    const cowRect = cow.getBoundingClientRect();
    if (cowRect.top <= 100) {
        cow.style.display = "none";
        ufo.style.transform = "translate(-50%, -300px)";
        console.log("소를내놔라이자식아");
        message.textContent = "우하하👽";
    }
};

cow.ontouchend = (e) => {
    isTouching = false;
    console.log("터치 끝!");
};