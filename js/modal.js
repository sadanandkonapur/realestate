/* ============================================
   MODAL.JS - Modal Component Module
   Professional Modal System (Industry Standard)
   ============================================ */

/**
 * Modal Configuration
 */
const MODAL_CONFIG = {
    animationDuration: 300,
    closeOnBackdrop: true,
    closeOnEscape: true,
    focusTrap: true,
    scrollLock: true
};

/**
 * Modal Class
 * Reusable modal component with accessibility support
 */
class Modal {
    constructor(options = {}) {
        this.config = { ...MODAL_CONFIG, ...options };
        this.modal = null;
        this.previousFocus = null;
        this.isOpen = false;
        this.callbacks = {
            onOpen: null,
            onClose: null,
            onConfirm: null,
            onCancel: null
        };
        this.boundHandleKeydown = this.handleKeydown.bind(this);
        this.boundHandleBackdropClick = this.handleBackdropClick.bind(this);
    }

    /**
     * Set callback functions
     * @param {string} event - Event name
     * @param {Function} callback - Callback function
     */
    on(event, callback) {
        if (this.callbacks.hasOwnProperty(event)) {
            this.callbacks[event] = callback;
        }
        return this;
    }

    /**
     * Create modal HTML structure
     * @param {Object} content - Modal content options
     * @returns {HTMLElement} - Modal element
     */
    create(content) {
        const modalHtml = `
            <div class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2 id="modal-title" class="modal-title">${content.title || 'Modal'}</h2>
                        <button class="modal-close" aria-label="Close modal" type="button">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        ${content.body || ''}
                    </div>
                    ${content.footer !== false ? `
                        <div class="modal-footer">
                            ${content.footer || this.getDefaultFooter(content)}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;

        const container = document.createElement('div');
        container.innerHTML = modalHtml;
        this.modal = container.firstElementChild;
        document.body.appendChild(this.modal);
        return this.modal;
    }

    /**
     * Get default footer buttons
     * @param {Object} content - Content options
     * @returns {string} - Footer HTML
     */
    getDefaultFooter(content) {
        return `
            ${content.showCancel !== false ? `
                <button class="btn btn-outline modal-cancel" type="button">
                    ${content.cancelText || 'Cancel'}
                </button>
            ` : ''}
            ${content.showConfirm !== false ? `
                <button class="btn btn-primary modal-confirm" type="button">
                    ${content.confirmText || 'Confirm'}
                </button>
            ` : ''}
        `;
    }

