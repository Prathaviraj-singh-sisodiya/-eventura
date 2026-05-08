/**
 * Eventura - Backend Server
 * Run: node server.js
 * Requires: npm install express cors
 */

const express = require("express");
const cors = require("cors");
const crypto = require("crypto");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ─── In-Memory Database ───────────────────────────────────────────────────────

let users = [
  {
    id: "u1",
    name: "James Doe",
    email: "james@eventura.com",
    password: "password123", // plain text for demo only
    role: "organizer",
    avatar: "JD",
    bio: "Passionate event organizer based in NYC.",
    createdAt: "2024-01-15",
    verified: true,
  },
  {
    id: "u2",
    name: "Sara Ahmed",
    email: "sara@eventura.com",
    password: "password123",
    role: "attendee",
    avatar: "SA",
    bio: "Event enthusiast who loves discovering new experiences.",
    createdAt: "2025-03-10",
    verified: true,
  },
  {
    id: "u3",
    name: "Admin User",
    email: "admin@eventura.com",
    password: "admin123",
    role: "admin",
    avatar: "AU",
    bio: "Platform administrator.",
    createdAt: "2023-06-01",
    verified: true,
  },
];

let events = [
  {
    id: "e1",
    title: "Neon Nights Music Festival",
    category: "Music",
    description:
      "An electrifying night of live music across 3 stages featuring top DJs and emerging artists. Immersive light shows, food vendors, and an unforgettable atmosphere. Come ready to dance until dawn.",
    venue: "Madison Square Garden",
    city: "New York",
    address: "4 Pennsylvania Plaza, New York, NY 10001",
    date: "2026-06-15",
    time: "20:00",
    endDate: "2026-06-16",
    endTime: "02:00",
    status: "published",
    capacity: 500,
    sold: 420,
    image: "linear-gradient(135deg,#6c5ce7,#a29bfe,#fd79a8)",
    organizerId: "u1",
    tags: ["festival", "music", "nightlife"],
    rating: 4.8,
    reviewCount: 128,
    tickets: [
      { id: "t1", name: "General Admission", price: 75, capacity: 400, sold: 350 },
      { id: "t2", name: "VIP Access", price: 150, capacity: 100, sold: 70 },
    ],
    createdAt: "2026-01-10",
  },
  {
    id: "e2",
    title: "AI Innovation Summit 2026",
    category: "Tech",
    description:
      "A premier gathering of AI researchers, engineers and founders. Keynotes, workshops, and demos on the cutting edge of artificial intelligence. Network with the brightest minds shaping the future.",
    venue: "SF Convention Center",
    city: "San Francisco",
    address: "747 Howard St, San Francisco, CA 94103",
    date: "2026-07-08",
    time: "09:00",
    endDate: "2026-07-09",
    endTime: "18:00",
    status: "published",
    capacity: 400,
    sold: 290,
    image: "linear-gradient(135deg,#00cec9,#0984e3,#6c5ce7)",
    organizerId: "u1",
    tags: ["AI", "tech", "conference"],
    rating: 4.9,
    reviewCount: 87,
    tickets: [
      { id: "t3", name: "Standard Pass", price: 299, capacity: 300, sold: 230 },
      { id: "t4", name: "Premium Pass", price: 599, capacity: 100, sold: 60 },
    ],
    createdAt: "2026-01-20",
  },
  {
    id: "e3",
    title: "Rooftop Sunset Yoga",
    category: "Wellness",
    description:
      "Flow through a gentle yoga sequence as the sun sets over the city skyline. All levels welcome. Mats provided. Breathe, stretch and connect with a mindful community.",
    venue: "The Rooftop, SoHo",
    city: "New York",
    address: "231 W Broadway, New York, NY 10013",
    date: "2026-05-30",
    time: "18:30",
    endDate: "2026-05-30",
    endTime: "20:00",
    status: "published",
    capacity: 50,
    sold: 45,
    image: "linear-gradient(135deg,#fd79a8,#e17055,#fdcb6e)",
    organizerId: "u1",
    tags: ["yoga", "wellness", "outdoor"],
    rating: 4.7,
    reviewCount: 42,
    tickets: [{ id: "t5", name: "General", price: 0, capacity: 50, sold: 45 }],
    createdAt: "2026-02-05",
  },
  {
    id: "e4",
    title: "Craft Beer & Food Festival",
    category: "Food",
    description:
      "Sample 50+ craft beers and gourmet street food from 30 local vendors. Live blues music all day. A celebration of local brewing culture and culinary creativity.",
    venue: "Brooklyn Waterfront Park",
    city: "Brooklyn",
    address: "Brooklyn Bridge Park, Brooklyn, NY 11201",
    date: "2026-08-03",
    time: "12:00",
    endDate: "2026-08-03",
    endTime: "22:00",
    status: "published",
    capacity: 800,
    sold: 320,
    image: "linear-gradient(135deg,#fdcb6e,#e17055,#d63031)",
    organizerId: "u1",
    tags: ["beer", "food", "festival"],
    rating: 4.6,
    reviewCount: 65,
    tickets: [
      { id: "t6", name: "General Entry", price: 45, capacity: 700, sold: 300 },
      { id: "t7", name: "VIP Tasting", price: 90, capacity: 100, sold: 20 },
    ],
    createdAt: "2026-02-18",
  },
  {
    id: "e5",
    title: "Modern Art Gala 2026",
    category: "Art",
    description:
      "An exclusive evening celebrating contemporary artists. Wine, live art installations, and networking with the city's art elite. Dress code: cocktail attire.",
    venue: "Museum of Modern Art",
    city: "New York",
    address: "11 W 53rd St, New York, NY 10019",
    date: "2026-09-12",
    time: "19:00",
    endDate: "2026-09-12",
    endTime: "23:00",
    status: "published",
    capacity: 200,
    sold: 80,
    image: "linear-gradient(135deg,#2d3436,#6c5ce7,#fd79a8)",
    organizerId: "u1",
    tags: ["art", "gala", "networking"],
    rating: 4.9,
    reviewCount: 34,
    tickets: [
      { id: "t8", name: "Standard", price: 120, capacity: 150, sold: 60 },
      { id: "t9", name: "Patron", price: 350, capacity: 50, sold: 20 },
    ],
    createdAt: "2026-03-01",
  },
  {
    id: "e6",
    title: "Startup Pitch Night",
    category: "Business",
    description:
      "10 startups pitch to a panel of top VCs. Network with founders, investors and innovators over drinks. Your next big investment or co-founder could be in the room.",
    venue: "WeWork Midtown",
    city: "New York",
    address: "115 W 18th St, New York, NY 10011",
    date: "2026-06-28",
    time: "18:00",
    endDate: "2026-06-28",
    endTime: "21:00",
    status: "published",
    capacity: 150,
    sold: 110,
    image: "linear-gradient(135deg,#00b894,#00cec9,#0984e3)",
    organizerId: "u1",
    tags: ["startup", "pitch", "networking"],
    rating: 4.7,
    reviewCount: 51,
    tickets: [{ id: "t10", name: "Free Entry", price: 0, capacity: 150, sold: 110 }],
    createdAt: "2026-03-15",
  },
];

