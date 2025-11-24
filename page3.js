// Add interactive sparkle effects and falling emojis
document.addEventListener('DOMContentLoaded', function() {
    // Create additional random sparkles
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.querySelector('.container').appendChild(sparkle);
        
        // Remove sparkle after animation
        setTimeout(() => {
            sparkle.remove();
        }, 5000);
    }
    
    // Create sparkles periodically
    setInterval(createSparkle, 2000);
    
    // Add gentle floating animation to glass fragments
    const glassFragments = document.querySelectorAll('.glass-fragment');
    glassFragments.forEach((fragment, index) => {
        fragment.style.animation = `float ${15 + index * 5}s infinite ease-in-out`;
        fragment.style.animationDelay = `${index * 2}s`;
    });
    
    // Create falling cute emojis
    const iconEmojis = ['🌸', '🦊', '🎁', '✨', '💜', '🎀'];
    const cuteTexts = [
        'OwO', 'UwU', ':3', '>w<', '^w^', '~w~',
        '(´｡• ᵕ •｡`)', '(っ◔◡◔)っ', '(つ✧ω✧)つ',
        '⊂((・▽・))⊃', '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧', 'ヾ(＾-＾)ノ',
        'ʕ•ᴥ•ʔ', '(◕‿◕)', '(｡◕‿◕｡)', '♡(◕‿◕)♡',
        '(*^ω^*)', '(◕‿-)', '(｡♥‿♥｡)', '(ﾉ◕ヮ◕)ﾉ', 'ヾ(＾-＾)ノ'
    ];
    
    function createFallingEmoji() {
        const emoji = document.createElement('div');
        emoji.className = 'falling-emoji';
        
        const rand = Math.random();
        
        // 30% chance for flag
        if (rand < 0.3) {
            // Create Japanese flag
            emoji.classList.add('japan-flag');
            emoji.innerHTML = '<div class="flag-circle"></div>';
        } 
        // 50% chance for icon emojis
        else if (rand < 0.8) {
            const randomIcon = iconEmojis[Math.floor(Math.random() * iconEmojis.length)];
            emoji.textContent = randomIcon;
        }
        // 20% chance for cute texts
        else {
            const randomText = cuteTexts[Math.floor(Math.random() * cuteTexts.length)];
            emoji.textContent = randomText;
            emoji.classList.add('cute-text');
        }
        
        // Random starting position
        emoji.style.left = Math.random() * 100 + '%';
        
        // Random size
        const sizeClass = Math.random() > 0.7 ? (Math.random() > 0.5 ? 'emoji-large' : 'emoji-small') : '';
        if (sizeClass) {
            emoji.classList.add(sizeClass);
        }
        
        // Random animation duration (slow, gentle fall)
        const duration = 12 + Math.random() * 18; // 12-30 seconds for gentle fall
        emoji.style.animationDuration = duration + 's';
        
        // Random drift (horizontal movement) - more subtle
        const drift = (Math.random() - 0.5) * 150; // -75px to 75px
        emoji.style.setProperty('--drift', drift + 'px');
        
        // Random rotation - more gentle
        const rotation = (Math.random() - 0.5) * 180; // -90deg to 90deg
        emoji.style.setProperty('--rotation', rotation + 'deg');
        
        // Random animation type (some sway more naturally)
        const useSway = Math.random() > 0.4; // 60% chance to sway
        if (useSway) {
            emoji.style.animationName = 'rise-sway';
            // Add natural swaying points
            for (let i = 1; i <= 3; i++) {
                const swayAmount = (Math.random() - 0.5) * 30; // -15px to 15px
                emoji.style.setProperty(`--sway${i}`, swayAmount + 'px');
            }
        }
        
        // Random delay
        emoji.style.animationDelay = Math.random() * 2 + 's';
        
        document.querySelector('.container').appendChild(emoji);
        
        // Remove emoji after animation
        setTimeout(() => {
            if (emoji.parentNode) {
                emoji.remove();
            }
        }, (duration + 2) * 1000);
    }
    
    // Create emojis continuously
    function createContinuously() {
        createFallingEmoji();
        // Random delay between 300ms to 1200ms for natural flow
        const nextDelay = 300 + Math.random() * 900;
        setTimeout(createContinuously, nextDelay);
    }
    
    // Start creating emojis
    createContinuously();
    
    // Create initial batch of emojis
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createFallingEmoji(), i * 400);
    }
    
    // Add hover effect to gift boxes
    const giftBoxes = document.querySelectorAll('.gift-box');

    giftBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            if (!this.classList.contains('opening')) {
                this.style.transform = 'rotate(0deg) scale(1.1)';
            }
        });
        
        box.addEventListener('mouseleave', function() {
            if (!this.classList.contains('opening')) {
                const rotation = this.style.getPropertyValue('--rotation') || '-2deg';
                this.style.transform = `translateY(0) rotate(${rotation})`;
            }
        });
        
        // Add click handler to open gift box
        box.addEventListener('click', function() {
            if (this.classList.contains('opening')) return;
            
            const targetPage = this.getAttribute('data-page');
            if (!targetPage) return;
            
            // Add opening class to trigger animation
            this.classList.add('opening');
            
            // Create additional sparkles around the box
            createGiftSparkles(this);
            
            // Navigate to target page after animation
            setTimeout(() => {
                // Add fade out effect
                document.body.style.transition = 'opacity 0.5s ease';
                document.body.style.opacity = '0';
                
                setTimeout(() => {
                    window.location.href = targetPage;
                }, 500);
            }, 800);
        });
    });
    
    // Function to create sparkles around gift box when opening
    function createGiftSparkles(box) {
        const boxRect = box.getBoundingClientRect();
        const centerX = boxRect.left + boxRect.width / 2;
        const centerY = boxRect.top + boxRect.height / 2;
        
        const sparkleEmojis = ['✨', '⭐', '💫', '🌟'];
        
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = centerX + 'px';
            sparkle.style.top = centerY + 'px';
            sparkle.style.fontSize = '24px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '100';
            sparkle.style.opacity = '0';
            sparkle.style.transform = 'translate(-50%, -50%)';
            
            const angle = (Math.PI * 2 * i) / 8;
            const distance = 80 + Math.random() * 40;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            sparkle.style.setProperty('--end-x', endX + 'px');
            sparkle.style.setProperty('--end-y', endY + 'px');
            sparkle.style.animation = `giftSparkle 1s ease-out forwards`;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.remove();
                }
            }, 1000);
        }
    }
});

// Add CSS animation for gift sparkles
const style = document.createElement('style');
style.textContent = `
    @keyframes giftSparkle {
        0% {
            transform: translate(-50%, -50%) translate(0, 0) scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) translate(var(--end-x, 0px), var(--end-y, 0px)) scale(1.5) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

