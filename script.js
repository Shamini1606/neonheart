const heart = document.querySelector('.heart');

heart.addEventListener('mouseenter', () => {
    heart.style.animationDuration = '0.6s';
});

heart.addEventListener('mouseleave', () => {
    heart.style.animationDuration = '1.2s';
});
