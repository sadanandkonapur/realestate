/* ============================================
   DATA.JS - Property Data Store
   Real Estate Properties (Indian Market - INR)
   ============================================ */

/**
 * Properties Data Array
 * Contains all property listings with complete details
 * Prices in Indian Rupees (INR)
 */
const propertiesData = [
    {
        id: 1,
        title: "Luxury Villa in Jubilee Hills",
        location: "Jubilee Hills, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 85000000,
        type: "Villa",
        beds: 5,
        baths: 6,
        sqft: 6500,
        badge: "Premium",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        description: "Exquisite luxury villa featuring contemporary architecture, private pool, landscaped garden, and premium finishes throughout. Located in Hyderabad's most prestigious neighborhood.",
        features: ["Swimming Pool", "Home Theatre", "Modular Kitchen", "Servant Quarters", "CCTV Security", "Power Backup", "Landscaped Garden", "Parking for 4 Cars"],
        yearBuilt: 2022,
        furnished: true,
        parking: 4,
        agent: { name: "Rajesh Kumar", phone: "+91 98765 43210", email: "rajesh@realestate.com" }
    },
    {
        id: 2,
        title: "Modern 3BHK in Banjara Hills",
        location: "Banjara Hills, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 18500000,
        type: "Apartment",
        beds: 3,
        baths: 3,
        sqft: 2200,
        badge: "Featured",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"],
        description: "Spacious 3BHK apartment in a premium gated community with world-class amenities. Perfect for families seeking comfort and convenience.",
        features: ["Gym", "Clubhouse", "Children's Play Area", "24/7 Security", "Power Backup", "Covered Parking", "Intercom Facility"],
        yearBuilt: 2021,
        furnished: false,
        parking: 2,
        agent: { name: "Priya Sharma", phone: "+91 98765 12345", email: "priya@realestate.com" }
    },
    {
        id: 3,
        title: "Penthouse in Gachibowli",
        location: "Gachibowli, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 45000000,
        type: "Penthouse",
        beds: 4,
        baths: 5,
        sqft: 4500,
        badge: "New",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
        images: ["https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800"],
        description: "Stunning duplex penthouse with panoramic city views, private terrace, and premium interiors. Located near major IT hubs.",
        features: ["Private Terrace", "Jacuzzi", "Smart Home Automation", "Italian Marble Flooring", "Modular Kitchen", "Private Lift", "360° City View"],
        yearBuilt: 2023,
        furnished: true,
        parking: 3,
        agent: { name: "Vikram Reddy", phone: "+91 99876 54321", email: "vikram@realestate.com" }
    },
    {
        id: 4,
        title: "Affordable 2BHK in Miyapur",
        location: "Miyapur, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 6500000,
        type: "Apartment",
        beds: 2,
        baths: 2,
        sqft: 1150,
        badge: "Hot Deal",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
        images: ["https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"],
        description: "Well-planned 2BHK apartment ideal for first-time buyers. Close to metro station and shopping malls.",
        features: ["Metro Connectivity", "Vastu Compliant", "24/7 Water Supply", "Gated Community", "Children's Park", "Covered Parking"],
        yearBuilt: 2020,
        furnished: false,
        parking: 1,
        agent: { name: "Srinivas Rao", phone: "+91 98123 45678", email: "srinivas@realestate.com" }
    },
    {
        id: 5,
        title: "Sea View Apartment in Vizag",
        location: "Beach Road, Visakhapatnam, Andhra Pradesh",
        city: "Visakhapatnam",
        state: "Andhra Pradesh",
        price: 22000000,
        type: "Apartment",
        beds: 3,
        baths: 3,
        sqft: 2800,
        badge: "Featured",
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
        images: ["https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800"],
        description: "Premium apartment with breathtaking sea views. Wake up to sunrise over the Bay of Bengal every day.",
        features: ["Sea Facing", "Large Balcony", "Premium Fittings", "Swimming Pool", "Gymnasium", "Jogging Track", "Party Hall"],
        yearBuilt: 2022,
        furnished: true,
        parking: 2,
        agent: { name: "Lakshmi Prasad", phone: "+91 98456 78901", email: "lakshmi@realestate.com" }
    },
    {
        id: 6,
        title: "Independent House in Secunderabad",
        location: "Marredpally, Secunderabad, Telangana",
        city: "Secunderabad",
        state: "Telangana",
        price: 32000000,
        type: "House",
        beds: 4,
        baths: 4,
        sqft: 3200,
        badge: "Premium",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"],
        description: "Elegant independent house in a prime location with modern amenities and classic architecture.",
        features: ["Independent Property", "Garden", "Study Room", "Puja Room", "Servant Quarters", "Underground Tank", "Solar Panels"],
        yearBuilt: 2019,
        furnished: false,
        parking: 3,
        agent: { name: "Anand Murthy", phone: "+91 97654 32109", email: "anand@realestate.com" }
    },
    {
        id: 7,
        title: "IT Hub Apartment Kondapur",
        location: "Kondapur, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 9800000,
        type: "Apartment",
        beds: 2,
        baths: 2,
        sqft: 1350,
        badge: "New",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800",
        images: ["https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800"],
        description: "Modern apartment in the heart of IT corridor. Perfect for working professionals with excellent connectivity.",
        features: ["Near IT Parks", "Metro Access", "Gym", "Swimming Pool", "Convenience Store", "ATM", "EV Charging"],
        yearBuilt: 2023,
        furnished: true,
        parking: 1,
        agent: { name: "Kavitha Reddy", phone: "+91 98765 09876", email: "kavitha@realestate.com" }
    },
    {
        id: 8,
        title: "Farm House in Shamshabad",
        location: "Shamshabad, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 125000000,
        type: "Villa",
        beds: 6,
        baths: 7,
        sqft: 12000,
        badge: "Exclusive",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
        images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"],
        description: "Sprawling farmhouse estate near airport with 2 acres of land, organic garden, and luxury amenities.",
        features: ["2 Acre Plot", "Organic Garden", "Horse Stable", "Guest House", "Swimming Pool", "BBQ Area", "Helipad", "Staff Quarters"],
        yearBuilt: 2021,
        furnished: true,
        parking: 10,
        agent: { name: "Suresh Babu", phone: "+91 99887 76655", email: "suresh@realestate.com" }
    },
    {
        id: 9,
        title: "Budget Studio in Kukatpally",
        location: "Kukatpally, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 3500000,
        type: "Apartment",
        beds: 1,
        baths: 1,
        sqft: 650,
        badge: "Hot Deal",
        image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800",
        images: ["https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800"],
        description: "Compact and efficient studio apartment perfect for bachelors or young couples. Great investment opportunity.",
        features: ["Ready to Move", "Lift Access", "24/7 Security", "Water Supply", "Parking", "Near Hospital"],
        yearBuilt: 2020,
        furnished: false,
        parking: 1,
        agent: { name: "Mohammed Ali", phone: "+91 98234 56789", email: "ali@realestate.com" }
    },
    {
        id: 10,
        title: "Heritage Bungalow in Basheerbagh",
        location: "Basheerbagh, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 95000000,
        type: "House",
        beds: 5,
        baths: 5,
        sqft: 5500,
        badge: "Premium",
        image: "https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=800",
        images: ["https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=800"],
        description: "Restored heritage bungalow with Nizam-era architecture. A rare piece of history in prime location.",
        features: ["Heritage Property", "Antique Interiors", "Large Courtyard", "Central Location", "Original Teak Work", "High Ceilings"],
        yearBuilt: 1940,
        furnished: true,
        parking: 4,
        agent: { name: "Farid Ahmed", phone: "+91 99000 11223", email: "farid@realestate.com" }
    },
    {
        id: 11,
        title: "Riverside Villa in Vijayawada",
        location: "Krishna Riverside, Vijayawada, Andhra Pradesh",
        city: "Vijayawada",
        state: "Andhra Pradesh",
        price: 38000000,
        type: "Villa",
        beds: 4,
        baths: 4,
        sqft: 3800,
        badge: "Featured",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
        images: ["https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"],
        description: "Serene villa overlooking Krishna River with private deck and boat access. Perfect weekend getaway.",
        features: ["River View", "Private Boat Deck", "Infinity Pool", "Landscaped Garden", "Outdoor Kitchen", "Fish Pond"],
        yearBuilt: 2022,
        furnished: true,
        parking: 3,
        agent: { name: "Nagaraj Choudhary", phone: "+91 98567 89012", email: "nagaraj@realestate.com" }
    },
    {
        id: 12,
        title: "Commercial Space in Hitech City",
        location: "Hitech City, Hyderabad, Telangana",
        city: "Hyderabad",
        state: "Telangana",
        price: 55000000,
        type: "Commercial",
        beds: 0,
        baths: 4,
        sqft: 5000,
        badge: "Investment",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
        images: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800"],
        description: "Prime commercial office space in IT hub with excellent rental yield potential. Pre-leased to MNC.",
        features: ["Pre-Leased", "High ROI", "Furnished Office", "Conference Rooms", "Cafeteria", "Fire Safety", "100% Power Backup"],
        yearBuilt: 2021,
        furnished: true,
        parking: 20,
        agent: { name: "Ramesh Gupta", phone: "+91 98901 23456", email: "ramesh@realestate.com" }
    }
];