    /**
     * Open the modal
     * @param {Object} content - Optional new content
     */
    open(content = null) {
        if (content) {
            this.create(content);
        }

        if (!this.modal) {
            console.error('Modal not created. Call create() first or pass content to open().');
            return;
        }

        this.previousFocus = document.activeElement;

        // Lock body scroll
        if (this.config.scrollLock) {
            document.body.style.overflow = 'hidden';
        }

        // Show modal with animation
        requestAnimationFrame(() => {
            this.modal.classList.add('active');
            this.isOpen = true;
        });

        // Bind events
        this.bindEvents();

        // Focus management
        setTimeout(() => {
            const firstFocusable = this.modal.querySelector(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (firstFocusable) firstFocusable.focus();
        }, this.config.animationDuration);

        // Callback
        if (this.callbacks.onOpen) {
            this.callbacks.onOpen(this.modal);
        }
    }

    /**
     * Close the modal
     */
    close() {
        if (!this.modal || !this.isOpen) return;

        // Animate out
        this.modal.classList.remove('active');

        // Remove after animation
        setTimeout(() => {
            if (this.modal && this.modal.parentNode) {
                this.modal.parentNode.removeChild(this.modal);
            }
            this.modal = null;
            this.isOpen = false;

            // Unlock body scroll
            document.body.style.overflow = '';

            // Unbind events
            this.unbindEvents();

            // Restore focus
            if (this.previousFocus) {
                this.previousFocus.focus();
            }

            // Callback
            if (this.callbacks.onClose) {
                this.callbacks.onClose();
            }
        }, this.config.animationDuration);
    }

    /**
     * Bind modal events
     */
    bindEvents() {
        // Close button
        const closeBtn = this.modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        // Cancel button
        const cancelBtn = this.modal.querySelector('.modal-cancel');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                if (this.callbacks.onCancel) {
                    this.callbacks.onCancel();
                }
                this.close();
            });
        }

        // Confirm button
        const confirmBtn = this.modal.querySelector('.modal-confirm');
        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                if (this.callbacks.onConfirm) {
                    this.callbacks.onConfirm();
                }
            });
        }

        // Keyboard events
        if (this.config.closeOnEscape) {
            document.addEventListener('keydown', this.boundHandleKeydown);
        }

        // Backdrop click
        if (this.config.closeOnBackdrop) {
            this.modal.addEventListener('click', this.boundHandleBackdropClick);
        }
    }

    /**
     * Unbind modal events
     */
    unbindEvents() {
        document.removeEventListener('keydown', this.boundHandleKeydown);
    }

    /**
     * Handle keydown events
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeydown(e) {
        if (e.key === 'Escape') {
            this.close();
        }

        // Focus trap
        if (this.config.focusTrap && e.key === 'Tab') {
            this.trapFocus(e);
        }
    }

    /**
     * Handle backdrop click
     * @param {MouseEvent} e - Click event
     */
    handleBackdropClick(e) {
        if (e.target === this.modal) {
            this.close();
        }
    }

    /**
     * Trap focus within modal
     * @param {KeyboardEvent} e - Keyboard event
     */
    trapFocus(e) {
        const focusableElements = this.modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }

    /**
     * Update modal content
     * @param {string} selector - Element selector
     * @param {string} content - New content
     */
    setContent(selector, content) {
        if (!this.modal) return;
        const element = this.modal.querySelector(selector);
        if (element) {
            element.innerHTML = content;
        }
    }
}

/**
 * Property Modal
 * Specialized modal for displaying property details
 */
class PropertyModal extends Modal {
    constructor(options = {}) {
        super(options);
    }

    /**
     * Open modal with property data
     * @param {Object} property - Property object
     */
    openWithProperty(property) {
        const content = {
            title: property.title,
            body: this.generatePropertyContent(property),
            footer: this.generatePropertyFooter(property)
        };
        this.create(content);
        this.open();
    }

