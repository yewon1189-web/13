const shackshack = document.querySelector('#shackshack');
const notes = document.querySelectorAll('.note');

let isDragging = false;


shackshack.ontouchstart = (e) => {
    isDragging = true;
    notes.forEach(note => {
        note.classList.add("shaking");
    });
};


shackshack.ontouchmove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];

    shackshack.style.left = touch.clientX + 'px';
    shackshack.style.top = touch.clientY + 'px';
};


document.ontouchend = () => {
    if (isDragging) {
        isDragging = false;
        notes.forEach(note => {
            note.classList.remove("shaking");
        });
    }
};