/**
 * Property Types for filtering
 */
const propertyTypes = ['all', 'Villa', 'Apartment', 'House', 'Penthouse', 'Commercial'];

/**
 * Locations for filtering
 */
const locations = [
    { city: 'Hyderabad', state: 'Telangana' },
    { city: 'Visakhapatnam', state: 'Andhra Pradesh' },
    { city: 'Vijayawada', state: 'Andhra Pradesh' },
    { city: 'Secunderabad', state: 'Telangana' }
];

/**
 * Price ranges for filtering (INR)
 */
const priceRanges = [
    { label: 'Under ₹50 Lakh', min: 0, max: 5000000 },
    { label: '₹50 Lakh - ₹1 Cr', min: 5000000, max: 10000000 },
    { label: '₹1 Cr - ₹2 Cr', min: 10000000, max: 20000000 },
    { label: '₹2 Cr - ₹5 Cr', min: 20000000, max: 50000000 },
    { label: '₹5 Cr - ₹10 Cr', min: 50000000, max: 100000000 },
    { label: 'Above ₹10 Cr', min: 100000000, max: Infinity }
];

/**
 * Format price to Indian Rupees
 * @param {number} price - Price in rupees
 * @returns {string} - Formatted price string
 */
function formatPrice(price) {
    if (price >= 10000000) {
        return '₹' + (price / 10000000).toFixed(2) + ' Cr';
    } else if (price >= 100000) {
        return '₹' + (price / 100000).toFixed(2) + ' Lakh';
    } else {
        return '₹' + price.toLocaleString('en-IN');
    }
}

