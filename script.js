// Mobile Menu Toggle
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('hidden');
        });
        
        // Smooth Scrolling for Anchor Links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (!mobileMenu.classList.contains('hidden')) {
                        hamburger.classList.remove('active');
                        mobileMenu.classList.add('hidden');
                    }
                }
            });
        });
        
        // Menu Category Switching
        const menuBtns = document.querySelectorAll('.menu-btn');
        const menuCategories = document.querySelectorAll('.menu-category');
        
        menuBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                menuBtns.forEach(b => b.classList.remove('bg-amber-600', 'text-white'));
                menuBtns.forEach(b => b.classList.add('text-amber-600', 'hover:bg-amber-50'));
                
                // Add active class to clicked button
                btn.classList.add('bg-amber-600', 'text-white');
                btn.classList.remove('text-amber-600', 'hover:bg-amber-50');
                
                // Hide all categories
                menuCategories.forEach(cat => cat.classList.add('hidden'));
                
                // Show selected category
                const category = btn.getAttribute('data-category');
                document.getElementById(category).classList.remove('hidden');
            });
        });
        
        // Form Submission
        const bookingForm = document.getElementById('bookingForm');
        const contactForm = document.getElementById('contactForm');
        
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Merci pour votre réservation ! Nous vous contacterons sous peu pour confirmer.');
            bookingForm.reset();
        });
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.');
            contactForm.reset();
        });
        
        // Back to Top Button
        const backToTopBtn = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.remove('opacity-0', 'invisible');
                backToTopBtn.classList.add('opacity-100', 'visible');
            } else {
                backToTopBtn.classList.remove('opacity-100', 'visible');
                backToTopBtn.classList.add('opacity-0', 'invisible');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Set min date for reservation to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').setAttribute('min', today);