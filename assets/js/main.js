// Mobile Menu Toggle
document.getElementById('menu-btn').addEventListener('click', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('show');
});

// Menu Tab Functionality
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCategories = document.querySelectorAll('.menu-category');

if (menuTabs.length > 0 && menuCategories.length > 0) {
    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            menuTabs.forEach(t => {
                t.classList.remove('active', 'border-amber-600', 'text-amber-700');
                t.classList.add('hover:text-amber-700');
            });
            
            // Add active class to clicked tab
            this.classList.add('active', 'border-amber-600', 'text-amber-700');
            this.classList.remove('hover:text-amber-700');
            
            // Hide all menu categories
            menuCategories.forEach(category => {
                category.classList.add('hidden');
                category.classList.remove('active');
            });
            
            // Show selected category
            const categoryId = this.getAttribute('data-category');
            const activeCategory = document.getElementById(categoryId);
            activeCategory.classList.remove('hidden');
            activeCategory.classList.add('active');
        });
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulate form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner loading-spinner mr-2"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            document.getElementById('form-success').classList.remove('hidden');
            
            // Reset form
            this.reset();
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                document.getElementById('form-success').classList.add('hidden');
            }, 5000);
        }, 1500);
    });
}

// Add to Cart Animation
const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = 'toast fixed bottom-4 right-4 bg-amber-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center';
        toast.innerHTML = `
            <i class="fas fa-check-circle mr-2"></i>
            Item added to cart!
        `;
        document.body.appendChild(toast);
        
        // Remove toast after animation
        setTimeout(() => {
            toast.remove();
        }, 3000);
        
        // Button animation
        this.innerHTML = '<i class="fas fa-check mr-2"></i> Added!';
        this.classList.remove('bg-amber-600', 'hover:bg-amber-700');
        this.classList.add('bg-green-600', 'hover:bg-green-700');
        
        // Reset button after 2 seconds
        setTimeout(() => {
            this.innerHTML = 'Add to Cart';
            this.classList.remove('bg-green-600', 'hover:bg-green-700');
            this.classList.add('bg-amber-600', 'hover:bg-amber-700');
        }, 2000);
    });
});

// Scroll Reveal Animation
window.addEventListener('scroll', revealOnScroll);

function revealOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .menu-item-card, .bean-card');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (elementPosition < windowHeight - revealPoint) {
            element.classList.add('animate-fadeIn');
        }
    });
}

// Initialize scroll reveal on page load
document.addEventListener('DOMContentLoaded', function() {
    revealOnScroll();
    
    // Animate hero section on home page
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        setTimeout(() => {
            document.querySelector('.animate-fadeInLeft').style.opacity = '1';
            document.querySelector('.animate-fadeInRight').style.opacity = '1';
        }, 300);
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Tab functionality
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCategories = document.querySelectorAll('.menu-category');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            menuTabs.forEach(t => {
                t.classList.remove('active', 'border-amber-600');
                t.classList.add('hover:text-amber-700');
            });

            // Add active class to clicked tab
            this.classList.add('active', 'border-amber-600');
            this.classList.remove('hover:text-amber-700');

            // Hide all menu categories
            menuCategories.forEach(category => {
                category.classList.add('hidden');
                category.classList.remove('active');
            });

            // Show selected category
            const categoryId = this.getAttribute('data-category');
            const activeCategory = document.getElementById(categoryId);
            activeCategory.classList.remove('hidden');
            activeCategory.classList.add('active');
            
            console.log(`Showing category: ${categoryId}`); // Untuk debugging
        });
    });
});




function showCategory(categoryId) {
            // Hide all menu categories
            document.querySelectorAll('.menu-category').forEach(category => {
                category.classList.remove('active');
            });
            
            // Show selected category
            document.getElementById(categoryId).classList.add('active');
            
            // Update active tab styling
            document.querySelectorAll('.menu-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Find the button that was clicked and add active class
            const tabs = document.querySelectorAll('.menu-tab');
            tabs.forEach(tab => {
                if (tab.textContent.trim().toLowerCase() === categoryId || 
                    (categoryId === 'specialty' && tab.textContent.trim().toLowerCase().includes('specialty'))) {
                    tab.classList.add('active');
                }
            });
        }