const person = document.querySelector('#person');
const flag = document.querySelector('#flag');
const message = document.querySelector('#message');

let isTouching = false;

person.ontouchstart = (e) => {
    isTouching = true;


    person.style.transform = "scale(1.1)";
    console.log("터치 시작!");
};

person.ontouchmove = (e) => {
    if (!isTouching) return;
    const touch = e.touches[0];
    person.style.left = touch.clientX - 30 + "px";
    person.style.top = touch.clientY - 40 + "px";
    const personRect = person.getBoundingClientRect();
    const sceneRect = document.body.getBoundingClientRect();
    const x = personRect.left - sceneRect.left;
    const y = personRect.top - sceneRect.top;
    if (Math.abs(x - 150) < 30 && Math.abs(y - 280) < 30) {
        flag.style.opacity = 1;
        message.textContent = "등산 성공! 🎉";
    }

    console.log("움직이는 중...");
};

person.ontouchend = (e) => {
    isTouching = false;
    person.style.transform = "scale(1)";
    console.log("터치 끝!");
};