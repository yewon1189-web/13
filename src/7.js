const apples = document.querySelectorAll('.apple');
const basket = document.querySelector('#basket');

apples.forEach(apple => {
    let isTouching = false;

    apple.ontouchstart = (e) => {
        isTouching = true;
        console.log("사과 터치 시작!");
    };

    apple.ontouchmove = (e) => {
        if (!isTouching) return;
        const touch = e.touches[0];

        apple.style.left = touch.clientX - 40 + "px";
        apple.style.top = touch.clientY - 50 + "px";
        console.log("움직이는 중...");

        const appleRect = apple.getBoundingClientRect();
        const basketRect = basket.getBoundingClientRect();

        const overlap = !(
            appleRect.right < basketRect.left ||
            appleRect.left > basketRect.right ||
            appleRect.bottom < basketRect.top ||
            appleRect.top > basketRect.bottom
        );

        if (overlap) {
            apple.style.display = "none";
            console.log("사과 바구니");
        }
    };

    apple.ontouchend = () => {
        isTouching = false;
        console.log("사과 터치 끝!");
    };
});