let bookings = [
  {
    id: "b1",
    userId: "u1",
    eventId: "e1",
    ticketId: "t1",
    quantity: 2,
    totalPaid: 157.5,
    qrCode: "QR-B1-EVT1",
    status: "confirmed",
    createdAt: "2026-04-20",
  },
  {
    id: "b2",
    userId: "u2",
    eventId: "e2",
    ticketId: "t3",
    quantity: 1,
    totalPaid: 313.95,
    qrCode: "QR-B2-EVT2",
    status: "confirmed",
    createdAt: "2026-04-22",
  },
];

let reviews = [
  {
    id: "r1",
    userId: "u2",
    eventId: "e1",
    rating: 5,
    comment: "Best event I've attended this year! The organization was impeccable.",
    createdAt: "2026-04-21",
  },
  {
    id: "r2",
    userId: "u1",
    eventId: "e2",
    rating: 5,
    comment: "Incredible speakers and networking opportunities.",
    createdAt: "2026-04-23",
  },
];

// Simple token store (in production use JWT)
let sessions = {};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateId(prefix = "id") {
  return prefix + "_" + crypto.randomBytes(6).toString("hex");
}

function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token || !sessions[token]) {
    return res.status(401).json({ error: "Unauthorized. Please sign in." });
  }
  req.user = sessions[token];
  next();
}

function adminOnly(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required." });
  }
  next();
}

// ─── AUTH ROUTES ─────────────────────────────────────────────────────────────

