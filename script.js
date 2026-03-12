document.addEventListener('DOMContentLoaded', () => {
    const greeting = document.getElementById('greeting');

    // Add a simple pulse effect after initial animation
    setTimeout(() => {
        setInterval(() => {
            greeting.style.transition = 'transform 1.5s ease-in-out';
            greeting.style.transform = 'scale(1.05)';

            setTimeout(() => {
                greeting.style.transform = 'scale(1)';
            }, 1500);
        }, 3000);
    }, 2000);
});