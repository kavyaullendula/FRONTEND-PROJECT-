document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    // We would typically select the nav links container to toggle a class
    // For this pure HTML/CSS version, we'll just log or alert for demonstration if it's not fully implemented
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Placeholder for mobile menu toggle logic
            alert('Mobile menu toggle would open a side drawer or dropdown here.');
        });
    }

    // Add active class to current nav link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        }
    });
});
