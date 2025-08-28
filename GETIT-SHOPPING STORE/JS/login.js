document.addEventListener("DOMContentLoaded", function() {
    const captchaDisplay = document.getElementById('captchaDisplay');
    const refreshCaptcha = document.getElementById('refreshCaptcha');
    const loginForm = document.getElementById('loginForm');

    function generateCaptcha() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let captcha = '';
        for (let i = 0; i < 6; i++) {
            captcha += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        captchaDisplay.textContent = captcha;
        return captcha;
    }

    let currentCaptcha = generateCaptcha();

    refreshCaptcha.addEventListener('click', function() {
        currentCaptcha = generateCaptcha();
    });

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const captchaInput = document.getElementById('captchaInput').value;

        if (captchaInput === currentCaptcha) {
            alert('Form submitted successfully!');
            // Perform further form submission actions here (e.g., API call)
        } else {
            alert('Invalid captcha. Please try again.');
            currentCaptcha = generateCaptcha();
        }

        alert(`Login successful!\nUsername: ${username}\nEmail: ${email}`);
    });
    // alert(`Login successful!\nUsername: ${username}\nEmail: ${email}\nMobile: ${mobile}`);
});