    /**
     * Generate property modal body content
     * @param {Object} property - Property object
     * @returns {string} - HTML content
     */
    generatePropertyContent(property) {
        const formattedPrice = formatPrice(property.price);
        const imageUrl = property.image || `https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800`;

        return `
            <div class="property-modal-content">
                <div class="property-modal-image">
                    <img src="${imageUrl}" alt="${property.title}" loading="lazy">
                    ${property.badge ? `<span class="property-badge badge-${property.badge.toLowerCase()}">${property.badge}</span>` : ''}
                </div>
                
                <div class="property-modal-details">
                    <div class="property-modal-price">${formattedPrice}</div>
                    <div class="property-modal-location">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        ${property.location}
                    </div>
                    
                    <div class="property-modal-specs">
                        <div class="spec-item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                            <span>${property.beds} Beds</span>
                        </div>
                        <div class="spec-item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 6l6 6 6-6"></path>
                                <path d="M3 12h18v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6z"></path>
                            </svg>
                            <span>${property.baths} Baths</span>
                        </div>
                        <div class="spec-item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            </svg>
                            <span>${property.sqft.toLocaleString()} sq.ft</span>
                        </div>
                        <div class="spec-item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                            </svg>
                            <span>${property.type}</span>
                        </div>
                    </div>
                    
                    <div class="property-modal-description">
                        <h4>Description</h4>
                        <p>${property.description}</p>
                    </div>
                    
                    ${property.features && property.features.length ? `
                        <div class="property-modal-features">
                            <h4>Features & Amenities</h4>
                            <ul class="feature-list">
                                ${property.features.map(f => `
                                    <li>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                        ${f}
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    /**
     * Generate property modal footer
     * @param {Object} property - Property object
     * @returns {string} - Footer HTML
     */
    generatePropertyFooter(property) {
        const isFavorite = checkFavorite(property.id);
        
        return `
            <button class="btn btn-outline" onclick="toggleFavoriteFromModal(${property.id})" id="modal-favorite-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                ${isFavorite ? 'Saved' : 'Save'}
            </button>
            <button class="btn btn-primary" onclick="scheduleViewing(${property.id})">
                Schedule Viewing
            </button>
            <a href="property.html?id=${property.id}" class="btn btn-accent">
                View Full Details
            </a>
        `;
    }
}

/**
 * Confirmation Modal
 * Simple confirmation dialog
 */
class ConfirmModal extends Modal {
    constructor(options = {}) {
        super(options);
    }

    /**
     * Show confirmation dialog
     * @param {Object} options - Dialog options
     * @returns {Promise} - Resolves with true/false
     */
    confirm(options) {
        return new Promise((resolve) => {
            const content = {
                title: options.title || 'Confirm Action',
                body: `<p class="confirm-message">${options.message || 'Are you sure?'}</p>`,
                confirmText: options.confirmText || 'Yes',
                cancelText: options.cancelText || 'No'
            };

            this.on('onConfirm', () => {
                resolve(true);
                this.close();
            });

            this.on('onCancel', () => {
                resolve(false);
            });

            this.on('onClose', () => {
                resolve(false);
            });

            this.create(content);
            this.modal.classList.add('confirm-modal');
            this.open();
        });
    }
}

/**
 * Alert Modal
 * Simple alert dialog
 */
class AlertModal extends Modal {
    constructor(options = {}) {
        super(options);
    }

    /**
     * Show alert dialog
     * @param {Object} options - Alert options
     */
    alert(options) {
        const content = {
            title: options.title || 'Alert',
            body: `
                <div class="alert-content ${options.type || 'info'}">
                    ${this.getIcon(options.type)}
                    <p>${options.message}</p>
                </div>
            `,
            showCancel: false,
            confirmText: options.buttonText || 'OK'
        };

        this.on('onConfirm', () => {
            this.close();
            if (options.onClose) options.onClose();
        });

        this.create(content);
        this.modal.classList.add('alert-modal', options.type || 'info');
        this.open();
    }

    /**
     * Get icon for alert type
     * @param {string} type - Alert type
     * @returns {string} - SVG icon
     */
    getIcon(type) {
        const icons = {
            success: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
            error: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
            warning: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
            info: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
        };
        return icons[type] || icons.info;
    }
}

/**
 * Image Gallery Modal
 * Lightbox for property images
 */
class GalleryModal extends Modal {
    constructor(options = {}) {
        super(options);
        this.images = [];
        this.currentIndex = 0;
    }

    /**
     * Open gallery with images
     * @param {Array} images - Array of image URLs
     * @param {number} startIndex - Starting image index
     */
    openGallery(images, startIndex = 0) {
        this.images = images;
        this.currentIndex = startIndex;

        const content = {
            title: `Image ${startIndex + 1} of ${images.length}`,
            body: this.generateGalleryContent(),
            footer: false
        };

        this.create(content);
        this.modal.classList.add('gallery-modal');
        this.bindGalleryEvents();
        this.open();
    }

    /**
     * Generate gallery content
     * @returns {string} - Gallery HTML
     */
    generateGalleryContent() {
        return `
            <div class="gallery-container">
                <button class="gallery-nav gallery-prev" aria-label="Previous image">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <div class="gallery-image-container">
                    <img src="${this.images[this.currentIndex]}" alt="Property image ${this.currentIndex + 1}" class="gallery-image">
                </div>
                <button class="gallery-nav gallery-next" aria-label="Next image">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
            <div class="gallery-thumbnails">
                ${this.images.map((img, i) => `
                    <img src="${img}" alt="Thumbnail ${i + 1}" 
                         class="gallery-thumb ${i === this.currentIndex ? 'active' : ''}"
                         data-index="${i}">
                `).join('')}
            </div>
        `;
    }

    /**
     * Bind gallery-specific events
     */
    bindGalleryEvents() {
        const prevBtn = this.modal.querySelector('.gallery-prev');
        const nextBtn = this.modal.querySelector('.gallery-next');
        const thumbs = this.modal.querySelectorAll('.gallery-thumb');

        prevBtn?.addEventListener('click', () => this.navigate(-1));
        nextBtn?.addEventListener('click', () => this.navigate(1));

        thumbs.forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                this.goTo(parseInt(e.target.dataset.index));
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;
            if (e.key === 'ArrowLeft') this.navigate(-1);
            if (e.key === 'ArrowRight') this.navigate(1);
        });
    }

    /**
     * Navigate gallery
     * @param {number} direction - Direction (-1 or 1)
     */
    navigate(direction) {
        const newIndex = this.currentIndex + direction;
        if (newIndex >= 0 && newIndex < this.images.length) {
            this.goTo(newIndex);
        }
    }

    /**
     * Go to specific image
     * @param {number} index - Image index
     */
    goTo(index) {
        this.currentIndex = index;
        
        // Update image
        const img = this.modal.querySelector('.gallery-image');
        img.src = this.images[index];

        // Update title
        this.setContent('.modal-title', `Image ${index + 1} of ${this.images.length}`);

        // Update thumbnails
        this.modal.querySelectorAll('.gallery-thumb').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
    }
}

// Global modal instances
const propertyModal = new PropertyModal();
const confirmModal = new ConfirmModal();
const alertModal = new AlertModal();
const galleryModal = new GalleryModal();

/**
 * Global function to open property modal
 * @param {number} propertyId - Property ID
 */
function openPropertyModal(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    if (property) {
        propertyModal.openWithProperty(property);
    }
}

/**
 * Toggle favorite from modal
 * @param {number} propertyId - Property ID
 */
function toggleFavoriteFromModal(propertyId) {
    toggleFavorite(propertyId);
    const btn = document.getElementById('modal-favorite-btn');
    if (btn) {
        const isFavorite = checkFavorite(propertyId);
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            ${isFavorite ? 'Saved' : 'Save'}
        `;
    }
}

/**
 * Schedule viewing modal
 * @param {number} propertyId - Property ID
 */
function scheduleViewing(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    if (!property) return;

    const modal = new Modal();
    modal.create({
        title: 'Schedule Viewing',
        body: `
            <form id="viewing-form" class="viewing-form">
                <p>Property: <strong>${property.title}</strong></p>
                <div class="form-group">
                    <label for="viewing-name">Your Name</label>
                    <input type="text" id="viewing-name" required class="form-input">
                </div>
                <div class="form-group">
                    <label for="viewing-email">Email</label>
                    <input type="email" id="viewing-email" required class="form-input">
                </div>
                <div class="form-group">
                    <label for="viewing-phone">Phone</label>
                    <input type="tel" id="viewing-phone" required class="form-input">
                </div>
                <div class="form-group">
                    <label for="viewing-date">Preferred Date</label>
                    <input type="date" id="viewing-date" required class="form-input" min="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="form-group">
                    <label for="viewing-time">Preferred Time</label>
                    <select id="viewing-time" required class="form-input">
                        <option value="">Select Time</option>
                        <option value="09:00">9:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="viewing-message">Message (Optional)</label>
                    <textarea id="viewing-message" class="form-input" rows="3"></textarea>
                </div>
            </form>
        `,
        confirmText: 'Submit Request'
    });

    modal.on('onConfirm', async () => {
        const form = document.getElementById('viewing-form');
        if (form.checkValidity()) {
            const data = {
                propertyId: propertyId,
                name: document.getElementById('viewing-name').value,
                email: document.getElementById('viewing-email').value,
                phone: document.getElementById('viewing-phone').value,
                date: document.getElementById('viewing-date').value,
                time: document.getElementById('viewing-time').value,
                message: document.getElementById('viewing-message').value
            };

            try {
                await ViewingAPI.schedule(data);
                modal.close();
                alertModal.alert({
                    type: 'success',
                    title: 'Request Submitted',
                    message: 'Your viewing request has been submitted. We will contact you shortly to confirm.'
                });
            } catch (error) {
                alertModal.alert({
                    type: 'error',
                    title: 'Error',
                    message: 'Failed to submit viewing request. Please try again.'
                });
            }
        } else {
            form.reportValidity();
        }
    });

    modal.open();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        Modal, 
        PropertyModal, 
        ConfirmModal, 
        AlertModal, 
        GalleryModal,
        openPropertyModal,
        scheduleViewing
    };
}
