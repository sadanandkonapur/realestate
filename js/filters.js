/* ============================================
   FILTERS.JS - Advanced Property Filtering Module
   Professional Filter Logic (Industry Standard)
   ============================================ */

/**
 * Filter Configuration
 * Centralized filter settings
 */
const FILTER_CONFIG = {
    debounceDelay: 300,
    animationDuration: 300,
    defaultSortBy: 'newest',
    defaultView: 'grid',
    priceRanges: [
        { label: 'Any Price', min: 0, max: Infinity },
        { label: 'Under ₹50 Lakh', min: 0, max: 5000000 },
        { label: '₹50 Lakh - ₹1 Cr', min: 5000000, max: 10000000 },
        { label: '₹1 Cr - ₹2 Cr', min: 10000000, max: 20000000 },
        { label: '₹2 Cr - ₹5 Cr', min: 20000000, max: 50000000 },
        { label: '₹5 Cr+', min: 50000000, max: Infinity }
    ],
    areaRanges: [
        { label: 'Any Area', min: 0, max: Infinity },
        { label: 'Under 1000 sq.ft', min: 0, max: 1000 },
        { label: '1000 - 2000 sq.ft', min: 1000, max: 2000 },
        { label: '2000 - 3000 sq.ft', min: 2000, max: 3000 },
        { label: '3000 - 5000 sq.ft', min: 3000, max: 5000 },
        { label: '5000+ sq.ft', min: 5000, max: Infinity }
    ]
};

/**
 * PropertyFilter Class
 * Handles all property filtering logic
 */
class PropertyFilter {
    constructor(properties = []) {
        this.originalProperties = properties;
        this.filteredProperties = [...properties];
        this.activeFilters = {};
        this.sortBy = FILTER_CONFIG.defaultSortBy;
        this.searchQuery = '';
        this.callbacks = {
            onFilter: null,
            onSort: null,
            onSearch: null
        };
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
    }

    /**
     * Update the properties data source
     * @param {Array} properties - New properties array
     */
    setProperties(properties) {
        this.originalProperties = properties;
        this.applyAllFilters();
    }

    /**
     * Apply a single filter
     * @param {string} filterName - Filter identifier
     * @param {any} value - Filter value
     */
    setFilter(filterName, value) {
        if (value === null || value === undefined || value === '' || value === 'all') {
            delete this.activeFilters[filterName];
        } else {
            this.activeFilters[filterName] = value;
        }
        this.applyAllFilters();
    }

    /**
     * Apply multiple filters at once
     * @param {Object} filters - Object containing filter key-value pairs
     */
    setFilters(filters) {
        Object.keys(filters).forEach(key => {
            const value = filters[key];
            if (value === null || value === undefined || value === '' || value === 'all') {
                delete this.activeFilters[key];
            } else {
                this.activeFilters[key] = value;
            }
        });
        this.applyAllFilters();
    }

    /**
     * Clear a specific filter
     * @param {string} filterName - Filter to clear
     */
    clearFilter(filterName) {
        delete this.activeFilters[filterName];
        this.applyAllFilters();
    }

    /**
     * Clear all filters
     */
    clearAllFilters() {
        this.activeFilters = {};
        this.searchQuery = '';
        this.sortBy = FILTER_CONFIG.defaultSortBy;
        this.applyAllFilters();
    }

    /**
     * Set search query
     * @param {string} query - Search string
     */
    search(query) {
        this.searchQuery = query.toLowerCase().trim();
        this.applyAllFilters();
        if (this.callbacks.onSearch) {
            this.callbacks.onSearch(this.filteredProperties, query);
        }
    }

    /**
     * Set sort order
     * @param {string} sortBy - Sort field
     */
    sort(sortBy) {
        this.sortBy = sortBy;
        this.applyAllFilters();
        if (this.callbacks.onSort) {
            this.callbacks.onSort(this.filteredProperties, sortBy);
        }
    }