/**
 * Get property by ID
 * @param {number} id - Property ID
 * @returns {Object|null} - Property object or null
 */
function getPropertyById(id) {
    return propertiesData.find(p => p.id === parseInt(id)) || null;
}

/**
 * Check if property is in favorites
 * @param {number} propertyId - Property ID
 * @returns {boolean} - True if favorited
 */
function checkFavorite(propertyId) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    return favorites.includes(propertyId);
}

/**
 * Toggle favorite status
 * @param {number} propertyId - Property ID
 * @returns {boolean} - New favorite status
 */
function toggleFavorite(propertyId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const index = favorites.indexOf(propertyId);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(propertyId);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    return index === -1;
}

/**
 * Get all favorites
 * @returns {Array} - Array of favorite property objects
 */
function getFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    return propertiesData.filter(p => favorites.includes(p.id));
}

/**
 * Statistics Data
 */
const siteStats = {
    totalProperties: propertiesData.length,
    totalCities: new Set(propertiesData.map(p => p.city)).size,
    happyClients: 2500,
    yearsExperience: 15
};

// Sample client data for dashboard
const clientData = {
    favorites: [],
    applications: [],
    viewings: [],
    profile: {
        name: "Guest User",
        email: "guest@example.com",
        phone: "+91 98765 43210",
        budget: 50000000,
        preferredType: "Apartment",
        location: "Hyderabad"
    },
    messages: []
};