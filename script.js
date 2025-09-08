// Wait for the DOM to be fully loaded before executing
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all necessary DOM elements
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const continueBtn = document.getElementById('continueBtn');
    const passwordSection = document.getElementById('passwordSection');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const eyeOpen = document.getElementById('eyeOpen');
    const eyeClosed = document.getElementById('eyeClosed');
    
    // Extended list of disposable/temporary email domains
const disposableEmailDomains = [
    
];
    
    // Regular expression for email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    /**
     * Validates an email address
     * @param {string} email - The email address to validate
     * @returns {object} - Contains isValid boolean and error message if invalid
     */
    function validateEmail(email) {
        // First, check if email is empty
        if (!email) {
            return {
                isValid: false,
                error: 'Please enter your email address'
            };
        }
        
        // Check if email format is valid using regex
        if (!emailRegex.test(email)) {
            return {
                isValid: false,
                error: 'Please enter a valid email address'
            };
        }
        
        // Extract domain from email
        const domain = email.split('@')[1].toLowerCase();
        
        for (let disposableDomain of window.disposableEmailDomains) {
        if (domain === disposableDomain || domain.endsWith('.' + disposableDomain)) {
            return {
                isValid: false,
                error: 'Temporary or disposable email addresses are not allowed'
            };
        }
    }
        
        // Email is valid
        return {
            isValid: true,
            error: ''
        };
    }
    
    /**
     * Shows an error message with animation
     * @param {HTMLElement} errorElement - The error element to show
     * @param {string} message - The error message to display
     */
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
        
        // Add shake animation to the parent input
        const input = errorElement.previousElementSibling;
        if (input) {
            input.classList.add('shake');
            // Remove shake class after animation completes
            setTimeout(() => {
                input.classList.remove('shake');
            }, 500);
        }
    }
    
    /**
     * Hides an error message
     * @param {HTMLElement} errorElement - The error element to hide
     */
    function hideError(errorElement) {
        errorElement.classList.remove('show');
        setTimeout(() => {
            errorElement.textContent = '';
        }, 300);
    }
    
    /**
     * Handles the continue button click
     * Validates email and shows password field if valid
     */
    continueBtn.addEventListener('click', function() {
        const email = emailInput.value.trim();
        const validation = validateEmail(email);
        
        if (!validation.isValid) {
            // Show error message
            showError(emailError, validation.error);
        } else {
            // Hide any existing error
            hideError(emailError);
            
            // Show password section with animation
            passwordSection.classList.add('show');
            
            // Hide continue button
            continueBtn.style.display = 'none';
            
            // Focus on password input after animation
            setTimeout(() => {
                passwordInput.focus();
            }, 300);
            
            // Add success animation to email input
            emailInput.classList.add('success');
            setTimeout(() => {
                emailInput.classList.remove('success');
            }, 500);
        }
    });
    
    /**
     * Clear error when user starts typing in email field
     */
    emailInput.addEventListener('input', function() {
        if (emailError.classList.contains('show')) {
            hideError(emailError);
        }
    });
    
    /**
     * Allow pressing Enter in email field to trigger continue
     */
    emailInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            continueBtn.click();
        }
    });
    
    /**
     * Handle password visibility toggle
     */
    togglePassword.addEventListener('click', function() {
        // Toggle password visibility
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle eye icon
        if (type === 'password') {
            eyeOpen.style.display = 'block';
            eyeClosed.style.display = 'none';
        } else {
            eyeOpen.style.display = 'none';
            eyeClosed.style.display = 'block';
        }
    });
    
    /**
     * Handle form submission
     */
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate password is not empty
        if (!passwordInput.value) {
            showError(passwordError, 'Please enter your password');
            return;
        }
        
        // Hide any password errors
        hideError(passwordError);
        
        // Here you would normally send the login request to your server
        // For this demo, we'll just show a success message
        console.log('Login attempted with:', {
            email: emailInput.value,
            password: '***' // Don't log actual password
        });
        
        // Simulate successful login
        alert('Login successful! (This is a demo)');
    });
    
    /**
     * Clear password error when user starts typing
     */
    passwordInput.addEventListener('input', function() {
        if (passwordError.classList.contains('show')) {
            hideError(passwordError);
        }
    });
    
    /**
     * Handle social login buttons
     * In a real application, these would redirect to OAuth providers
     */
    document.querySelectorAll('.social-btn').forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList[1]; // google, apple, or microsoft
            console.log(`Social login attempted with: ${provider}`);
            alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login would redirect to OAuth (This is a demo)`);
        });
    });
    
    /**
     * Handle forgot password link
     */
    document.querySelector('.forgot-password').addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Forgot password clicked');
        alert('Password reset functionality would be here (This is a demo)');
    });
    
    // Optional: Add loading states for better UX
    function setButtonLoading(button, isLoading) {
        if (isLoading) {
            button.disabled = true;
            button.textContent = 'Please wait...';
        } else {
            button.disabled = false;
            button.textContent = button.dataset.originalText || 'Submit';
        }
    }
    
    // Store original button text for later use
    continueBtn.dataset.originalText = continueBtn.textContent;
    
});