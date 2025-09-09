// Add event listener to window object
window.addEventListener('load', function() {
    // Select all section elements
    const sections = document.querySelectorAll('section');
    
    // Add event listener to each section element
    sections.forEach(section => {
        section.addEventListener('click', function() {
            // Toggle active class on section element
            section.classList.toggle('active');
        });
    });
});