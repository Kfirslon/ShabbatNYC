// JavaScript for Events page - displays event listings

// Sample events data
const events = [
    {
        title: "Washington Heights Friday Night Dinner",
        date: "Friday, January 31, 2025",
        time: "7:00 PM",
        location: "Washington Heights",
        description: "Join us for a Shabbat dinner with good environment. All are welcome!"
    },
    {
        title: "Happy Hour at Chabbad UWS",
        date: "Friday, January 31, 2025",
        time: "8:30 PM",
        location: "Chabbad UWS",
        description: "Happy hour with food, desserts, drinks. Free. Perfect for students and young professionals."
    },
    {
        title: " Shabbat Lunch - Brooklyn",
        date: "Saturday, February 1, 2025",
        time: "12:00 PM",
        location: "Carroll Park Area, Brooklyn",
        description: "Family-friendly Shabbat lunch in Brooklyn. Come alone or with friends and enjoy a relaxed afternoon meal."
    },
    {
        title: "Shabbat Dinner - East Village",
        date: "Friday, February 7, 2025",
        time: "7:30 PM",
        location: "Chabad East Village",
        description: "Shabbat dinner in our apt. Come meet new people. Open to all."
    },
    {
        title: "Israeli Shabbat Night - Chelsea",
        date: "Friday, February 7, 2025",
        time: "8:00 PM",
        location: "Private Home, Chelsea",
        description: "Israeli-style Shabbat dinner with good atmosphere. Great for Israelis and Israel-lovers."
    },
    {
        title: "Shabbat Lunch - Williamsburg",
        date: "Saturday, February 8, 2025",
        time: "12:30 PM",
        location: "Brooklyn Heights apt",
        description: "Shabbat lunch with friends."
    }
];

// Function to display events
function displayEvents() {
    const eventsGrid = document.getElementById('events-grid');
    
    if (!eventsGrid) return;
    
    // Clear any existing content
    eventsGrid.innerHTML = '';
    
    // Create and append event cards
    events.forEach(event => {
        const eventCard = createEventCard(event);
        eventsGrid.appendChild(eventCard);
    });
}

// Function to create an event card element
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    
    card.innerHTML = `
        <h3 class="event-title">${event.title}</h3>
        <div class="event-date">📅 ${event.date}</div>
        <div class="event-time">🕐 ${event.time}</div>
        <div class="event-location">📍 ${event.location}</div>
        <p class="event-description">${event.description}</p>
    `;
    
    return card;
}

// Initialize events display when page loads
document.addEventListener('DOMContentLoaded', displayEvents);
