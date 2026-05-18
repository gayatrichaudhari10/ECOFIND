document.addEventListener('DOMContentLoaded', () => {
    // --- Select DOM Elements ---
    const themeToggle = document.getElementById('themeToggle');
    const loginCard = document.querySelector('.login-card');
    const loginForm = document.getElementById('loginForm');
    
    // Inputs & Error Indicators
    const emailInput = document.getElementById('emailInput');
    const emailError = document.getElementById('emailError');
    const passwordInput = document.getElementById('passwordInput');
    const passwordError = document.getElementById('passwordError');
    
    // Password toggle
    const passwordToggle = document.getElementById('passwordToggle');
    const eyeIcon = passwordToggle.querySelector('.eye-icon');
    const eyeSlashIcon = passwordToggle.querySelector('.eye-slash-icon');
    
    // Submit Button
    const signInBtn = document.getElementById('signInBtn');
    
    // --- Light/Dark Mode Logic ---
    // Initialize Theme
    const savedTheme = localStorage.getItem('login-theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }

    // Toggle Theme Click Event
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Add dynamic smooth transition class to body
        document.documentElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('login-theme', targetTheme);
    });

    // --- Show/Hide Password Toggle ---
    passwordToggle.addEventListener('click', () => {
        const isPassword = passwordInput.getAttribute('type') === 'password';
        
        if (isPassword) {
            passwordInput.setAttribute('type', 'text');
            eyeIcon.classList.add('hidden');
            eyeSlashIcon.classList.remove('hidden');
        } else {
            passwordInput.setAttribute('type', 'password');
            eyeIcon.classList.remove('hidden');
            eyeSlashIcon.classList.add('hidden');
        }
    });

    // --- Dynamic Helper Validations ---
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function clearInputError(input, errorElement) {
        input.classList.remove('input-error');
        errorElement.style.display = 'none';
    }

    function showInputError(input, errorElement) {
        input.classList.add('input-error');
        errorElement.style.display = 'block';
    }

    // Live Validation Erasers (clear errors as user types)
    emailInput.addEventListener('input', () => {
        if (validateEmail(emailInput.value.trim())) {
            clearInputError(emailInput, emailError);
        }
    });

    passwordInput.addEventListener('input', () => {
        if (passwordInput.value.trim().length >= 8) {
            clearInputError(passwordInput, passwordError);
        }
    });

    // --- Form Submission Logic ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value.trim();
        
        let isValid = true;
        
        // 1. Email Verification
        if (!emailValue) {
            showInputError(emailInput, emailError);
            emailError.textContent = "Email address is required";
            isValid = false;
        } else if (!validateEmail(emailValue)) {
            showInputError(emailInput, emailError);
            emailError.textContent = "Please enter a valid email address";
            isValid = false;
        } else {
            clearInputError(emailInput, emailError);
        }
        
        // 2. Password Verification
        if (!passwordValue) {
            showInputError(passwordInput, passwordError);
            passwordError.textContent = "Password is required";
            isValid = false;
        } else if (passwordValue.length < 8) {
            showInputError(passwordInput, passwordError);
            passwordError.textContent = "Password must be at least 8 characters";
            isValid = false;
        } else {
            clearInputError(passwordInput, passwordError);
        }
        
        // 3. Validation Feedback
        if (!isValid) {
            // Apply high premium shake effect to card
            loginCard.classList.remove('shake');
            void loginCard.offsetWidth; // Force CSS reflow to re-trigger animation
            loginCard.classList.add('shake');
            
            // Auto remove shake class after animation duration
            setTimeout(() => {
                loginCard.classList.remove('shake');
            }, 400);
            return;
        }
        
        // 4. Simulated Secure Submission (Loading State)
        signInBtn.disabled = true;
        const originalContent = signInBtn.innerHTML;
        signInBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Signing In...</span>`;
        
        // Disable form inputs during submission
        emailInput.disabled = true;
        passwordInput.disabled = true;
        passwordToggle.disabled = true;
        
        setTimeout(() => {
            signInBtn.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>Success! Redirecting...</span>`;
            signInBtn.style.background = "#22c55e"; // Emerald green success glow
            signInBtn.style.boxShadow = "0 4px 12px rgba(34, 197, 94, 0.3)";
            
            setTimeout(() => {
                // Redirect user to their sustainable platform homepage!
                window.location.href = "index.html";
            }, 1000);
        }, 2200); // Realistic network delay
    });

    // --- Social Media Mock Sign Ins ---
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const providerName = btn.querySelector('span').textContent;
            const originalHTML = btn.innerHTML;
            
            btn.disabled = true;
            btn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Connecting...</span>`;
            
            setTimeout(() => {
                btn.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #22c55e;"></i> <span>Linked!</span>`;
                
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    // Redirect to home upon successful mock social authentication
                    window.location.href = "index.html";
                }, 800);
            }, 1500);
        });
    });
});