    /**
     * Apply all active filters, search, and sort
     */
    applyAllFilters() {
        let results = [...this.originalProperties];

        // Apply search query
        if (this.searchQuery) {
            results = this.applySearch(results);
        }

        // Apply each active filter
        Object.keys(this.activeFilters).forEach(filterName => {
            results = this.applyFilter(results, filterName, this.activeFilters[filterName]);
        });

        // Apply sorting
        results = this.applySorting(results);

        this.filteredProperties = results;

        // Trigger callback
        if (this.callbacks.onFilter) {
            this.callbacks.onFilter(results, this.activeFilters);
        }

        return results;
    }

    /**
     * Apply search to results
     * @param {Array} properties - Properties to search
     * @returns {Array} - Filtered properties
     */
    applySearch(properties) {
        const query = this.searchQuery;
        return properties.filter(property => {
            const searchableFields = [
                property.title,
                property.location,
                property.description,
                property.type,
                property.city,
                property.state
            ].filter(Boolean).join(' ').toLowerCase();

            return searchableFields.includes(query);
        });
    }

    /**
     * Apply a specific filter to results
     * @param {Array} properties - Properties to filter
     * @param {string} filterName - Filter type
     * @param {any} value - Filter value
     * @returns {Array} - Filtered properties
     */
    applyFilter(properties, filterName, value) {
        switch (filterName) {
            case 'type':
                return properties.filter(p => p.type === value);

            case 'priceMin':
                return properties.filter(p => p.price >= value);

            case 'priceMax':
                return properties.filter(p => p.price <= value);

            case 'priceRange':
                return properties.filter(p => p.price >= value.min && p.price <= value.max);

            case 'beds':
                return properties.filter(p => p.beds >= parseInt(value));

            case 'bedsExact':
                return properties.filter(p => p.beds === parseInt(value));

            case 'baths':
                return properties.filter(p => p.baths >= parseInt(value));

            case 'bathsExact':
                return properties.filter(p => p.baths === parseInt(value));

            case 'sqftMin':
                return properties.filter(p => p.sqft >= parseInt(value));

            case 'sqftMax':
                return properties.filter(p => p.sqft <= parseInt(value));

            case 'areaRange':
                return properties.filter(p => p.sqft >= value.min && p.sqft <= value.max);

            case 'location':
            case 'city':
                return properties.filter(p => 
                    p.location.toLowerCase().includes(value.toLowerCase()) ||
                    (p.city && p.city.toLowerCase().includes(value.toLowerCase()))
                );

            case 'state':
                return properties.filter(p => 
                    p.state && p.state.toLowerCase() === value.toLowerCase()
                );

            case 'amenities':
                return properties.filter(p => {
                    if (!p.features) return false;
                    const amenities = Array.isArray(value) ? value : [value];
                    return amenities.every(amenity => 
                        p.features.some(f => f.toLowerCase().includes(amenity.toLowerCase()))
                    );
                });

            case 'badge':
                return properties.filter(p => p.badge === value);

            case 'featured':
                return properties.filter(p => p.badge === 'Featured' || p.badge === 'Premium');

            case 'newListing':
                return properties.filter(p => p.badge === 'New');

            case 'furnished':
                return properties.filter(p => p.furnished === true);

            case 'parking':
                return properties.filter(p => p.parking && p.parking > 0);

            case 'yearBuiltMin':
                return properties.filter(p => p.yearBuilt && p.yearBuilt >= value);

            case 'yearBuiltMax':
                return properties.filter(p => p.yearBuilt && p.yearBuilt <= value);

            default:
                return properties;
        }
    }

    /**
     * Apply sorting to results
     * @param {Array} properties - Properties to sort
     * @returns {Array} - Sorted properties
     */
    applySorting(properties) {
        const sorted = [...properties];

        switch (this.sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);

            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);

            case 'newest':
                return sorted.sort((a, b) => (b.id || 0) - (a.id || 0));

            case 'oldest':
                return sorted.sort((a, b) => (a.id || 0) - (b.id || 0));

            case 'beds-high':
                return sorted.sort((a, b) => b.beds - a.beds);

            case 'beds-low':
                return sorted.sort((a, b) => a.beds - b.beds);

            case 'sqft-high':
                return sorted.sort((a, b) => b.sqft - a.sqft);

            case 'sqft-low':
                return sorted.sort((a, b) => a.sqft - b.sqft);

