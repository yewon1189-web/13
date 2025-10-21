const slider = document.querySelector('#slider');
const fill = document.querySelector('#volume-fill');
const volumeIcon = document.querySelector('#volume-icon');

let isTouching = false;

slider.ontouchstart = (e) => {
    isTouching = true;
    console.log("터치 시작!");
};

slider.ontouchmove = (e) => {
    if (!isTouching) return;

    const touch = e.touches[0];
    const rect = slider.getBoundingClientRect();

    let y = touch.clientY - rect.top;
    y = Math.max(0, Math.min(rect.height, y));

    const ratio = 1 - y / rect.height;

    fill.style.height = (ratio * 100) + "%";

    if (ratio < 0.25) volumeIcon.textContent = "🔇";
    else if (ratio < 0.5) volumeIcon.textContent = "🔈";
    else if (ratio < 0.75) volumeIcon.textContent = "🔉";
    else volumeIcon.textContent = "🔊";

    console.log("랩 댄스 노래로 기선을제압해", ratio);
};

slider.ontouchend = () => {
    isTouching = false;
    console.log("터치 끝!");
};