// 2030 Portfolio Logic
document.addEventListener('mousemove', (e) => {
    const blob = document.querySelector('.blob');
    // Move the background glow slightly with the mouse
    const x = e.clientX;
    const y = e.clientY;
    
    blob.style.transform = `translate(${x/20}px, ${y/20}px)`;
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

console.log("Systems Online. Welcome, Lilesh.");