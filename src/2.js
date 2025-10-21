const boxes = document.querySelectorAll('.box');

boxes.forEach((box) => {
    let offsetX = 0;
    let offsetY = 0;

    box.ontouchstart = (e) => {
        console.log("터치 시작!");
        const touch = e.touches[0];
        const rect = box.getBoundingClientRect();
        offsetX = touch.clientX - rect.left;
        offsetY = touch.clientY - rect.top;
    };

    box.ontouchmove = (e) => {
        const touch = e.touches[0];
        box.style.left = touch.clientX - offsetX + "px";
        box.style.top = touch.clientY - offsetY + "px";
        console.log("움직이는 중...");
    };

    box.ontouchend = (e) => {
        console.log("터치 끝!");
    };
});