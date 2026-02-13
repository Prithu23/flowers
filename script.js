// Get all flower options
const flowerOptions = document.querySelectorAll('.flower-option');
const nextBtn = document.getElementById('next-btn');

let selectedFlower = null;

// Make flowers clickable
flowerOptions.forEach(flower => {
    flower.addEventListener('click', function() {
        // Remove 'selected' class from all flowers
        flowerOptions.forEach(f => f.classList.remove('selected'));
        
        // Add 'selected' class to clicked flower
        this.classList.add('selected');
        
        // Store which flower was selected
        selectedFlower = this.getAttribute('data-flower');
        
        // Enable the NEXT button
        nextBtn.disabled = false;
    });
});

// Disable NEXT button initially
nextBtn.disabled = true;

// When NEXT button is clicked
nextBtn.addEventListener('click', function() {
    if (selectedFlower) {
        // Save the selected flower to browser storage
        localStorage.setItem('selectedFlower', selectedFlower);
        
        // Go to message page
        window.location.href = 'message.html';
    }
});