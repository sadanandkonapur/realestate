/* ============================================
   MAIN.JS - Main Application Logic
   DreamHome Realty - Professional Module
   ============================================ */

// Global State
let currentFilter = 'all';
let favoritesList = JSON.parse(localStorage.getItem('favorites')) || [];

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            scrollObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application
 */
function initializeApp() {
    loadProperties();
    setupEventListeners();
    initScrollAnimations();
    initCounterAnimations();
}

/**
 * Load and display properties
 * @param {string} filter - Filter type (default: 'all')
 */
function loadProperties(filter = 'all') {
    const listingsGrid = document.getElementById('listingsGrid');
    if (!listingsGrid) return;
    
    listingsGrid.innerHTML = '';
    listingsGrid.setAttribute('aria-busy', 'true');

    // Filter properties
    const filtered = filter === 'all' 
        ? propertiesData 
        : propertiesData.filter(prop => prop.type === filter);

    if (filtered.length === 0) {
        listingsGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🏠</div>
                <h3>No Properties Found</h3>
                <p>Try adjusting your filters or search criteria.</p>
            </div>
        `;
        listingsGrid.setAttribute('aria-busy', 'false');
        return;
    }

    // Create property cards with staggered animation
    filtered.forEach((property, index) => {
        const propertyCard = createPropertyCard(property);
        propertyCard.style.opacity = '0';
        propertyCard.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
        listingsGrid.appendChild(propertyCard);
    });
    
    listingsGrid.setAttribute('aria-busy', 'false');
}

/**
 * Create property card element
 * @param {Object} property - Property data object
 * @returns {HTMLElement} - Property card element
 */
function createPropertyCard(property) {
    const card = document.createElement('article');
    card.className = 'property-card';
    card.setAttribute('role', 'listitem');
    card.setAttribute('data-property-id', property.id);
    
    const isFavorite = checkFavorite(property.id);
    const formattedPrice = formatPrice(property.price);
    const bedsInfo = property.beds > 0 ? `🛏️ ${property.beds} Beds` : '';
    const bathsInfo = property.baths > 0 ? `🚿 ${property.baths} Baths` : '';
    const imageUrl = property.image || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600';
    const badgeClass = property.badge.toLowerCase().replace(/\s+/g, '-');

    card.innerHTML = `
        <div class="property-image">
            <img src="${imageUrl}" alt="${property.title}" loading="lazy">
            <span class="property-badge badge-${badgeClass}">${property.badge}</span>
            <button class="btn-favorite ${isFavorite ? 'active' : ''}" 
                    onclick="event.stopPropagation(); handleFavorite(${property.id})"
                    aria-label="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}"
                    aria-pressed="${isFavorite}">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
        </div>
        <div class="property-details">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location">📍 ${property.location}</p>
            <div class="property-specs">
                ${bedsInfo ? `<span class="spec-item">${bedsInfo}</span>` : ''}
                ${bathsInfo ? `<span class="spec-item">${bathsInfo}</span>` : ''}
                <span class="spec-item">📐 ${property.sqft.toLocaleString()} sqft</span>
            </div>
            <div class="property-footer">
                <div class="property-price">${formattedPrice}</div>
                <div class="property-actions">
                    <button class="btn-view" onclick="viewProperty(${property.id})" aria-label="View details for ${property.title}">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

/**
 * Handle favorite toggle
 * @param {number} propertyId - Property ID
 */
function handleFavorite(propertyId) {
    const newStatus = toggleFavorite(propertyId);
    favoritesList = JSON.parse(localStorage.getItem('favorites')) || [];
    
    // Update the specific button
    const card = document.querySelector(`[data-property-id="${propertyId}"]`);
    if (card) {
        const btn = card.querySelector('.btn-favorite');
        btn.classList.toggle('active', newStatus);
        btn.innerHTML = newStatus ? '❤️' : '🤍';
        btn.setAttribute('aria-pressed', newStatus);
        btn.setAttribute('aria-label', newStatus ? 'Remove from favorites' : 'Add to favorites');
        
        // Add animation
        btn.style.animation = 'pulseScale 0.3s ease-out';
        setTimeout(() => btn.style.animation = '', 300);
    }
}

/**
 * View property details
 * @param {number} propertyId - Property ID
 */
function viewProperty(propertyId) {
    // Use the new PropertyModal from modal.js
    if (typeof openPropertyModal === 'function') {
        openPropertyModal(propertyId);
    } else {
        // Fallback to detail page
        window.location.href = `property.html?id=${propertyId}`;
    }
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Filter buttons
    setupFilterButtons();
    
    // Search functionality
    setupSearch();
    
    // Modal close
    setupModal();
    
    // Contact form
    setupContactForm();
    
    // Mobile menu
    setupMobileMenu();
    
    // Smooth scrolling
    setupSmoothScroll();
    
    // Navbar scroll effect
    setupNavbarScroll();
}

/**
 * Setup filter buttons
 */
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            currentFilter = this.getAttribute('data-type');
            loadProperties(currentFilter);
        });
    });
}

