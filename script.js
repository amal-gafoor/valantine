// Desperate messages that appear when user hovers over "No" button
const desperateMessages = [
    "Are you sure? 🥺",
    "Please reconsider! 💔",
    "Don't break my heart! 😢",
    "I'll be so sad... 😭",
    "Just give me a chance! 🙏",
    "Pretty please? 🥹",
    "I promise I'll be good! 💕",
    "You're breaking my heart! 💔💔",
    "One more chance? 🌹",
    "I'll do anything! 😫",
    "PLEASE?! I'm begging! 😭😭😭"
];

let messageIndex = 0;
let hasEscaped = false; // Track if button has escaped yet
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const desperateMessageEl = document.getElementById('desperateMessage');

// Function to move the "No" button to a random position
function moveNoButton() {
    // On first escape, switch both buttons to fixed positioning
    if (!hasEscaped) {
        // Get current positions before switching to fixed
        const yesBtnRect = yesBtn.getBoundingClientRect();
        const noBtnRect = noBtn.getBoundingClientRect();

        // Fix Yes button in its current position
        yesBtn.style.position = 'fixed';
        yesBtn.style.left = `${yesBtnRect.left}px`;
        yesBtn.style.top = `${yesBtnRect.top}px`;

        // Fix No button position
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${noBtnRect.left}px`;
        noBtn.style.top = `${noBtnRect.top}px`;

        hasEscaped = true;

        // Small delay before moving No button to make the escape visible
        setTimeout(() => {
            moveNoButtonToRandomPosition();
        }, 100);
        return;
    }

    moveNoButtonToRandomPosition();
}

// Separate function to move No button to random position
function moveNoButtonToRandomPosition() {
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate maximum positions to keep button within viewport
    const maxX = window.innerWidth - btnRect.width - 40; // 40px margin
    const maxY = window.innerHeight - btnRect.height - 40;

    // Generate random position
    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;

    // Ensure minimum distance from current position (at least 100px)
    const currentX = noBtn.offsetLeft;
    const currentY = noBtn.offsetTop;
    const distance = Math.sqrt(Math.pow(newX - currentX, 2) + Math.pow(newY - currentY, 2));

    if (distance < 100) {
        // If too close, add offset
        newX += 150;
        newY += 150;

        // Wrap around if exceeds bounds
        if (newX > maxX) newX = Math.random() * 200;
        if (newY > maxY) newY = Math.random() * 200;
    }

    // Apply new position
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;

    // Update desperate message
    if (messageIndex < desperateMessages.length) {
        desperateMessageEl.textContent = desperateMessages[messageIndex];
        desperateMessageEl.style.animation = 'none';
        setTimeout(() => {
            desperateMessageEl.style.animation = 'pulse 0.5s ease';
        }, 10);
        messageIndex++;
    }
}

// Event listeners for "No" button (both hover and touch)
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Prevent click on "No" button (just in case someone is fast enough)
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// "Yes" button - navigate to celebration page
yesBtn.addEventListener('click', () => {
    // Add a nice transition effect
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '0';

    setTimeout(() => {
        window.location.href = 'celebration.html';
    }, 500);
});

// Add a subtle scale animation to Yes button on load
window.addEventListener('load', () => {
    yesBtn.style.animation = 'pulse 2s infinite';
});
