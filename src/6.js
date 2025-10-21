const needle = document.querySelector('#needle');
const balloon = document.querySelector('#balloon');

let isTouching = false;


needle.ontouchstart = (e) => {
    isTouching = true;
    console.log("터치 시작!");
};


needle.ontouchmove = (e) => {
    if (!isTouching) return;

    const touch = e.touches[0];
    needle.style.left = touch.clientX - 30 + "px";
    needle.style.top = touch.clientY - 40 + "px";
    console.log("움직이는 중...");

    const needleRect = needle.getBoundingClientRect();
    const balloonRect = balloon.getBoundingClientRect();

    const overlap = !(
        needleRect.right < balloonRect.left ||
        needleRect.left > balloonRect.right ||
        needleRect.bottom < balloonRect.top ||
        needleRect.top > balloonRect.bottom
    );

    if (overlap) {
        balloon.textContent = "💥";
        balloon.style.animation = "none";
        balloon.style.transition = "top 0.3s ease";
        setTimeout(() => {
            balloon.style.top = 500 + "px";
        }, 500);
    };
};


needle.ontouchend = (e) => {
    isTouching = false;
    console.log("터치 끝!");
};
