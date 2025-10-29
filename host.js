// JavaScript for Host page - handles form submission

document.addEventListener('DOMContentLoaded', function() {
    const hostForm = document.getElementById('host-form');
    const successMessage = document.getElementById('success-message');
    
    if (!hostForm) return;
    
    // Handle form submission
    hostForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(hostForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            neighborhood: formData.get('neighborhood'),
            date: formData.get('shabbat-date'),
            guestCount: formData.get('guest-count'),
            notes: formData.get('notes')
        };
        
        // Log data to console (simulating data capture)
        console.log('Host submission received:', data);
        
        // Show success message
        hostForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
});
