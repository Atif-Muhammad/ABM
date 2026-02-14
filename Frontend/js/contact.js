function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        const result = await apiRequest('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (result?.success) {
            await showAlert('Success', 'Message sent successfully! We will contact you soon.', 'success');
            form.reset();
        } else {
            const errorMsg = result?.message || 'Error sending message. Please try again.';
            const validationErrors = result?.errors ? '\n' + result.errors.map(e => `- ${e.msg}`).join('\n') : '';
            await showAlert('Error', errorMsg + validationErrors, 'error');
        }

        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}

document.addEventListener('DOMContentLoaded', initContactForm);
