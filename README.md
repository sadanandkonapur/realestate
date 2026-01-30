# Premium Real Estate Website 🏠

A modern, professional, and fully interactive real estate website featuring both public listing pages and a comprehensive client dashboard.

## Features

### Public Site (index.html)
- **Hero Section** - Attractive landing page with search functionality
- **Advanced Search & Filters** - Filter properties by type (House, Apartment, Commercial, Luxury)
- **Property Listings** - Browse 12+ featured properties with detailed information
- **Property Details Modal** - Click on any property to view full details, features, and book viewings
- **Favorites System** - Save your favorite properties (stored in browser)
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Contact Section** - Get in touch with the sales team
- **Statistics** - Display impressive metrics

### Client Dashboard (client-dashboard.html)
- **Dashboard Overview** - Quick stats and recent activity
- **Favorites Management** - View and manage saved properties
- **Application Tracking** - Track your property applications
- **Viewing Schedule** - Manage scheduled property viewings
- **User Profile** - Update personal information and preferences
- **Document Management** - Upload important documents
- **Messaging System** - Direct communication with agents
- **Persistent Data** - All data saved in browser using localStorage

## File Structure

```
realestate/
├── index.html              # Public home page
├── client-dashboard.html   # Client portal
├── css/
│   ├── style.css          # Main styles
│   ├── dashboard.css      # Dashboard specific styles
│   └── responsive.css     # Mobile responsive styles
├── js/
│   ├── data.js           # Property data and sample data
│   ├── main.js           # Public site functionality
│   └── dashboard.js      # Dashboard functionality
└── README.md             # This file
```

## How to Use

### 1. **Opening the Website**
- Extract all files to a folder
- Open `index.html` in any modern web browser
- No server required - it's a static website!

### 2. **Browsing Properties**
- Use the search bar to find properties by location, type, or price
- Click filter buttons to view specific property types
- Click "View Details" to see comprehensive property information
- Click the heart button to save properties to favorites

### 3. **Scheduling Viewings**
- In property details modal, click "Schedule Viewing"
- From dashboard, go to "My Favorites" and click "Schedule Viewing"
- Enter your preferred date and time
- Viewing will appear in your "Scheduled Viewings" section

### 4. **Client Portal Access**
- Click "Client Portal" button in the top navigation
- Your data is automatically loaded from your browser
- Navigate using the sidebar menu
- All changes are saved to your browser automatically

### 5. **Dashboard Features**

#### Dashboard Overview
- View your statistics at a glance
- See recent favorites and upcoming viewings

#### My Favorites
- View all saved properties
- Remove properties
- Quick access to schedule viewings

#### My Applications
- Track property applications
- View application status (Pending, Approved, Rejected)

#### Scheduled Viewings
- See all your scheduled viewings
- Reschedule viewings
- Cancel viewings if needed

#### My Profile
- Update personal information
- Set your budget
- Select preferred property type
- Update location preferences

#### Documents
- Upload identification documents
- Upload proof of income
- Upload bank statements

#### Messages
- Send messages to agents
- View message history
- Direct communication channel

## Features & Interactivity

### ✨ Modern UI/UX
- Clean, professional design
- Smooth animations and transitions
- Gradient backgrounds and modern colors
- Intuitive navigation

### 📱 Fully Responsive
- Mobile-first design
- Hamburger menu on mobile
- Touch-friendly buttons
- Optimized for all screen sizes

### 💾 Data Persistence
- Favorites saved in browser
- Client profile information saved
- Viewing schedules stored
- No backend needed

### 🔍 Advanced Search
- Text-based property search
- Filter by property type
- Sort by location and price
- Real-time results

### 📊 Interactive Elements
- Hover effects on cards
- Modal dialogs for details
- Dynamic form handling
- Real-time statistics updates

## Property Types

1. **House** - Single-family homes with yards
2. **Apartment** - Multi-unit residential properties
3. **Commercial** - Office and retail spaces
4. **Luxury** - Premium high-end properties

## Sample Data

The website comes pre-loaded with 12 sample properties including:
- Luxury Modern Apartment ($450,000)
- Modern House with Garden ($580,000)
- Luxury Penthouse Suite ($1,200,000)
- Commercial Office Space ($350,000)
- And more...

## Customization

### Change Company Name/Branding
1. Open `index.html` and `client-dashboard.html`
2. Replace "Premium Real Estate" with your company name
3. Update logo in navbar section

### Update Property Data
1. Edit `js/data.js`
2. Modify the `propertiesData` array with your actual properties
3. Add/remove properties as needed

### Adjust Colors
1. Open `css/style.css`
2. Edit the CSS variables at the top:
```css
:root {
    --primary-color: #1e40af;
    --secondary-color: #0f172a;
    --accent-color: #f59e0b;
}
```

### Add Contact Information
1. Edit the Contact Section in `index.html`
2. Update phone, email, and address

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Tips for Best Experience

1. **Use Latest Browser** - For best performance and compatibility
2. **Clear Browser Cache** - If experiencing issues, clear cache and reload
3. **Bookmark Dashboard** - Save client-dashboard.html as a bookmark
4. **Test on Mobile** - Resize browser or use mobile device to see responsive design
5. **Use Different Data** - Replace sample data with real properties for production use

## Performance

- Fast loading - No external dependencies
- Lightweight CSS & JavaScript
- Optimized images and icons
- Smooth animations
- Mobile optimized

## Notes

- This is a frontend-only demo
- Property images are placeholders (emoji)
- Data is stored locally in browser only
- For production, integrate with a backend database
- Consider adding email notifications and payment processing

## Support & Future Enhancements

Possible enhancements:
- Database integration
- User authentication system
- Email notifications
- Virtual property tours
- Payment processing
- Admin panel for managing properties
- Advanced analytics
- Multi-language support

---

**Created:** 2026
**Version:** 1.0
**Status:** Ready to Use

Enjoy your professional real estate website! 🏠✨
