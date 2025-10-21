const serch = document.querySelector('#serch');
const stars = document.querySelectorAll('.star');
const back = document.querySelector('#back');

let isTouching = false;

serch.ontouchstart = () => {
    isTouching = true;
};

serch.ontouchmove = (e) => {
    if (!isTouching) return;
    const touch = e.touches[0];

    // 돋보기 이동
    serch.style.left = touch.clientX - 30 + "px";
    serch.style.top = touch.clientY - 30 + "px";

    stars.forEach(star => {
        const rect = star.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.hypot(touch.clientX - centerX, touch.clientY - centerY);

        if (distance < 40) {
            if (star.classList.contains('star2')) {
                back.style.display = "block";
                star.style.display = "none";
                back.style.left = centerX - back.offsetWidth / 2 + "px";
                back.style.top = centerY - back.offsetHeight / 2 + "px";
            } else {
                star.textContent = "🍀";
            }
        } else {
            if (!star.classList.contains('star2')) {
                star.textContent = "🌟";
            }
        }
    });
};

serch.ontouchend = () => {
    isTouching = false;
};