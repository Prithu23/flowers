// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const flower = urlParams.get('flower');
const sender = urlParams.get('sender');
const message = urlParams.get('message');

// Get elements
const flowerImg = document.getElementById('received-flower');
const senderDisplay = document.getElementById('sender-display');
const messageDisplay = document.getElementById('message-display');

// Display the flower
if (flower) {
    flowerImg.src = flower + '.png';
} else {
    // Default to flower1 if no flower specified
    flowerImg.src = 'flower1.png';
}

// Display sender name
if (sender) {
    senderDisplay.textContent = sender;
} else {
    senderDisplay.textContent = 'Someone Special';
}

// Display message
if (message) {
    messageDisplay.textContent = message;
} else {
    messageDisplay.textContent = 'Thinking of you! 🤍';
}

// === FALLING PETALS ANIMATION ===
const petalsContainer = document.getElementById('petals-container');
const petalEmojis = ['🍀', '🍀', '🍀','🍀','🍀','🍀'];

// Create falling petals
function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
    
    // Random starting position
    petal.style.left = Math.random() * 100 + '%';
    
    // Random animation duration (slower = more graceful)
    const duration = 8 + Math.random() * 5; // 8-13 seconds
    petal.style.animationDuration = duration + 's';
    
    // Random delay
    petal.style.animationDelay = Math.random() * 5 + 's';
    
    petalsContainer.appendChild(petal);
    
    // Remove petal after animation completes
    setTimeout(() => {
        petal.remove();
    }, (duration + 5) * 1000);
}

// Create 15 petals
for (let i = 0; i < 15; i++) {
    createPetal();
}

// Keep creating new petals every few seconds
setInterval(() => {
    if (petalsContainer.children.length < 20) {
        createPetal();
    }
}, 2000);