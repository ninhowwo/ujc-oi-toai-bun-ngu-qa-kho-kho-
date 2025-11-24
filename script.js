// Add interactive sparkle effects and subtle animations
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
    
    // Add subtle parallax effect on mouse move
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
        
        const card = document.querySelector('.card');
        const ticket = document.querySelector('.ticket');
        const envelope = document.querySelector('.envelope');
        
        if (card) {
            card.style.transform = `rotate(${-2 + mouseX * 0.1}deg) translate(${mouseX * 0.3}px, ${mouseY * 0.3}px)`;
        }
        
        if (ticket) {
            ticket.style.transform = `translateY(-50%) rotate(${5 + mouseX * 0.1}deg) translate(${mouseX * 0.2}px, ${mouseY * 0.2}px)`;
        }
        
        if (envelope) {
            envelope.style.transform = `translateY(-50%) rotate(${-8 + mouseX * 0.1}deg) translate(${mouseX * 0.15}px, ${mouseY * 0.15}px)`;
        }
    });
    
    // Add gentle floating animation to glass fragments
    const glassFragments = document.querySelectorAll('.glass-fragment');
    glassFragments.forEach((fragment, index) => {
        fragment.style.animation = `float ${15 + index * 5}s infinite ease-in-out`;
        fragment.style.animationDelay = `${index * 2}s`;
    });
    
    // Add subtle glow effect to card text
    const cardTexts = document.querySelectorAll('.card-text-jp, .card-text-ujc, .number-15');
    cardTexts.forEach(text => {
        setInterval(() => {
            text.style.filter = 'drop-shadow(0 0 8px rgba(106, 76, 147, 0.4))';
            setTimeout(() => {
                text.style.filter = 'drop-shadow(0 0 4px rgba(106, 76, 147, 0.2))';
            }, 1000);
        }, 3000);
    });
    
    // Create falling cute emojis - separate icons and text
    const iconEmojis = ['🌸', '🦊'];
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
        // 50% chance for icon emojis (🌸 🦊) - increased frequency
        else if (rand < 0.8) {
            const randomIcon = iconEmojis[Math.floor(Math.random() * iconEmojis.length)];
            emoji.textContent = randomIcon;
        }
        // 20% chance for cute texts - reduced frequency
        else {
            const randomText = cuteTexts[Math.floor(Math.random() * cuteTexts.length)];
            emoji.textContent = randomText;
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
            emoji.style.animationName = 'fall-sway';
            // Add natural swaying points (only 3 now for smoother animation)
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
    
    // Create emojis continuously - no interval, just keep creating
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
    
    // Handle start button click
    const startButton = document.getElementById('startButton');
    if (startButton) {
        startButton.addEventListener('click', function() {
            // Add fade out effect
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
            
            // Navigate to page 2 after fade out
            setTimeout(() => {
                window.location.href = 'page2.html';
            }, 500);
        });
    }
});