            case 'name-asc':
                return sorted.sort((a, b) => a.title.localeCompare(b.title));

            case 'name-desc':
                return sorted.sort((a, b) => b.title.localeCompare(a.title));

            case 'location':
                return sorted.sort((a, b) => a.location.localeCompare(b.location));

            default:
                return sorted;
        }
    }

    /**
     * Get current filter state
     * @returns {Object} - Active filters and options
     */
    getState() {
        return {
            activeFilters: { ...this.activeFilters },
            sortBy: this.sortBy,
            searchQuery: this.searchQuery,
            totalResults: this.filteredProperties.length,
            totalProperties: this.originalProperties.length
        };
    }

    /**
     * Get filtered results
     * @returns {Array} - Filtered properties
     */
    getResults() {
        return this.filteredProperties;
    }

    /**
     * Get count of active filters
     * @returns {number} - Number of active filters
     */
    getActiveFilterCount() {
        return Object.keys(this.activeFilters).length + (this.searchQuery ? 1 : 0);
    }

    /**
     * Check if any filters are active
     * @returns {boolean} - True if filters active
     */
    hasActiveFilters() {
        return this.getActiveFilterCount() > 0;
    }
}

/**
 * FilterUI Class
 * Handles filter UI interactions
 */
class FilterUI {
    constructor(filterInstance, containerSelector) {
        this.filter = filterInstance;
        this.container = document.querySelector(containerSelector);
        this.debounceTimers = {};
        this.init();
    }

    /**
     * Initialize filter UI
     */
    init() {
        this.bindEvents();
        this.updateActiveFilterIndicators();
    }

    /**
     * Bind filter UI events
     */
    bindEvents() {
        // Type filter buttons
        document.querySelectorAll('[data-filter-type]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = e.currentTarget.dataset.filterType;
                this.setActiveButton(e.currentTarget, '[data-filter-type]');
                this.filter.setFilter('type', type);
            });
        });

        // Sort select
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.filter.sort(e.target.value);
            });
        }

        // Search input with debounce
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.debounce('search', () => {
                    this.filter.search(e.target.value);
                }, FILTER_CONFIG.debounceDelay);
            });
        }

        // Price range inputs
        const minPriceInput = document.getElementById('min-price');
        const maxPriceInput = document.getElementById('max-price');
        if (minPriceInput) {
            minPriceInput.addEventListener('change', (e) => {
                this.filter.setFilter('priceMin', parseFloat(e.target.value) || null);
            });
        }
        if (maxPriceInput) {
            maxPriceInput.addEventListener('change', (e) => {
                this.filter.setFilter('priceMax', parseFloat(e.target.value) || null);
            });
        }

        // Beds filter
        document.querySelectorAll('[data-filter-beds]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const beds = e.currentTarget.dataset.filterBeds;
                this.setActiveButton(e.currentTarget, '[data-filter-beds]');
                this.filter.setFilter('beds', beds === 'any' ? null : parseInt(beds));
            });
        });

        // Baths filter
        document.querySelectorAll('[data-filter-baths]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const baths = e.currentTarget.dataset.filterBaths;
                this.setActiveButton(e.currentTarget, '[data-filter-baths]');
                this.filter.setFilter('baths', baths === 'any' ? null : parseInt(baths));
            });
        });

        // Clear filters button
        const clearBtn = document.getElementById('clear-filters');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearAllFilters();
            });
        }

        // Location select
        const locationSelect = document.getElementById('location-select');
        if (locationSelect) {
            locationSelect.addEventListener('change', (e) => {
                this.filter.setFilter('location', e.target.value);
            });
        }
    }

    /**
     * Set active state on filter button
     * @param {Element} activeBtn - Button to activate
     * @param {string} groupSelector - Selector for button group
     */
    setActiveButton(activeBtn, groupSelector) {
        document.querySelectorAll(groupSelector).forEach(btn => {
            btn.classList.remove('active', 'btn-primary');
            btn.classList.add('btn-outline');
        });
        activeBtn.classList.add('active', 'btn-primary');
        activeBtn.classList.remove('btn-outline');
    }

    /**
     * Debounce function calls
     * @param {string} key - Debounce identifier
     * @param {Function} fn - Function to debounce
     * @param {number} delay - Delay in ms
     */
    debounce(key, fn, delay) {
        if (this.debounceTimers[key]) {
            clearTimeout(this.debounceTimers[key]);
        }
        this.debounceTimers[key] = setTimeout(fn, delay);
    }

    /**
     * Update filter indicator badges
     */
    updateActiveFilterIndicators() {
        const count = this.filter.getActiveFilterCount();
        const indicator = document.getElementById('filter-count');
        if (indicator) {
            indicator.textContent = count;
            indicator.style.display = count > 0 ? 'inline-flex' : 'none';
        }
    }

    /**
     * Clear all filters and reset UI
     */
    clearAllFilters() {
        this.filter.clearAllFilters();

        // Reset UI elements
        document.querySelectorAll('[data-filter-type]').forEach((btn, index) => {
            btn.classList.toggle('active', index === 0);
            btn.classList.toggle('btn-primary', index === 0);
            btn.classList.toggle('btn-outline', index !== 0);
        });

        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.value = '';

        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) sortSelect.value = FILTER_CONFIG.defaultSortBy;

        const minPriceInput = document.getElementById('min-price');
        if (minPriceInput) minPriceInput.value = '';

        const maxPriceInput = document.getElementById('max-price');
        if (maxPriceInput) maxPriceInput.value = '';

        this.updateActiveFilterIndicators();
    }

    /**
     * Populate location dropdown with unique locations
     * @param {Array} properties - Properties array
     */
    populateLocations(properties) {
        const locationSelect = document.getElementById('location-select');
        if (!locationSelect) return;

        const locations = [...new Set(properties.map(p => p.city || p.location.split(',')[0]))];
        locations.sort();

        locationSelect.innerHTML = '<option value="">All Locations</option>';
        locations.forEach(loc => {
            const option = document.createElement('option');
            option.value = loc;
            option.textContent = loc;
            locationSelect.appendChild(option);
        });
    }
}

