// Existing users simulation for testing
const existingUsers = ['admin_user_123', 'test_user_456', 'demo_account_789'];

// Validation rules
const USERNAME_RULES = {
    minLength: 12,
    maxLength: 20,
    pattern: /^[a-zA-Z][a-zA-Z0-9_-]*$/
};

const PASSWORD_RULES = {
    minLength: 12,
    hasNumber: /\d/,
    hasLowerCase: /[a-z]/,
    hasUpperCase: /[A-Z]/,
    hasSpecialChar: /[!@#$%^&+=]/
};

// Tooltip messages
const TOOLTIP_MESSAGES = {
    username: {
        empty: "User Name must be defined with the following rules:\nthe first character must be a letter\nit can contain letters, numbers, underscore, hyphen\nthe length is between 12 to 20 including",
        invalid: "User Name must be defined with the following rules:\nthe first character must be a letter\nit can contain letters, numbers, underscore, hyphen\nthe length is between 12 to 20 including",
        existing: "This user is already existing",
        valid: "User Name is valid"
    },
    password: {
        empty: "Password must be defined with the following rules:\npassword length must be at least 12 characters\npassword must contain number, at least one lower case letter\npassword must contain at least one upper case letter and at least one special character\nallowed special characters: !@#$%^&+=",
        invalid: "Password must be defined with the following rules:\npassword length must be at least 12 characters\npassword must contain number, at least one lower case letter\npassword must contain at least one upper case letter and at least one special character\nallowed special characters: !@#$%^&+=",
        valid: "Password is valid"
    }
};

// Alert messages
const ALERT_MESSAGES = {
    usernameEmpty: "Please enter the user name",
    usernameInvalid: "User Name must be defined with the following rules:\nthe first character must be a letter\nit can contain letters, numbers, underscore, hyphen\nthe length is between 12 to 20 including",
    usernameExists: "This user is already existing",
    passwordEmpty: "Please enter the password",
    passwordInvalid: "Password must be defined with the following rules:\npassword length must be at least 12 characters\npassword must contain number, at least one lower case letter\npassword must contain at least one upper case letter and at least one special character\nallowed special characters: !@#$%^&+=",
    confirmPasswordEmpty: "Please confirm the password",
    passwordMismatch: "Password do not match",
    accountCreated: "User account has been created successfully"
};

class FormValidator {
    constructor() {
        this.form = document.getElementById('createAccountForm');
        this.usernameInput = document.getElementById('username');
        this.passwordInput = document.getElementById('password');
        this.confirmPasswordInput = document.getElementById('confirmPassword');
        
        this.usernameTooltip = document.getElementById('usernameTooltip');
        this.passwordTooltip = document.getElementById('passwordTooltip');
        this.confirmPasswordTooltip = document.getElementById('confirmPasswordTooltip');
        
        this.modal = document.getElementById('alertModal');
        this.modalMessage = document.getElementById('modalMessage');
        this.modalIcon = document.getElementById('modalIcon');
        this.modalOkBtn = document.getElementById('modalOkBtn');
        this.closeBtn = document.querySelector('.close');
        
        this.init();
    }
    
    init() {
        // Form submission handler
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Input event listeners for real-time validation
        this.usernameInput.addEventListener('input', () => this.validateUsernameRealTime());
        this.passwordInput.addEventListener('input', () => this.validatePasswordRealTime());
        this.confirmPasswordInput.addEventListener('input', () => this.validateConfirmPasswordRealTime());
        
        // Tooltip event listeners
        this.setupTooltipEvents(this.usernameInput, this.usernameTooltip, 'username');
        this.setupTooltipEvents(this.passwordInput, this.passwordTooltip, 'password');
        this.setupTooltipEvents(this.confirmPasswordInput, this.confirmPasswordTooltip, 'confirmPassword');
        
        // Modal event listeners
        this.modalOkBtn.addEventListener('click', () => this.closeModal());
        this.closeBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });
    }
    
    setupTooltipEvents(input, tooltip, type) {
        input.addEventListener('mouseenter', () => this.showTooltip(input, tooltip, type));
        input.addEventListener('mouseleave', () => this.hideTooltip(tooltip));
        input.addEventListener('focus', () => this.showTooltip(input, tooltip, type));
        input.addEventListener('blur', () => this.hideTooltip(tooltip));
    }
    
    showTooltip(input, tooltip, type) {
        const value = input.value.trim();
        let message = '';
        let className = '';
        
        if (type === 'username') {
            if (value === '') {
                message = TOOLTIP_MESSAGES.username.empty;
                className = 'invalid';
            } else if (this.isUserExists(value)) {
                message = TOOLTIP_MESSAGES.username.existing;
                className = 'existing';
            } else if (!this.isValidUsername(value)) {
                message = TOOLTIP_MESSAGES.username.invalid;
                className = 'invalid';
            } else {
                message = TOOLTIP_MESSAGES.username.valid;
                className = 'valid';
            }
        } else if (type === 'password') {
            if (value === '') {
                message = TOOLTIP_MESSAGES.password.empty;
                className = 'invalid';
            } else if (!this.isValidPassword(value)) {
                message = TOOLTIP_MESSAGES.password.invalid;
                className = 'invalid';
            } else {
                message = TOOLTIP_MESSAGES.password.valid;
                className = 'valid';
            }
        }
        
        if (message) {
            tooltip.textContent = message;
            tooltip.className = `tooltip show ${className}`;
        }
    }
    
    hideTooltip(tooltip) {
        tooltip.classList.remove('show');
    }
    
    
    validateUsernameRealTime() {
        const value = this.usernameInput.value.trim();
        
        if (value === '') {
            this.usernameInput.className = 'form-input';
        } else if (this.isUserExists(value)) {
            this.usernameInput.className = 'form-input invalid';
        } else if (this.isValidUsername(value)) {
            this.usernameInput.className = 'form-input valid';
        } else {
            this.usernameInput.className = 'form-input invalid';
        }
    }
    
    validatePasswordRealTime() {
        const value = this.passwordInput.value.trim();
        
        if (value === '') {
            this.passwordInput.className = 'form-input';
        } else if (this.isValidPassword(value)) {
            this.passwordInput.className = 'form-input valid';
        } else {
            this.passwordInput.className = 'form-input invalid';
        }
    }
    
    validateConfirmPasswordRealTime() {
        const password = this.passwordInput.value.trim();
        const confirmPassword = this.confirmPasswordInput.value.trim();
        
        if (confirmPassword === '') {
            this.confirmPasswordInput.className = 'form-input';
        } else if (password === confirmPassword) {
            this.confirmPasswordInput.className = 'form-input valid';
        } else {
            this.confirmPasswordInput.className = 'form-input invalid';
        }
    }
    
    isValidUsername(username) {
        if (username.length < USERNAME_RULES.minLength || username.length > USERNAME_RULES.maxLength) {
            return false;
        }
        return USERNAME_RULES.pattern.test(username);
    }
    
    isValidPassword(password) {
        if (password.length < PASSWORD_RULES.minLength) return false;
        if (!PASSWORD_RULES.hasNumber.test(password)) return false;
        if (!PASSWORD_RULES.hasLowerCase.test(password)) return false;
        if (!PASSWORD_RULES.hasUpperCase.test(password)) return false;
        if (!PASSWORD_RULES.hasSpecialChar.test(password)) return false;
        return true;
    }
    
    isUserExists(username) {
        return existingUsers.includes(username);
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        const username = this.usernameInput.value.trim();
        const password = this.passwordInput.value.trim();
        const confirmPassword = this.confirmPasswordInput.value.trim();
        
        // Username validation
        if (username === '') {
            this.showAlert(ALERT_MESSAGES.usernameEmpty, 'warning');
            return;
        }
        
        if (!this.isValidUsername(username)) {
            this.showAlert(ALERT_MESSAGES.usernameInvalid, 'warning');
            return;
        }
        
        if (this.isUserExists(username)) {
            this.showAlert(ALERT_MESSAGES.usernameExists, 'warning');
            return;
        }
        
        // Password validation
        if (password === '') {
            this.showAlert(ALERT_MESSAGES.passwordEmpty, 'warning');
            return;
        }
        
        if (!this.isValidPassword(password)) {
            this.showAlert(ALERT_MESSAGES.passwordInvalid, 'warning');
            return;
        }
        
        // Confirm password validation
        if (confirmPassword === '') {
            this.showAlert(ALERT_MESSAGES.confirmPasswordEmpty, 'warning');
            return;
        }
        
        if (password !== confirmPassword) {
            this.showAlert(ALERT_MESSAGES.passwordMismatch, 'warning');
            return;
        }
        
        // All validations passed
        this.showAlert(ALERT_MESSAGES.accountCreated, 'success');
        
        // Add user to existing users list for future validation
        existingUsers.push(username);
        
        // Reset form
        setTimeout(() => {
            this.form.reset();
            this.usernameInput.className = 'form-input';
            this.passwordInput.className = 'form-input';
            this.confirmPasswordInput.className = 'form-input';
        }, 2000);
    }
    
    showAlert(message, type) {
        this.modalMessage.textContent = message;
        this.modalIcon.className = `modal-icon ${type}`;
        this.modal.style.display = 'block';
        
        // Focus on OK button for accessibility
        setTimeout(() => {
            this.modalOkBtn.focus();
        }, 100);
    }
    
    closeModal() {
        this.modal.style.display = 'none';
    }
}

// Initialize the form validator when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FormValidator();
});

// Handle keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('alertModal');
    if (modal.style.display === 'block' && e.key === 'Escape') {
        modal.style.display = 'none';
    }
});
