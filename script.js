document.addEventListener('DOMContentLoaded', function() {
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.form');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            
            tabBtns.forEach(tab => tab.classList.remove('active'));
            forms.forEach(form => form.classList.remove('active'));
           
            this.classList.add('active');
            const targetForm = document.getElementById(`${this.dataset.target}-form`);
            if (targetForm) {
                targetForm.classList.add('active');
            }
        });
    });
    
    
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const passwordInput = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
    
   
    const registerPassword = document.getElementById('register-password');
    const strengthSegments = document.querySelectorAll('.strength-segment');
    const strengthText = document.querySelector('.strength-text');
    
    if (registerPassword && strengthSegments.length > 0 && strengthText) {
        registerPassword.addEventListener('input', function() {
            const password = this.value;
            const strength = checkPasswordStrength(password);
            
            
            strengthSegments.forEach(segment => {
                segment.className = 'strength-segment';
            });
            
            
            if (password.length === 0) {
                strengthText.textContent = 'Password strength';
            } else if (strength === 1) {
                strengthSegments[0].classList.add('weak');
                strengthText.textContent = 'Weak password';
            } else if (strength === 2) {
                strengthSegments[0].classList.add('medium');
                strengthSegments[1].classList.add('medium');
                strengthText.textContent = 'Medium password';
            } else if (strength === 3) {
                strengthSegments[0].classList.add('strong');
                strengthSegments[1].classList.add('strong');
                strengthSegments[2].classList.add('strong');
                strengthText.textContent = 'Strong password';
            } else if (strength === 4) {
                strengthSegments.forEach(segment => {
                    segment.classList.add('strong');
                });
                strengthText.textContent = 'Very strong password';
            }
        });
    }
    
        function checkPasswordStrength(password) {
        let strength = 0;
        
       
        if (password.length >= 8) {
            strength += 1;
        }
        
        
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
            strength += 1;
        }
        
       
        if (/[0-9]/.test(password)) {
            strength += 1;
        }
        
       
        if (/[^a-zA-Z0-9]/.test(password)) {
            strength += 1;
        }
        
        return strength;
    }
    
   
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            n
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            
            alert('Login successful!');
            this.reset();
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm').value;
            const termsChecked = document.getElementById('terms').checked;
            
          
            if (!name || !email || !password || !confirmPassword) {
                alert('Please fill in all fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if (!termsChecked) {
                alert('Please agree to the Terms of Service and Privacy Policy');
                return;
            }
            
           
            const strength = checkPasswordStrength(password);
            if (strength < 2) {
                alert('Please choose a stronger password');
                return;
            }
            
           
            alert('Registration successful!');
            this.reset();
            
            
            tabBtns.forEach(tab => tab.classList.remove('active'));
            forms.forEach(form => form.classList.remove('active'));
            
            const loginTab = document.querySelector('[data-target="login"]');
            if (loginTab) {
                loginTab.classList.add('active');
                loginForm.classList.add('active');
            }
        });
    }
});