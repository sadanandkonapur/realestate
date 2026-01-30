// Dashboard JavaScript
let clientInfo = JSON.parse(localStorage.getItem('clientInfo')) || {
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

let currentSection = 'overview';

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
    setupDashboardListeners();
    updateDashboard();
    setupSectionNavigation();
});

// Load user profile
function loadUserProfile() {
    const userGreeting = document.getElementById('userGreeting');
    const firstName = clientInfo.profile.name.split(' ')[0];
    userGreeting.textContent = `Welcome, ${firstName}!`;
}

// Setup dashboard event listeners
function setupDashboardListeners() {
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('clientInfo');
                window.location.href = 'index.html';
            }
        });
    }

    // Profile form submission
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveProfile();
        });
    }

    // Clear favorites button
    const clearFavoritesBtn = document.getElementById('clearFavoritesBtn');
    if (clearFavoritesBtn) {
        clearFavoritesBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear all favorites?')) {
                clientInfo.favorites = [];
                saveClientInfo();
                updateDashboard();
            }
        });
    }

    // Message form
    const messageForm = document.getElementById('messageForm');
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const messageText = document.getElementById('messageText').value;
            
            const newMessage = {
                id: clientInfo.messages.length + 1,
                sender: 'You',
                text: messageText,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            
            clientInfo.messages.push(newMessage);
            saveClientInfo();
            messageForm.reset();
            displayMessages();
            alert('Message sent to your agent successfully!');
        });
    }
}

// Setup section navigation
function setupSectionNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            if (!this.classList.contains('logout')) {
                const section = this.getAttribute('data-section');
                showSection(section);
            }
        });
    });
}

// Show specific section
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remove active from menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionName);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Activate menu item
    const selectedMenu = document.querySelector(`[data-section="${sectionName}"]`);
    if (selectedMenu) {
        selectedMenu.classList.add('active');
    }

    currentSection = sectionName;

    // Update content based on section
    switch (sectionName) {
        case 'favorites':
            displayFavorites();
            break;
        case 'applications':
            displayApplications();
            break;
        case 'viewings':
            displayViewings();
            break;
        case 'profile':
            loadProfileForm();
            break;
        case 'messages':
            displayMessages();
            break;
    }
}

// Update dashboard overview
function updateDashboard() {
    // Update stat counts
    document.getElementById('favoriteCount').textContent = clientInfo.favorites.length;
    document.getElementById('applicationCount').textContent = clientInfo.applications.length;
    document.getElementById('viewingCount').textContent = clientInfo.viewings.length;
    document.getElementById('budgetDisplay').textContent = 
        clientInfo.profile.budget ? `$${clientInfo.profile.budget.toLocaleString()}` : '--';

    // Display recent favorites
    displayRecentFavorites();

    // Display upcoming viewings
    displayUpcomingViewings();
}

// Display recent favorites
function displayRecentFavorites() {
    const recentFavoritesDiv = document.getElementById('recentFavorites');
    
    if (clientInfo.favorites.length === 0) {
        recentFavoritesDiv.innerHTML = '<p>No favorites yet. Start exploring properties!</p>';
        return;
    }

    const recent = clientInfo.favorites.slice(-3).reverse();
    recentFavoritesDiv.innerHTML = recent.map(propId => {
        const property = propertiesData.find(p => p.id === propId);
        return property ? `
            <div class="property-item">
                <h4>${property.title}</h4>
                <p>📍 ${property.location}</p>
                <p>💰 $${property.price.toLocaleString()}</p>
            </div>
        ` : '';
    }).join('');
}

// Display upcoming viewings
function displayUpcomingViewings() {
    const upcomingViewingsDiv = document.getElementById('upcomingViewings');
    
    if (clientInfo.viewings.length === 0) {
        upcomingViewingsDiv.innerHTML = '<p>No viewings scheduled.</p>';
        return;
    }

    upcomingViewingsDiv.innerHTML = clientInfo.viewings.slice(0, 3).map(viewing => `
        <div class="viewing-item">
            <h4>${viewing.propertyTitle}</h4>
            <p class="viewing-time">📅 ${viewing.date} at ${viewing.time}</p>
            <p>📍 ${viewing.location}</p>
        </div>
    `).join('');
}

