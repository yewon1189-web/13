const docs = document.querySelectorAll('.doc');
let isTouching = false;

docs.forEach(doc => {
    doc.ontouchstart = (e) => {
        isTouching = true;
        console.log("터치 시작!");
    };

    doc.ontouchmove = (e) => {
        if (!isTouching) return;
        const touch = e.touches[0];
        doc.style.left = touch.clientX - 100 + "px";
        doc.style.top = touch.clientY - 100 + "px";
        console.log("움직이는 중...");
    };

    doc.ontouchend = (e) => {
        isTouching = false;
        console.log("터치 끝!");
    };
});


resetBtn.onclick = () => {
    docs.forEach(doc => {
        doc.style.left = '15%';
        doc.style.top = '25%';
        doc.style.zIndex = '';
    });
};