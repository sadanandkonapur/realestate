// Sample Real Estate Properties Data
const propertiesData = [
    {
        id: 1,
        title: "Luxury Modern Apartment",
        location: "Downtown, City Center",
        price: 450000,
        type: "apartment",
        beds: 3,
        baths: 2,
        sqft: 2200,
        badge: "Featured",
        description: "Beautiful modern apartment in the heart of the city with stunning views, high-end finishes, and premium amenities.",
        features: ["Gym", "Pool", "Concierge", "Smart Home"]
    },
    {
        id: 2,
        title: "Modern House with Garden",
        location: "Suburban Area",
        price: 580000,
        type: "house",
        beds: 4,
        baths: 3,
        sqft: 3500,
        badge: "Hot Deal",
        description: "Spacious family house with beautiful garden, modern kitchen, and perfect for entertaining.",
        features: ["Garden", "Garage", "Patio", "Modern Kitchen"]
    },
    {
        id: 3,
        title: "Luxury Penthouse Suite",
        location: "Premium District",
        price: 1200000,
        type: "luxury",
        beds: 5,
        baths: 4,
        sqft: 5000,
        badge: "Luxury",
        description: "Exclusive penthouse with panoramic city views, private terrace, and world-class amenities.",
        features: ["Rooftop Terrace", "Home Theater", "Wine Cellar", "Private Gym"]
    },
    {
        id: 4,
        title: "Commercial Office Space",
        location: "Business District",
        price: 350000,
        type: "commercial",
        beds: 0,
        baths: 2,
        sqft: 3000,
        badge: "Commercial",
        description: "Prime commercial space perfect for offices, startups, or retail business.",
        features: ["Parking", "High Speed Internet", "Reception Area", "Conference Rooms"]
    },
    {
        id: 5,
        title: "Cozy Studio Apartment",
        location: "Arts District",
        price: 220000,
        type: "apartment",
        beds: 1,
        baths: 1,
        sqft: 600,
        badge: "Budget",
        description: "Perfect starter apartment in trendy area with great restaurants and entertainment.",
        features: ["Modern Amenities", "Close to Transit", "Pet Friendly"]
    },
    {
        id: 6,
        title: "Waterfront Villa",
        location: "Beach Area",
        price: 950000,
        type: "luxury",
        beds: 4,
        baths: 3,
        sqft: 4200,
        badge: "Waterfront",
        description: "Stunning waterfront villa with private beach access and breathtaking ocean views.",
        features: ["Private Beach", "Infinity Pool", "Yacht Dock", "Master Suite"]
    },
    {
        id: 7,
        title: "Historic Victorian House",
        location: "Heritage Street",
        price: 520000,
        type: "house",
        beds: 3,
        baths: 2,
        sqft: 2800,
        badge: "Historic",
        description: "Beautifully restored Victorian home with original features and modern upgrades.",
        features: ["Hardwood Floors", "Fireplace", "Large Porch", "Updated Plumbing"]
    },
    {
        id: 8,
        title: "Modern Office Building",
        location: "Tech Park",
        price: 2500000,
        type: "commercial",
        beds: 0,
        baths: 5,
        sqft: 15000,
        badge: "Commercial",
        description: "State-of-the-art office building with modern facilities and eco-friendly features.",
        features: ["LEED Certified", "Parking Garage", "Cafeteria", "Meeting Rooms"]
    },
    {
        id: 9,
        title: "Spacious Family Home",
        location: "Quiet Neighborhood",
        price: 650000,
        type: "house",
        beds: 5,
        baths: 3,
        sqft: 4000,
        badge: "New Listing",
        description: "Large family home in safe neighborhood with excellent schools and parks nearby.",
        features: ["Large Backyard", "Play Area", "Home Office", "Guest Bedroom"]
    },
    {
        id: 10,
        title: "Trendy Loft",
        location: "Creative Quarter",
        price: 380000,
        type: "apartment",
        beds: 2,
        baths: 1.5,
        sqft: 1400,
        badge: "Popular",
        description: "Industrial-chic loft with exposed brick, high ceilings, and natural light.",
        features: ["High Ceilings", "Exposed Brick", "Large Windows", "Modern Finishes"]
    },
    {
        id: 11,
        title: "Mountain Resort Home",
        location: "Alpine Region",
        price: 825000,
        type: "luxury",
        beds: 4,
        baths: 3.5,
        sqft: 3800,
        badge: "Mountain View",
        description: "Spectacular mountain home with panoramic alpine views and ski-in access.",
        features: ["Mountain Views", "Ski Access", "Hot Tub", "Stone Fireplace"]
    },
    {
        id: 12,
        title: "Urban Corner Retail",
        location: "Main Shopping Street",
        price: 420000,
        type: "commercial",
        beds: 0,
        baths: 1,
        sqft: 2000,
        badge: "Retail",
        description: "Prime retail location with excellent foot traffic and visibility.",
        features: ["High Visibility", "Large Windows", "Prime Location"]
    }
];

// Sample client data for dashboard
const clientData = {
    favorites: [],
    applications: [],
    viewings: [],
    profile: {
        name: "John Doe",
        email: "john@example.com",
        phone: "+1 (555) 123-4567",
        budget: 500000,
        preferredType: "house",
        location: "Downtown"
    },
    messages: []
};
