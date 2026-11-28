const track = document.getElementById('carouselTrack');
const cards = Array.from(track.querySelectorAll('.card'));
let current = 1;
let offset = 0;
let step = 0;

function init() {
    const wrapper = track.parentElement;
    const wrapperRect = wrapper.getBoundingClientRect();
    const c0 = cards[0].getBoundingClientRect();
    const c1 = cards[1].getBoundingClientRect();
    step = (c1.left + c1.width / 2) - (c0.left + c0.width / 2);
    const targetRect = cards[current].getBoundingClientRect();
    const trackRect = track.getBoundingClientRect();
    const cardCenter = targetRect.left + targetRect.width / 2 - trackRect.left;
    offset = wrapperRect.width / 2 - cardCenter;
    track.style.transform = `translateX(${offset}px)`;
}

document.getElementById('left').addEventListener('click', () => {
    if (current > 0) {
        current--;
        offset += step;
        track.style.transform = `translateX(${offset}px)`;
    }
});

document.getElementById('right').addEventListener('click', () => {
    if (current < cards.length - 1) {
        current++;
        offset -= step;
        track.style.transform = `translateX(${offset}px)`;
    }
});

document.getElementById('drop').addEventListener('click', () => {
    const plunger = document.querySelector('.plunger');
    plunger.classList.add('dropping');
    setTimeout(() => {
        window.location.href = cards[current].href;
    }, 1200);
});

init();
window.addEventListener('resize', init);
