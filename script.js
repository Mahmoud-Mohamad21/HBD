// Confetti Effect
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const confetti = [];
const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8edea', '#ff9a9e', '#667eea', '#764ba2'];

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 10 + 5;
        this.speedY = Math.random() * 5 + 2;
        this.speedX = (Math.random() - 0.5) * 2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
        this.shape = Math.random() > 0.5 ? 'circle' : 'square';
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        this.speedY += 0.1; // gravity
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        
        if (this.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        }
        
        ctx.restore();
    }
}

function createConfetti() {
    for (let i = 0; i < 100; i++) {
        confetti.push(new ConfettiParticle());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confetti.forEach((particle, index) => {
        particle.update();
        particle.draw();
        
        if (particle.y > canvas.height) {
            confetti.splice(index, 1);
        }
    });
    
    if (confetti.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

// Celebrate Button
const celebrateBtn = document.getElementById('celebrateBtn');
celebrateBtn.addEventListener('click', () => {
    createConfetti();
    animateConfetti();
    playSound();
    
    // Add extra celebration effect
    celebrateBtn.textContent = 'Yay!';
    setTimeout(() => {
        celebrateBtn.textContent = 'Celebrate!';
    }, 2000);
});

// Age Counter Animation
const ageNumber = document.getElementById('ageNumber');
let targetAge = 0;
const maxAge = 21; // You can change this to Rayan's actual age

function animateAge() {
    if (targetAge < maxAge) {
        targetAge++;
        ageNumber.textContent = targetAge;
        ageNumber.style.animation = 'none';
        setTimeout(() => {
            ageNumber.style.animation = 'numberCount 0.5s ease-out';
        }, 10);
        
        if (targetAge < maxAge) {
            setTimeout(animateAge, 100);
        }
    }
}

// Start age animation after page load
window.addEventListener('load', () => {
    setTimeout(animateAge, 1000);
});

// Create initial confetti on load
window.addEventListener('load', () => {
    setTimeout(() => {
        createConfetti();
        animateConfetti();
    }, 500);
});

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Sound effect (using Web Audio API)
function playSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 523.25; // C5
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
    
    // Second tone
    setTimeout(() => {
        const oscillator2 = audioContext.createOscillator();
        const gainNode2 = audioContext.createGain();
        
        oscillator2.connect(gainNode2);
        gainNode2.connect(audioContext.destination);
        
        oscillator2.frequency.value = 659.25; // E5
        oscillator2.type = 'sine';
        
        gainNode2.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator2.start(audioContext.currentTime);
        oscillator2.stop(audioContext.currentTime + 0.5);
    }, 100);
}

// Add sparkle effect on click
document.addEventListener('click', (e) => {
    if (e.target !== celebrateBtn) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.width = '10px';
        sparkle.style.height = '10px';
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 5;
        const distance = 50;
        const targetX = x + Math.cos(angle) * distance;
        const targetY = y + Math.sin(angle) * distance;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${targetX - x}px, ${targetY - y}px) scale(0)`, opacity: 0 }
        ], {
            duration: 500,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
}

// Add floating particles effect
function createFloatingParticles() {
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            const emojis = ['✨', '⭐'];
            particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            particle.style.position = 'fixed';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '100%';
            particle.style.fontSize = '2rem';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '999';
            particle.style.opacity = '0.8';
            
            document.body.appendChild(particle);
            
            particle.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
                { transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 3000,
                easing: 'linear'
            }).onfinish = () => particle.remove();
        }, i * 200);
    }
}

// Create floating particles periodically
setInterval(createFloatingParticles, 5000);

// Interactive Gift Boxes
const giftMessages = [
    "You have a way of making people around you feel lighter, justby being yourself!💌",
    "You're a genuinely kind person, and the world feels a little better with you in it!⭐",
    "Talking to you always brings calm and good energy, and I really appreciate that! 🎊 "
];

const giftBoxes = document.querySelectorAll('.gift-box');
giftBoxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        if (!box.classList.contains('opened')) {
            box.classList.add('opened');
            const message = document.createElement('div');
            message.className = 'gift-content show';
            message.textContent = giftMessages[index];
            box.appendChild(message);
            
            createConfetti();
            animateConfetti();
            playSound();
            
            setTimeout(() => {
                message.classList.remove('show');
                setTimeout(() => message.remove(), 500);
            }, 10000); // Changed from 3000 to 10000 (10 seconds)
        }
    });
});

// Video Player
const birthdayVideo = document.getElementById('birthdayVideo');
const playIcon = document.getElementById('playIcon');
const videoWrapper = document.querySelector('.video-wrapper');

// Custom play button functionality
if (playIcon && videoWrapper) {
    videoWrapper.addEventListener('click', (e) => {
        if (e.target !== birthdayVideo && !birthdayVideo.contains(e.target)) {
            if (birthdayVideo.paused) {
                birthdayVideo.play();
                playIcon.style.opacity = '0';
            } else {
                birthdayVideo.pause();
            }
        }
    });
}

// Hide play icon when video is playing
if (birthdayVideo) {
    birthdayVideo.addEventListener('play', () => {
        if (playIcon) playIcon.style.opacity = '0';
    });
    
    birthdayVideo.addEventListener('pause', () => {
        if (playIcon) playIcon.style.opacity = '1';
    });
    
    // Add confetti when video ends
    birthdayVideo.addEventListener('ended', () => {
        createConfetti();
        animateConfetti();
        playSound();
    });
    
    // Show play icon on hover when paused
    if (videoWrapper) {
        videoWrapper.addEventListener('mouseenter', () => {
            if (birthdayVideo.paused && playIcon) {
                playIcon.style.opacity = '1';
            }
        });
        
        videoWrapper.addEventListener('mouseleave', () => {
            if (birthdayVideo.paused && playIcon) {
                playIcon.style.opacity = '0';
            }
        });
    }
}

// Typing Animation
const typingMessages = [
    "Rayuna ,",
    "bi 24/02/2024 t3rfet 3leke w3njd kente ajmal w atyab aleb bt3rf 3le b7yate",
    "3lmtene kteer eshya bel 7yat ma knet b3refa w sareet kteer eshya 7elwe wbesh3a m3na",
    "w w2fna 7ki 2ktr mn mra ma b3ref leh hek kan yser bs akeed fe dres l kol wa7d fena ma 7da by3ref",
    "sho rbna katblo wa7d bs akeeed kolo 5eer.7ta la hl2 b3do mwtar wde3 bynatna bs wala ma b3ref keef hek sar",
    "sho nefse 23teke 3yoone bs l7ta tshofe 7alek 2na keef bshofek w3njd walah l3zem kteer b7eb e7ki m3ek.",
    "lmohem, bhal yoom l 7eloo inshallah ya rab hek bt722e kol shi bdek ya",
    "wbtmnalek mn kol albe tdle daymn mbsota l eno wala btstahle hal shi w aktar kmn. enjooyy your dayy and just smilee pleasee !! 🤍🤍",
    "May this new year bring you countless blessings, success, and unforgettable adventures.",
    "Happy Birthday, My Best Friend!",
    "With all my love and best wishes!"
];

let messageIndex = 0;
let charIndex = 0;
const typingText = document.getElementById('typingText');
const typingCursor = document.querySelector('.typing-cursor');
let isTyping = false;

function typeMessage() {
    if (messageIndex < typingMessages.length) {
        const currentMessage = typingMessages[messageIndex];
        
        if (charIndex < currentMessage.length) {
            typingText.textContent += currentMessage.charAt(charIndex);
            charIndex++;
            setTimeout(typeMessage, 50);
        } else {
            setTimeout(() => {
                typingText.textContent += '\n\n';
                messageIndex++;
                charIndex = 0;
                if (messageIndex < typingMessages.length) {
                    setTimeout(typeMessage, 500);
                } else {
                    typingCursor.style.display = 'none';
                }
            }, 1000);
        }
    }
}

// Start typing animation after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        typeMessage();
    }, 2000);
});

// Memory Counter
const friendshipDaysElement = document.getElementById('friendshipDays');
const friendshipDays = 669; // Approximate 5 years - you can customize this

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Start counter animation
window.addEventListener('load', () => {
    setTimeout(() => {
        animateCounter(friendshipDaysElement, friendshipDays, 3000);
    }, 3500);
});

