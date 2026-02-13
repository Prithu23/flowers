// Get the selected flower from storage
const selectedFlower = localStorage.getItem('selectedFlower');

// Get elements
const flowerImg = document.getElementById('selected-flower-img');
const senderNameInput = document.getElementById('sender-name');
const messageText = document.getElementById('message-text');
const charCounter = document.getElementById('char-counter');
const copyBtn = document.getElementById('copy-btn');
const successMsg = document.getElementById('success-msg');

// Display the correct flower image
if (selectedFlower) {
    flowerImg.src = selectedFlower + '.png';
} else {
    // If no flower selected, go back to first page
    window.location.href = 'index.html';
}

// Character counter for message
messageText.addEventListener('input', function() {
    const count = this.value.length;
    charCounter.textContent = count;
    
    // Change color when getting close to limit
    if (count > 900) {
        charCounter.style.color = '#d63384';
    } else {
        charCounter.style.color = '#8a7a6a';
    }
});

// Copy link button functionality
copyBtn.addEventListener('click', function() {
    const senderName = senderNameInput.value.trim() || 'Anonymous';
    const message = messageText.value.trim();
    
    if (!message) {
        alert('Please write a message first! 💌');
        return;
    }
    
    // Create the shareable link with encoded data
    const baseUrl = window.location.origin + window.location.pathname.replace('message.html', 'receive.html');
    const params = new URLSearchParams({
        flower: selectedFlower,
        sender: senderName,
        message: message
    });
    
    const shareableLink = baseUrl + '?' + params.toString();
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareableLink).then(() => {
        // Show success message
        successMsg.classList.add('show');
        copyBtn.textContent = '✓ Link Copied!';
        
        // Reset after 3 seconds
        setTimeout(() => {
            successMsg.classList.remove('show');
            copyBtn.textContent = 'copy the link: <https://link>';
        }, 3000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Could not copy link. Please try again!');
    });
});