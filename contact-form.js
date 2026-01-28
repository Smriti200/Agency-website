// Contact Form Handler
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                website: document.getElementById('website').value,
                service: document.getElementById('service').value,
                challenges: document.getElementById('challenges').value
            };

            // Validate form
            if (!validateForm(formData)) {
                return;
            }

            // Show loading state
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span>';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(function () {
                // Hide form
                form.style.display = 'none';

                // Show success message
                successMessage.classList.add('show');

                // Log form data (in production, send to server)
                console.log('Form submitted:', formData);

                // Reset form after 5 seconds and show it again
                setTimeout(function () {
                    form.reset();
                    form.style.display = 'flex';
                    successMessage.classList.remove('show');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 5000);
            }, 1500);
        });
    }

    // Form validation
    function validateForm(data) {
        // Name validation
        if (data.name.trim().length < 2) {
            showError('name', 'Please enter a valid name');
            return false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showError('email', 'Please enter a valid email address');
            return false;
        }

        // Phone validation
        const phoneRegex = /^[0-9+\-\s()]{10,}$/;
        if (!phoneRegex.test(data.phone)) {
            showError('phone', 'Please enter a valid phone number');
            return false;
        }

        // Service validation
        if (!data.service) {
            showError('service', 'Please select a service');
            return false;
        }

        // Challenges validation
        if (data.challenges.trim().length < 10) {
            showError('challenges', 'Please provide more details about your business challenges');
            return false;
        }

        return true;
    }

    // Show error message
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');

        // Remove existing error
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#dc3545';
        errorDiv.style.fontSize = '14px';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);

        // Highlight field
        field.style.borderColor = '#dc3545';
        field.focus();

        // Remove error on input
        field.addEventListener('input', function () {
            field.style.borderColor = '#e9ecef';
            if (errorDiv) {
                errorDiv.remove();
            }
        }, { once: true });
    }

    // Real-time validation hints
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            // Remove any existing error when user starts typing
            const formGroup = this.closest('.form-group');
            const existingError = formGroup.querySelector('.error-message');
            if (existingError && this.value.trim()) {
                existingError.remove();
                this.style.borderColor = '#e9ecef';
            }
        });
    });
});