// POST /api/auth/register
app.post("/api/auth/register", (req, res) => {
  const { name, email, password, role = "attendee" } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "Name, email and password are required." });
  if (users.find((u) => u.email === email))
    return res.status(409).json({ error: "Email already registered." });

  const user = {
    id: generateId("u"),
    name,
    email,
    password,
    role,
    avatar: name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2),
    bio: "",
    createdAt: new Date().toISOString().split("T")[0],
    verified: false,
  };
  users.push(user);
  const token = generateToken();
  sessions[token] = { id: user.id, email: user.email, role: user.role };
  const { password: _, ...safeUser } = user;
  res.status(201).json({ token, user: safeUser });
});

// POST /api/auth/login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid email or password." });
  const token = generateToken();
  sessions[token] = { id: user.id, email: user.email, role: user.role };
  const { password: _, ...safeUser } = user;
  res.json({ token, user: safeUser });
});

// POST /api/auth/logout
app.post("/api/auth/logout", authMiddleware, (req, res) => {
  const token = req.headers.authorization?.replace("Bearer ", "");
  delete sessions[token];
  res.json({ message: "Logged out successfully." });
});

// GET /api/auth/me
app.get("/api/auth/me", authMiddleware, (req, res) => {
  const user = users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: "User not found." });
  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

// ─── USER ROUTES ─────────────────────────────────────────────────────────────

// GET /api/users (admin only)
app.get("/api/users", authMiddleware, adminOnly, (req, res) => {
  const safeUsers = users.map(({ password: _, ...u }) => u);
  res.json({ users: safeUsers, total: safeUsers.length });
});

// GET /api/users/:id
app.get("/api/users/:id", authMiddleware, (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: "User not found." });
  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

// PUT /api/users/:id
app.put("/api/users/:id", authMiddleware, (req, res) => {
  if (req.user.id !== req.params.id && req.user.role !== "admin")
    return res.status(403).json({ error: "Cannot edit other users." });
  const idx = users.findIndex((u) => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "User not found." });
  const { password: _, id: __, role: ___, ...updates } = req.body;
  users[idx] = { ...users[idx], ...updates };
  const { password: pw, ...safeUser } = users[idx];
  res.json(safeUser);
});

// ─── EVENT ROUTES ─────────────────────────────────────────────────────────────

// GET /api/events — list with optional filters
app.get("/api/events", (req, res) => {
  let result = [...events];
  const { category, city, search, free, status, organizerId } = req.query;

  if (category) result = result.filter((e) => e.category === category);
  if (city) result = result.filter((e) => e.city.toLowerCase().includes(city.toLowerCase()));
  if (search)
    result = result.filter(
      (e) =>
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.description.toLowerCase().includes(search.toLowerCase()) ||
        e.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    );
  if (free === "true") result = result.filter((e) => e.tickets.every((t) => t.price === 0));
  if (status) result = result.filter((e) => e.status === status);
  if (organizerId) result = result.filter((e) => e.organizerId === organizerId);

  res.json({ events: result, total: result.length });
});

// GET /api/events/:id
app.get("/api/events/:id", (req, res) => {
  const event = events.find((e) => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: "Event not found." });
  const organizer = users.find((u) => u.id === event.organizerId);
  const eventReviews = reviews
    .filter((r) => r.eventId === event.id)
    .map((r) => {
      const user = users.find((u) => u.id === r.userId);
      return { ...r, userName: user?.name || "Anonymous", userAvatar: user?.avatar || "??" };
    });
  res.json({ ...event, organizer: organizer ? { id: organizer.id, name: organizer.name, avatar: organizer.avatar } : null, reviews: eventReviews });
});

// POST /api/events (organizer/admin)
app.post("/api/events", authMiddleware, (req, res) => {
  if (!["organizer", "admin"].includes(req.user.role))
    return res.status(403).json({ error: "Only organizers can create events." });

  const { title, category, description, venue, city, address, date, time, endDate, endTime, capacity, image, tags, tickets, status } = req.body;
  if (!title || !category || !date || !venue)
    return res.status(400).json({ error: "Title, category, venue and date are required." });

  const event = {
    id: generateId("e"),
    title,
    category,
    description: description || "",
    venue,
    city: city || "",
    address: address || "",
    date,
    time: time || "09:00",
    endDate: endDate || date,
    endTime: endTime || "18:00",
    status: status || "draft",
    capacity: parseInt(capacity) || 100,
    sold: 0,
    image: image || "linear-gradient(135deg,#6c5ce7,#a29bfe)",
    organizerId: req.user.id,
    tags: tags || [],
    rating: 0,
    reviewCount: 0,
    tickets: tickets || [{ id: generateId("t"), name: "General Admission", price: 0, capacity: parseInt(capacity) || 100, sold: 0 }],
    createdAt: new Date().toISOString().split("T")[0],
  };
  events.push(event);
  res.status(201).json(event);
});

