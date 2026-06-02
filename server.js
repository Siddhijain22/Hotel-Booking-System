import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const BOOKINGS_FILE = path.join(__dirname, 'bookings.json');

// Middleware
app.use(cors());
app.use(express.json());

// 1. Mock Suites Database (Indian Rupees ₹)
const SUITES_DATA = [
    {
        id: "royal-infinity",
        name: "Royal Infinity Suite",
        type: "premium",
        capacity: 2,
        price: 35000,
        icon: "🌊",
        badge: "Most Requested",
        desc: "Perched on the highest cliff edge, featuring complete floor-to-ceiling glass panel facades looking out over the oceanic reef skyline.",
        amenities: ["Infinite Ocean View", "Private Hot Tub", "King Bed", "Champagne Butler"]
    },
    {
        id: "penthouse-exec",
        name: "Penthouse Executive Suite",
        type: "executive",
        capacity: 2,
        price: 28000,
        icon: "🌇",
        badge: "Top Rated",
        desc: "Epitomizes urban resort luxury, boasting private workspace chambers, direct helipad elevator, and a sunset observatory deck.",
        amenities: ["City Skyline View", "Study Chamber", "King Bed", "Espresso Bar"]
    },
    {
        id: "panoramic-coast",
        name: "Panoramic Coastal Villa",
        type: "premium",
        capacity: 4,
        price: 48000,
        icon: "🏖️",
        badge: "Signature",
        desc: "A massive multi-level stone villa, integrating indoor lounge waterfalls, floating outdoor decks, and a private path to the beach.",
        amenities: ["Ocean Access", "Heated Pool", "2 King Beds", "Private Kitchen"]
    },
    {
        id: "serene-oasis",
        name: "Serene Oasis Suite",
        type: "signature",
        capacity: 2,
        price: 18000,
        icon: "🌿",
        badge: "Popular",
        desc: "Embraced by towering redwood forests and thermal hot springs, built with organic cedar wood for ultimate respiratory calm.",
        amenities: ["Forest View", "Hot Spring Bath", "Queen Bed", "Yoga Mats"]
    },
    {
        id: "family-haven",
        name: "Sanctuary Family Suite",
        type: "signature",
        capacity: 4,
        price: 22000,
        icon: "👨‍👩‍👧‍👦",
        badge: "Spacious",
        desc: "Thoughtfully configured double-bedroom quarters, incorporating lounge entertainment hubs and child-safe glass terraces.",
        amenities: ["Garden View", "Lounge Hub", "2 Queen Beds", "Concierge Service"]
    }
];

// Helper to read bookings
function readBookings() {
    try {
        if (!fs.existsSync(BOOKINGS_FILE)) {
            fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([]));
        }
        const data = fs.readFileSync(BOOKINGS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading bookings file:", error);
        return [];
    }
}

// Helper to write bookings
function writeBookings(bookings) {
    try {
        fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
        return true;
    } catch (error) {
        console.error("Error writing to bookings file:", error);
        return false;
    }
}

// --- API Endpoints ---

// Get Room Catalog
app.get('/api/rooms', (req, res) => {
    res.json(SUITES_DATA);
});

// Create Reservation
app.post('/api/bookings', (req, res) => {
    const { name, email, phone, roomId, checkIn, checkOut, guests, addons, totalCost } = req.body;
    
    // Server-side validation
    if (!name || !email || !phone || !roomId || !checkIn || !checkOut || !guests || !totalCost) {
        return res.status(400).json({ error: "Missing required booking details." });
    }
    
    // Find room and validate capacity
    const room = SUITES_DATA.find(r => r.id === roomId);
    if (!room) {
        return res.status(404).json({ error: "Selected room suite does not exist." });
    }
    
    if (parseInt(guests) > room.capacity) {
        return res.status(400).json({ error: `Selected guest count (${guests}) exceeds suite capacity (${room.capacity}).` });
    }
    
    // Generate Confirmation details
    const refNum = `HAVEN-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
        bookingId: refNum,
        name,
        email,
        phone,
        roomName: room.name,
        roomId,
        checkIn,
        checkOut,
        guests,
        addons,
        totalCost,
        createdAt: new Date().toISOString()
    };
    
    // Load database and append
    const bookings = readBookings();
    bookings.push(newBooking);
    
    if (writeBookings(bookings)) {
        res.status(201).json({
            success: true,
            bookingId: refNum,
            roomName: room.name,
            totalCost: totalCost
        });
    } else {
        res.status(500).json({ error: "Database file error. Failed to save reservation." });
    }
});

// Start listening
app.listen(PORT, () => {
    console.log(`[Aura Haven Backend] Server listening at http://localhost:${PORT}`);
});