// Display favorites
function displayFavorites() {
    const favoritesList = document.getElementById('favoritesList');
    
    if (clientInfo.favorites.length === 0) {
        favoritesList.innerHTML = '<p>No favorites added yet.</p>';
        return;
    }

    favoritesList.innerHTML = clientInfo.favorites.map(propId => {
        const property = propertiesData.find(p => p.id === propId);
        if (!property) return '';

        return `
            <div class="property-card">
                <div class="property-image">🏠</div>
                <div class="property-details">
                    <h3 class="property-title">${property.title}</h3>
                    <p class="property-location">📍 ${property.location}</p>
                    <div class="property-price">$${property.price.toLocaleString()}</div>
                    <div class="property-actions">
                        <button class="btn-view" onclick="schedulePropertyViewing(${property.id})">Schedule Viewing</button>
                        <button class="btn-view" style="background-color: #ef4444;" onclick="removeFavorite(${property.id})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Remove favorite
function removeFavorite(propertyId) {
    clientInfo.favorites = clientInfo.favorites.filter(id => id !== propertyId);
    saveClientInfo();
    displayFavorites();
}

// Schedule viewing from dashboard
function schedulePropertyViewing(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    const date = prompt('Enter preferred date (e.g., 2026-02-15):');
    const time = prompt('Enter preferred time (e.g., 10:00 AM):');

    if (date && time) {
        const viewing = {
            propertyId: propertyId,
            propertyTitle: property.title,
            location: property.location,
            date: date,
            time: time,
            status: 'pending'
        };

        clientInfo.viewings.push(viewing);
        saveClientInfo();
        updateDashboard();
        alert(`Viewing scheduled for ${property.title}`);
    }
}

// Display applications
function displayApplications() {
    const tbody = document.getElementById('applicationsBody');
    
    if (clientInfo.applications.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No applications yet.</td></tr>';
        return;
    }

    tbody.innerHTML = clientInfo.applications.map(app => `
        <tr>
            <td>${app.propertyTitle}</td>
            <td>${app.appliedDate}</td>
            <td><span class="status-badge status-${app.status.toLowerCase()}">${app.status}</span></td>
            <td>
                <button class="btn-view" onclick="viewApplicationDetails(${app.id})">View</button>
            </td>
        </tr>
    `).join('');
}

// Display viewings
function displayViewings() {
    const viewingsList = document.getElementById('viewingsList');
    
    if (clientInfo.viewings.length === 0) {
        viewingsList.innerHTML = '<p>No viewings scheduled yet.</p>';
        return;
    }

    viewingsList.innerHTML = clientInfo.viewings.map(viewing => `
        <div class="viewing-card">
            <h4>${viewing.propertyTitle}</h4>
            <div class="viewing-details">
                <p>📍 ${viewing.location}</p>
                <p class="viewing-time">📅 ${viewing.date} at ${viewing.time}</p>
                <p>Status: <strong>${viewing.status}</strong></p>
            </div>
            <div class="viewing-actions">
                <button class="btn-view" onclick="rescheduleViewing(${clientInfo.viewings.indexOf(viewing)})">Reschedule</button>
                <button class="btn-view" style="background-color: #ef4444;" onclick="cancelViewing(${clientInfo.viewings.indexOf(viewing)})">Cancel</button>
            </div>
        </div>
    `).join('');
}

// Reschedule viewing
function rescheduleViewing(index) {
    const newDate = prompt('Enter new date:', clientInfo.viewings[index].date);
    if (newDate) {
        clientInfo.viewings[index].date = newDate;
        saveClientInfo();
        displayViewings();
        alert('Viewing rescheduled successfully!');
    }
}

// Cancel viewing
function cancelViewing(index) {
    if (confirm('Are you sure you want to cancel this viewing?')) {
        clientInfo.viewings.splice(index, 1);
        saveClientInfo();
        displayViewings();
        updateDashboard();
        alert('Viewing cancelled.');
    }
}

// Load profile form
function loadProfileForm() {
    document.getElementById('profileName').value = clientInfo.profile.name;
    document.getElementById('profileEmail').value = clientInfo.profile.email;
    document.getElementById('profilePhone').value = clientInfo.profile.phone;
    document.getElementById('profileBudget').value = clientInfo.profile.budget;
    document.getElementById('profileType').value = clientInfo.profile.preferredType;
    document.getElementById('profileLocation').value = clientInfo.profile.location;
}

// Save profile
function saveProfile() {
    clientInfo.profile.name = document.getElementById('profileName').value;
    clientInfo.profile.email = document.getElementById('profileEmail').value;
    clientInfo.profile.phone = document.getElementById('profilePhone').value;
    clientInfo.profile.budget = parseInt(document.getElementById('profileBudget').value) || 0;
    clientInfo.profile.preferredType = document.getElementById('profileType').value;
    clientInfo.profile.location = document.getElementById('profileLocation').value;

    saveClientInfo();
    loadUserProfile();
    alert('Profile updated successfully!');
}

// Display messages
function displayMessages() {
    const messagesList = document.getElementById('messagesList');
    
    if (clientInfo.messages.length === 0) {
        messagesList.innerHTML = '<p>No messages yet. Send a message to your agent!</p>';
        return;
    }

    messagesList.innerHTML = clientInfo.messages.map((msg, index) => `
        <div class="message-item">
            <h4>${msg.sender}</h4>
            <p>${msg.text}</p>
            <div class="date">${msg.date} ${msg.time}</div>
        </div>
    `).join('');

    // Scroll to bottom
    messagesList.scrollTop = messagesList.scrollHeight;
}

// View application details
function viewApplicationDetails(appId) {
    const app = clientInfo.applications.find(a => a.id === appId);
    if (app) {
        alert(`Application for: ${app.propertyTitle}\nStatus: ${app.status}\nApplied: ${app.appliedDate}`);
    }
}

// Save client info to localStorage
function saveClientInfo() {
    localStorage.setItem('clientInfo', JSON.stringify(clientInfo));
}

// Add favorites from favorites list
function addFavoriteFromList(propertyId) {
    if (!clientInfo.favorites.includes(propertyId)) {
        clientInfo.favorites.push(propertyId);
        saveClientInfo();
        
        const application = {
            id: clientInfo.applications.length + 1,
            propertyId: propertyId,
            propertyTitle: propertiesData.find(p => p.id === propertyId).title,
            appliedDate: new Date().toLocaleDateString(),
            status: 'Pending'
        };
        
        clientInfo.applications.push(application);
        saveClientInfo();
        alert('Property added to favorites and application started!');
    }
}
