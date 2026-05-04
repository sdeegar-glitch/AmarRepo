document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const registrationCard = document.getElementById('registrationCard');
    const profileCard = document.getElementById('profileCard');
    const backBtn = document.getElementById('backBtn');

    // Handle Form Submission
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect data
        const userData = {
            fullName: document.getElementById('fullName').value.trim(),
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('password').value, // In a real app, never store plain text passwords!
            bio: document.getElementById('bio').value.trim() || 'No bio provided.'
        };

        // Save to Local Storage
        localStorage.setItem('registeredUser', JSON.stringify(userData));

        // Display Data
        displayUserProfile(userData);
        
        // Switch Views with Animation
        switchView(registrationCard, profileCard);
    });

    // Handle Back Button
    backBtn.addEventListener('click', () => {
        registrationForm.reset();
        switchView(profileCard, registrationCard);
    });

    function displayUserProfile(data) {
        document.getElementById('displayFullName').textContent = data.fullName;
        document.getElementById('displayEmail').textContent = data.email;
        document.getElementById('displayBio').textContent = data.bio;
        
        // Set Avatar Initials
        const initials = data.fullName
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
        document.getElementById('avatar').textContent = initials || '?';
        
        document.getElementById('viewName').textContent = `Welcome, ${data.fullName.split(' ')[0]}!`;
    }

    function switchView(from, to) {
        // Fade out
        from.style.opacity = '0';
        from.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            from.classList.add('hidden');
            to.classList.remove('hidden');
            
            // Trigger animation
            requestAnimationFrame(() => {
                to.style.opacity = '1';
                to.style.transform = 'translateY(0)';
                to.classList.add('animate-fade-in');
            });
        }, 400);
    }

    // Optional: Check if user is already registered on page load
    const savedUser = localStorage.getItem('registeredUser');
    if (savedUser) {
        console.log('Found existing user data in local storage.');
        // We could auto-load it, but usually registration starts fresh.
        // For this demo, let's just keep the form as the entry point.
    }
});