/**
 * Setup search functionality
 */
function setupSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (!searchBtn || !searchInput) return;
    
    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        const listingsGrid = document.getElementById('listingsGrid');
        
        if (!query) {
            loadProperties(currentFilter);
            return;
        }
        
        listingsGrid.innerHTML = '';
        
        const filtered = propertiesData.filter(property => 
            property.title.toLowerCase().includes(query) ||
            property.location.toLowerCase().includes(query) ||
            property.description.toLowerCase().includes(query) ||
            property.type.toLowerCase().includes(query) ||
            formatPrice(property.price).toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            listingsGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                    <h3>No Properties Found</h3>
                    <p>No properties match "${searchInput.value}". Try a different search term.</p>
                    <button class="btn-primary" onclick="loadProperties('all')" style="margin-top: 1rem;">Show All Properties</button>
                </div>
            `;
        } else {
            filtered.forEach((property, index) => {
                const propertyCard = createPropertyCard(property);
                propertyCard.style.opacity = '0';
                propertyCard.style.animation = `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`;
                listingsGrid.appendChild(propertyCard);
            });
        }
    };
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    // Debounced live search
    let debounceTimer;
    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(performSearch, 500);
    });
}

/**
 * Setup modal functionality
 */
function setupModal() {
    const modal = document.getElementById('propertyModal');
    const closeBtn = document.querySelector('.modal .close');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            modal.setAttribute('hidden', '');
        });
    }

    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
                modal.setAttribute('hidden', '');
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
                modal.setAttribute('hidden', '');
            }
        });
    }
}

/**
 * Setup contact form
 */
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };
        
        try {
            if (typeof ContactAPI !== 'undefined') {
                await ContactAPI.send(data);
            }
            
            // Show success message
            if (typeof alertModal !== 'undefined') {
                alertModal.alert({
                    type: 'success',
                    title: 'Message Sent!',
                    message: 'Thank you for contacting us! We will get back to you within 24 hours.'
                });
            } else {
                alert('Thank you for contacting us! We will get back to you shortly.');
            }
            
            this.reset();
        } catch (error) {
            if (typeof alertModal !== 'undefined') {
                alertModal.alert({
                    type: 'error',
                    title: 'Error',
                    message: 'Failed to send message. Please try again.'
                });
            } else {
                alert('Failed to send message. Please try again.');
            }
        }
    });
}

/**
 * Setup mobile menu
 */
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (!hamburger || !navLinks) return;
    
    hamburger.addEventListener('click', function() {
        const isExpanded = navLinks.classList.toggle('active');
        this.setAttribute('aria-expanded', isExpanded);
        this.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

/**
 * Setup smooth scrolling
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Setup navbar scroll effect
 */
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Initialize scroll animations
 */
function initScrollAnimations() {
    // Observe elements with scroll-animate class
    document.querySelectorAll('.scroll-animate').forEach(el => {
        scrollObserver.observe(el);
    });
    
    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        scrollObserver.observe(card);
    });
    
    // Observe stat cards
    document.querySelectorAll('.stat-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        scrollObserver.observe(card);
    });
}

/**
 * Initialize counter animations
 */
function initCounterAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const target = parseInt(element.dataset.count) || parseInt(element.textContent.replace(/[^0-9]/g, ''));
        const duration = 2000;
        const start = 0;
        let startTime = null;
        
        const updateCounter = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const current = Math.floor(progress * (target - start) + start);
            element.textContent = current.toLocaleString() + (target >= 1000 ? '+' : '');
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => counterObserver.observe(num));
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        loadProperties, 
        createPropertyCard, 
        viewProperty,
        handleFavorite
    };
}