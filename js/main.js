// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = entry.target.dataset.animation || 'fadeInScale 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Animate numbers when they come into view
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

// Observe stat cards for number animation
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach(card => {
    const observer2 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const valueElement = entry.target.querySelector('.stat-value');
                if (valueElement) {
                    const finalValue = valueElement.textContent.replace(/[^0-9]/g, '');
                    animateValue(valueElement, 0, parseInt(finalValue), 2000);
                }
                observer2.unobserve(entry.target);
            }
        });
    }, observerOptions);
    observer2.observe(card);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProperties();
    setupEventListeners();
    updateFavoriteButtons();
    addScrollAnimations();
});

// Load and display properties
function loadProperties(filter = 'all') {
    const listingsGrid = document.getElementById('listingsGrid');
    listingsGrid.innerHTML = '';

    const filtered = filter === 'all' 
        ? propertiesData 
        : propertiesData.filter(prop => prop.type === filter);

    filtered.forEach((property, index) => {
        const isFavorite = favoritesList.includes(property.id);
        const propertyCard = createPropertyCard(property, isFavorite);
        propertyCard.style.opacity = '0';
        propertyCard.style.animation = `fadeInScale 0.6s ease-out ${index * 0.1}s forwards`;
        listingsGrid.appendChild(propertyCard);
    });
}

// Create property card element
function createPropertyCard(property, isFavorite = false) {
    const card = document.createElement('div');
    card.className = 'property-card';
    
    const bedsInfo = property.beds > 0 ? `${property.beds} Beds` : 'Commercial';
    const bathsInfo = property.baths > 0 ? `${property.baths} Baths` : '';

    card.innerHTML = `
        <div class="property-image">
            🏠
            <span class="property-badge">${property.badge}</span>
        </div>
        <div class="property-details">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location">📍 ${property.location}</p>
            <div class="property-specs">
                <span class="spec-item">${bedsInfo}</span>
                <span class="spec-item">${bathsInfo}</span>
                <span class="spec-item">📐 ${property.sqft} sqft</span>
            </div>
            <div class="property-price">$${property.price.toLocaleString()}</div>
            <div class="property-actions">
                <button class="btn-view" onclick="viewProperty(${property.id})">View Details</button>
                <button class="btn-favorite ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${property.id})">
                    ${isFavorite ? '❤️' : '🤍'}
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// View property details in modal
function viewProperty(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    const modal = document.getElementById('propertyModal');
    const modalBody = document.getElementById('modalBody');

    const bedsInfo = property.beds > 0 ? `<div><strong>Bedrooms:</strong> ${property.beds}</div>` : '';
    const bathsInfo = property.baths > 0 ? `<div><strong>Bathrooms:</strong> ${property.baths}</div>` : '';

    modalBody.innerHTML = `
        <div style="background: linear-gradient(135deg, #1e40af, #0f172a); color: white; padding: 2rem; border-radius: 10px; margin-bottom: 2rem; text-align: center;">
            <h2 style="margin-bottom: 0.5rem;">${property.title}</h2>
            <p style="margin-bottom: 1rem; opacity: 0.9;">📍 ${property.location}</p>
            <div style="font-size: 2.5rem; font-weight: bold;">$${property.price.toLocaleString()}</div>
        </div>
        
        <div style="background-color: #f3f4f6; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem;">
            <h3 style="margin-bottom: 1rem; color: #1f2937;">Property Details</h3>
            ${bedsInfo}
            ${bathsInfo}
            <div><strong>Square Footage:</strong> ${property.sqft} sqft</div>
            <div><strong>Property Type:</strong> ${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</div>
        </div>

        <div style="margin-bottom: 1.5rem;">
            <h3 style="margin-bottom: 1rem; color: #1f2937;">Description</h3>
            <p>${property.description}</p>
        </div>

        <div style="margin-bottom: 1.5rem;">
            <h3 style="margin-bottom: 1rem; color: #1f2937;">Features</h3>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem;">
                ${property.features.map(f => `<div style="padding: 0.5rem; background-color: #dbeafe; border-radius: 5px; color: #1e40af;">✓ ${f}</div>`).join('')}
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <button class="btn-primary" onclick="scheduleViewing(${property.id})" style="margin-top: 0;">Schedule Viewing</button>
            <button class="btn-secondary" onclick="requestMoreInfo(${property.id})" style="margin-top: 0;">Request Info</button>
        </div>
    `;

    modal.style.display = 'block';
}

// Schedule viewing
function scheduleViewing(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    const date = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString();
    alert(`Viewing scheduled for ${property.title}\nSuggested date: ${date}\n\nOur agent will contact you shortly to confirm.`);
}

// Request more info
function requestMoreInfo(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    alert(`Information request sent for ${property.title}\n\nWe'll send you detailed information at your registered email address.`);
}

// Toggle favorite
function toggleFavorite(propertyId) {
    const index = favoritesList.indexOf(propertyId);
    if (index > -1) {
        favoritesList.splice(index, 1);
    } else {
        favoritesList.push(propertyId);
    }
    localStorage.setItem('favorites', JSON.stringify(favoritesList));
    loadProperties(currentFilter);
    updateFavoriteButtons();
}

// Update favorite buttons
function updateFavoriteButtons() {
    const buttons = document.querySelectorAll('.btn-favorite');
    buttons.forEach(btn => {
        const propertyId = parseInt(btn.parentElement.parentElement.getAttribute('data-id') || 
                                   btn.parentElement.parentElement.parentElement.getAttribute('data-id'));
        if (!isNaN(propertyId)) {
            btn.classList.toggle('active', favoritesList.includes(propertyId));
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.getAttribute('data-type');
            loadProperties(currentFilter);
        });
    });

    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.toLowerCase();
            const listingsGrid = document.getElementById('listingsGrid');
            listingsGrid.innerHTML = '';

            const filtered = propertiesData.filter(property => 
                property.title.toLowerCase().includes(query) ||
                property.location.toLowerCase().includes(query) ||
                property.price.toString().includes(query)
            );

            if (filtered.length === 0) {
                listingsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No properties found matching your search.</p>';
            } else {
                filtered.forEach(property => {
                    const isFavorite = favoritesList.includes(property.id);
                    const propertyCard = createPropertyCard(property, isFavorite);
                    listingsGrid.appendChild(propertyCard);
                });
            }
        });

        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }

    // Modal functionality
    const modal = document.getElementById('propertyModal');
    const closeBtn = document.querySelector('.close');

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    if (modal) {
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting us!\nWe will get back to you shortly.');
            this.reset();
        });
    }

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // Close menu when link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }

    // Smooth scroll for navigation links
    const navAnchors = document.querySelectorAll('a[href^="#"]');
    navAnchors.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const element = document.querySelector(href);
                element.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Add scroll animations
function addScrollAnimations() {
    const sections = document.querySelectorAll('.listings-section, .stats-section, .about-section, .contact-section');
    
    sections.forEach(section => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.animation = 'fadeIn 1s ease-out forwards';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
        
        observer.observe(section);
    });

    // Animate feature cards on scroll
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = `zoomIn 0.6s ease-out ${index * 0.1}s forwards`;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(card);
    });

    // Animate info items on scroll
    const infoItems = document.querySelectorAll('.info-item');
    infoItems.forEach((item, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = `slideInLeft 0.6s ease-out ${index * 0.1}s forwards`;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(item);
    });
}

// Lazy load images (simulate)
window.addEventListener('load', function() {
    const propertyImages = document.querySelectorAll('.property-image');
    propertyImages.forEach(img => {
        img.style.animation = 'fadeIn 0.5s ease-in-out';
    });
});