// PUT /api/events/:id
app.put("/api/events/:id", authMiddleware, (req, res) => {
  const idx = events.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Event not found." });
  if (events[idx].organizerId !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error: "You don't own this event." });
  const { id: _, organizerId: __, ...updates } = req.body;
  events[idx] = { ...events[idx], ...updates };
  res.json(events[idx]);
});

// DELETE /api/events/:id
app.delete("/api/events/:id", authMiddleware, (req, res) => {
  const idx = events.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Event not found." });
  if (events[idx].organizerId !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error: "You don't own this event." });
  events.splice(idx, 1);
  res.json({ message: "Event deleted successfully." });
});

// ─── BOOKING ROUTES ───────────────────────────────────────────────────────────

// POST /api/bookings
app.post("/api/bookings", authMiddleware, (req, res) => {
  const { eventId, ticketId, quantity } = req.body;
  if (!eventId || !ticketId || !quantity)
    return res.status(400).json({ error: "eventId, ticketId and quantity are required." });

  const event = events.find((e) => e.id === eventId);
  if (!event) return res.status(404).json({ error: "Event not found." });

  const ticket = event.tickets.find((t) => t.id === ticketId);
  if (!ticket) return res.status(404).json({ error: "Ticket type not found." });

  const available = ticket.capacity - ticket.sold;
  if (quantity > available)
    return res.status(400).json({ error: `Only ${available} tickets left for this tier.` });

  // Simulate Stripe payment processing
  const subtotal = ticket.price * quantity;
  const fee = Math.round(subtotal * 0.05 * 100) / 100;
  const totalPaid = subtotal + fee;

  ticket.sold += quantity;
  event.sold = event.tickets.reduce((sum, t) => sum + t.sold, 0);

  const booking = {
    id: generateId("b"),
    userId: req.user.id,
    eventId,
    ticketId,
    ticketName: ticket.name,
    eventTitle: event.title,
    eventDate: event.date,
    eventVenue: event.venue,
    quantity,
    subtotal,
    fee,
    totalPaid,
    qrCode: `QR-${generateId("QR").toUpperCase()}`,
    status: "confirmed",
    createdAt: new Date().toISOString().split("T")[0],
  };
  bookings.push(booking);
  res.status(201).json({ booking, message: "Booking confirmed! Check your email for the ticket." });
});

// GET /api/bookings/my — current user's bookings
app.get("/api/bookings/my", authMiddleware, (req, res) => {
  const userBookings = bookings.filter((b) => b.userId === req.user.id);
  res.json({ bookings: userBookings, total: userBookings.length });
});

// GET /api/bookings/event/:eventId — bookings for an event (organizer)
app.get("/api/bookings/event/:eventId", authMiddleware, (req, res) => {
  const event = events.find((e) => e.id === req.params.eventId);
  if (!event) return res.status(404).json({ error: "Event not found." });
  if (event.organizerId !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error: "Access denied." });

  const eventBookings = bookings
    .filter((b) => b.eventId === req.params.eventId)
    .map((b) => {
      const user = users.find((u) => u.id === b.userId);
      return { ...b, userName: user?.name || "Unknown", userEmail: user?.email || "" };
    });
  res.json({ bookings: eventBookings, total: eventBookings.length });
});

// ─── REVIEW ROUTES ────────────────────────────────────────────────────────────

