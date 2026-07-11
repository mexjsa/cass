/**
 * Gestoría Cass - JavaScript de Interactividad
 * Manejo de navegación responsiva, selección dinámica de servicios y envío vía WhatsApp.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            
            // Toggle hamburger animation
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // 2. Service Selection & Autocomplete
    const selectServiceButtons = document.querySelectorAll('.select-service-btn');
    const formServiceDropdown = document.getElementById('form-service');
    const contactSection = document.getElementById('contacto');

    selectServiceButtons.forEach(button => {
        button.addEventListener('click', () => {
            const serviceValue = button.getAttribute('data-service');
            
            if (formServiceDropdown && serviceValue) {
                // Set the value in the dropdown
                formServiceDropdown.value = serviceValue;
                
                // Trigger scroll to contact section
                contactSection.scrollIntoView({ behavior: 'smooth' });
                
                // Highlight the form container momentarily
                const formContainer = document.getElementById('form-container');
                if (formContainer) {
                    formContainer.style.borderColor = '#ff5500';
                    formContainer.style.boxShadow = '0 0 20px rgba(255, 85, 0, 0.15)';
                    setTimeout(() => {
                        formContainer.style.borderColor = '#242c35';
                        formContainer.style.boxShadow = 'none';
                    }, 1500);
                }
            }
        });
    });

    // 3. Form Submission & WhatsApp Integration
    const contactForm = document.getElementById('gestoria-contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Extract values
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const state = document.getElementById('form-state').value;
            const service = document.getElementById('form-service').value;
            const userNotes = document.getElementById('form-message').value.trim();
            
            // Format WhatsApp Message
            let waMessage = `Hola Gestoría Cass,\n`;
            waMessage += `Deseo iniciar un trámite de asesoría legal. Adjunto mis datos de pre-registro:\n\n`;
            waMessage += `• Nombre Completo: ${name}\n`;
            waMessage += `• Correo Electrónico: ${email}\n`;
            waMessage += `• WhatsApp / Teléfono: ${phone}\n`;
            waMessage += `• Estado de la República: ${state}\n`;
            waMessage += `• Trámite Requerido: ${service}\n`;
            
            if (userNotes) {
                waMessage += `• Notas Adicionales: ${userNotes}\n`;
            } else {
                waMessage += `• Notas Adicionales: Ninguna.\n`;
            }
            
            waMessage += `\nQuedo atento para recibir indicaciones sobre el expediente técnico. Gracias.`;
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(waMessage);
            
            // Replace with target phone number (institution)
            // Example: +52 1 55 1234 5678 (Mexican number format)
            const targetPhone = "5215500000000"; 
            const whatsAppUrl = `https://wa.me/${targetPhone}?text=${encodedMessage}`;
            
            // Visual feedback - temporary status
            const submitBtn = document.getElementById('btn-submit-form');
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = "Generando solicitud técnica...";
                submitBtn.style.backgroundColor = '#60744b';
                
                setTimeout(() => {
                    // Reset button and redirect
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = '#ff5500';
                    
                    // Open WhatsApp in new tab
                    window.open(whatsAppUrl, '_blank');
                }, 1000);
            }
        });
    }
});