/**
 * Quick Filter Functions
 * Utility functions for common filtering operations
 */
const QuickFilters = {
    /**
     * Filter for luxury properties
     * @param {Array} properties - Properties array
     * @returns {Array} - Luxury properties
     */
    luxury(properties) {
        return properties.filter(p => p.price >= 50000000 || p.badge === 'Premium');
    },

    /**
     * Filter for affordable properties
     * @param {Array} properties - Properties array
     * @returns {Array} - Affordable properties
     */
    affordable(properties) {
        return properties.filter(p => p.price <= 10000000);
    },

    /**
     * Filter for new listings
     * @param {Array} properties - Properties array
     * @returns {Array} - New listings
     */
    newListings(properties) {
        return properties.filter(p => p.badge === 'New');
    },

    /**
     * Filter by property type
     * @param {Array} properties - Properties array
     * @param {string} type - Property type
     * @returns {Array} - Filtered properties
     */
    byType(properties, type) {
        return properties.filter(p => p.type === type);
    },

    /**
     * Filter by minimum bedrooms
     * @param {Array} properties - Properties array
     * @param {number} minBeds - Minimum beds
     * @returns {Array} - Filtered properties
     */
    byBeds(properties, minBeds) {
        return properties.filter(p => p.beds >= minBeds);
    },

    /**
     * Get property statistics
     * @param {Array} properties - Properties array
     * @returns {Object} - Statistics object
     */
    getStats(properties) {
        if (!properties.length) return null;

        const prices = properties.map(p => p.price);
        const areas = properties.map(p => p.sqft);

        return {
            totalCount: properties.length,
            avgPrice: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
            minPrice: Math.min(...prices),
            maxPrice: Math.max(...prices),
            avgArea: Math.round(areas.reduce((a, b) => a + b, 0) / areas.length),
            byType: properties.reduce((acc, p) => {
                acc[p.type] = (acc[p.type] || 0) + 1;
                return acc;
            }, {})
        };
    }
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PropertyFilter, FilterUI, QuickFilters, FILTER_CONFIG };
}
