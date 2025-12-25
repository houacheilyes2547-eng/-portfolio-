// Create Floating Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 40;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-10px';
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        
        // Random size
        const size = 1 + Math.random() * 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particlesContainer.appendChild(particle);
    }
}

// Toggle Password Visibility
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle icon (you can add different SVG for eye-off)
        this.style.color = type === 'text' ? 'var(--color-primary)' : 'var(--color-text-muted)';
    });
}

// Form Submission
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;
        
        // Add loading state to button
        const submitBtn = loginForm.querySelector('.btn-login');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Signing in...</span>';
        submitBtn.disabled = true;
        
        // Simulate login (replace with actual authentication)
        setTimeout(() => {
            console.log('Login attempt:', { email, password, remember });
            alert('Login successful! (This is a demo)');
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Redirect to main page
            // window.location.href = 'index.html';
        }, 1500);
    });
}

// Social Login Buttons
const socialButtons = document.querySelectorAll('.social-btn');

socialButtons.forEach(button => {
    button.addEventListener('click', function() {
        const provider = this.classList.contains('google-btn') ? 'Google' : 'GitHub';
        alert(`${provider} login coming soon!`);
    });
});

// Input Focus Effects
const inputs = document.querySelectorAll('.input-wrapper input');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        const icon = this.previousElementSibling;
        if (icon && icon.classList.contains('input-icon')) {
            icon.style.color = 'var(--color-primary)';
        }
    });
    
    input.addEventListener('blur', function() {
        const icon = this.previousElementSibling;
        if (icon && icon.classList.contains('input-icon')) {
            icon.style.color = 'var(--color-text-muted)';
        }
    });
});

// Initialize particles on load
window.addEventListener('load', () => {
    createParticles();
});