// POST /api/reviews
app.post("/api/reviews", authMiddleware, (req, res) => {
  const { eventId, rating, comment } = req.body;
  if (!eventId || !rating) return res.status(400).json({ error: "eventId and rating are required." });
  if (rating < 1 || rating > 5) return res.status(400).json({ error: "Rating must be 1–5." });

  const hasBooking = bookings.some((b) => b.userId === req.user.id && b.eventId === eventId);
  if (!hasBooking) return res.status(403).json({ error: "You must have attended this event to review it." });

  const existing = reviews.find((r) => r.userId === req.user.id && r.eventId === eventId);
  if (existing) return res.status(409).json({ error: "You have already reviewed this event." });

  const review = {
    id: generateId("r"),
    userId: req.user.id,
    eventId,
    rating: parseInt(rating),
    comment: comment || "",
    createdAt: new Date().toISOString().split("T")[0],
  };
  reviews.push(review);

  // Update event rating
  const eventReviews = reviews.filter((r) => r.eventId === eventId);
  const event = events.find((e) => e.id === eventId);
  if (event) {
    event.rating = Math.round((eventReviews.reduce((s, r) => s + r.rating, 0) / eventReviews.length) * 10) / 10;
    event.reviewCount = eventReviews.length;
  }

  const user = users.find((u) => u.id === req.user.id);
  res.status(201).json({ ...review, userName: user?.name, userAvatar: user?.avatar });
});

// ─── ANALYTICS ROUTES ─────────────────────────────────────────────────────────

// GET /api/analytics/organizer — dashboard stats for logged-in organizer
app.get("/api/analytics/organizer", authMiddleware, (req, res) => {
  const orgEvents = events.filter((e) => e.organizerId === req.user.id);
  const orgEventIds = orgEvents.map((e) => e.id);
  const orgBookings = bookings.filter((b) => orgEventIds.includes(b.eventId));

  const totalRevenue = orgBookings.reduce((s, b) => s + b.totalPaid, 0);
  const totalTickets = orgBookings.reduce((s, b) => s + b.quantity, 0);
  const avgRating =
    orgEvents.length > 0
      ? Math.round((orgEvents.reduce((s, e) => s + (e.rating || 0), 0) / orgEvents.length) * 10) / 10
      : 0;

  const categoryBreakdown = {};
  orgEvents.forEach((e) => {
    categoryBreakdown[e.category] = (categoryBreakdown[e.category] || 0) + e.sold;
  });

  // Last 6 months revenue (mock monthly split)
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const monthlyRevenue = months.map((m, i) => ({
    month: m,
    revenue: Math.round((totalRevenue / 6) * (0.7 + Math.random() * 0.6)),
  }));

  res.json({
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    totalTickets,
    activeEvents: orgEvents.filter((e) => e.status === "published").length,
    avgRating,
    totalAttendees: totalTickets,
    events: orgEvents,
    categoryBreakdown,
    monthlyRevenue,
  });
});

// GET /api/analytics/admin — platform-wide stats
app.get("/api/analytics/admin", authMiddleware, adminOnly, (req, res) => {
  const totalRevenue = bookings.reduce((s, b) => s + b.totalPaid, 0);
  const pendingReports = 14; // mock

  res.json({
    totalUsers: users.length,
    totalEvents: events.length,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    totalTickets: bookings.reduce((s, b) => s + b.quantity, 0),
    pendingReports,
    usersByRole: {
      attendee: users.filter((u) => u.role === "attendee").length,
      organizer: users.filter((u) => u.role === "organizer").length,
      admin: users.filter((u) => u.role === "admin").length,
    },
    eventsByCategory: events.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + 1;
      return acc;
    }, {}),
  });
});

// ─── CATEGORIES & MISC ───────────────────────────────────────────────────────

// GET /api/categories
app.get("/api/categories", (req, res) => {
  const cats = {};
  events.forEach((e) => { cats[e.category] = (cats[e.category] || 0) + 1; });
  res.json(Object.entries(cats).map(([name, count]) => ({ name, count })));
});

// GET /api/health
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString(), version: "1.0.0" });
});

// ─── START ────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n✦ Eventura API running at http://localhost:${PORT}`);
  console.log(`\n📋 Available endpoints:`);
  console.log(`   POST   /api/auth/register`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   GET    /api/auth/me`);
  console.log(`   GET    /api/events`);
  console.log(`   GET    /api/events/:id`);
  console.log(`   POST   /api/events`);
  console.log(`   PUT    /api/events/:id`);
  console.log(`   DELETE /api/events/:id`);
  console.log(`   POST   /api/bookings`);
  console.log(`   GET    /api/bookings/my`);
  console.log(`   GET    /api/analytics/organizer`);
  console.log(`   GET    /api/analytics/admin`);
  console.log(`\n🔑 Test accounts:`);
  console.log(`   Organizer: james@eventura.com / password123`);
  console.log(`   Attendee:  sara@eventura.com  / password123`);
  console.log(`   Admin:     admin@eventura.com / admin123\n`);
});
