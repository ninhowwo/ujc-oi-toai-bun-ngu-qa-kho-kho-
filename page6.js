// Page 6 JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const mainButton = document.querySelector('.main-button');
    const letterModal = document.getElementById('letterModal');
    const openLetterBtn = document.getElementById('openLetterBtn');
    const closeLetterBtn = document.getElementById('closeLetter');
    
    // Open letter modal
    if (openLetterBtn && letterModal) {
        openLetterBtn.addEventListener('click', function() {
            // Add button click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
                letterModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }, 150);
        });
    }
    
    // Close letter modal
    if (closeLetterBtn && letterModal) {
        closeLetterBtn.addEventListener('click', function() {
            letterModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close modal when clicking overlay
    if (letterModal) {
        letterModal.addEventListener('click', function(e) {
            if (e.target === this || e.target.classList.contains('letter-modal-overlay')) {
                this.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && letterModal && letterModal.classList.contains('active')) {
            letterModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Add subtle parallax effect to background icons
    document.addEventListener('mousemove', function(e) {
        const icons = document.querySelectorAll('.bg-icon');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        icons.forEach((icon, index) => {
            const speed = (index % 3 + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 10;
            const y = (mouseY - 0.5) * speed * 10;
            
            icon.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Continue unbox button with smooth transition
    const continueUnboxBtn = document.getElementById('continueUnboxBtn');
    if (continueUnboxBtn) {
        continueUnboxBtn.addEventListener('click', function() {
            // Create page transition overlay
            const transitionOverlay = document.createElement('div');
            transitionOverlay.className = 'page-transition';
            document.body.appendChild(transitionOverlay);
            
            // Add fade-out animation to modal
            if (letterModal) {
                letterModal.classList.add('fade-out');
                document.body.style.overflow = '';
            }
            
            // Activate transition overlay
            setTimeout(() => {
                transitionOverlay.classList.add('active');
            }, 100);
            
            // Navigate to page3 after transition completes
            setTimeout(() => {
                window.location.href = 'page3.html';
            }, 600);
        });
    }
});

