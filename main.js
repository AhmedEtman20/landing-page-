document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Scroll Reveals (will be used heavily in features grid)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Activate the scroll reveal observation
    document.querySelectorAll('.reveal-on-scroll').forEach(el => revealObserver.observe(el));

    // 2. Dynamic typing effect for code block in Hero
    const codeLines = document.querySelectorAll('.code-block code');
    if (codeLines.length > 0) {
        // Reset opacities
        codeLines.forEach(line => line.style.opacity = '0');
        
        let delay = 500;
        codeLines.forEach((line) => {
            setTimeout(() => {
                line.style.transition = 'opacity 0.3s ease-in';
                line.style.opacity = '1';
            }, delay);
            delay += 1000; // time between lines appearing
        });
    }

    // 3. Header scroll effect
    const header = document.querySelector('.glass-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.style.background = 'rgba(9, 11, 17, 0.9)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
            header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        } else {
            header.style.background = 'rgba(9, 11, 17, 0.7)';
            header.style.boxShadow = 'none';
        }

        // Hide header on scroll down, show on scroll up for better mobile experience
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });

    // 4. Form Validation Logic
    const form = document.getElementById('secure-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Name validation
            const nameGroup = document.getElementById('name').parentElement;
            if (document.getElementById('name').value.trim() === '') {
                nameGroup.classList.add('has-error');
                isValid = false;
            } else {
                nameGroup.classList.remove('has-error');
            }
            
            // Email validation
            const emailGroup = document.getElementById('email').parentElement;
            const emailVal = document.getElementById('email').value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailVal)) {
                emailGroup.classList.add('has-error');
                isValid = false;
            } else {
                emailGroup.classList.remove('has-error');
            }
            
            // Message validation
            const messageGroup = document.getElementById('message').parentElement;
            if (document.getElementById('message').value.trim() === '') {
                messageGroup.classList.add('has-error');
                isValid = false;
            } else {
                messageGroup.classList.remove('has-error');
            }
            
            // Status output
            const statusDiv = document.getElementById('form-status');
            if (isValid) {
                // Simulate sending
                const submitBtn = form.querySelector('.submit-btn');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Encrypting & Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    form.reset();
                    statusDiv.textContent = 'Data Transmitted Securely.';
                    statusDiv.className = 'form-status success';
                    
                    // Clear success message after 5 seconds
                    setTimeout(() => {
                        statusDiv.textContent = '';
                        statusDiv.className = 'form-status';
                    }, 5000);
                }, 1500);
            } else {
                statusDiv.textContent = '';
                statusDiv.className = 'form-status';
            }
        });

        // Clear error on input
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.parentElement.classList.remove('has-error');
            });
        });
    }
});
