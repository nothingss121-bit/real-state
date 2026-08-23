const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const User = require('./models/User');
const Property = require('./models/Property');
const Booking = require('./models/Booking');

// --- NEWSLETTER SCHEMA & MODEL ---
const newsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});
const Newsletter = mongoose.model('Newsletter', newsletterSchema);

const app = express();

app.use(express.json());
app.use(cors());

// Static folder for serving uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Admin Direct Creator / Updater Function
const createAdminDirectly = async () => {
  try {
    const existingAdmin = await User.findOne({ email: "admin@gmail.com" });
    const hashedPassword = await bcrypt.hash("admin123", 10);
    
    if (existingAdmin) {
      existingAdmin.password = hashedPassword;
      existingAdmin.role = "admin";
      await existingAdmin.save();
      console.log("🟢Admin account updated successfully!");
    } else {
      const newAdmin = new User({
        name: "Admin",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin"
      });
      await newAdmin.save();
      console.log("🟢Default Admin created successfully!");
    }
  } catch (err) {
    console.log("Error creating admin:", err);
  }
};

// Default Agent Direct Creator / Updater Function
const createAgentDirectly = async () => {
  try {
    const existingAgent = await User.findOne({ email: "kishapatoriya2007@gmail.com" });
    
    if (existingAgent) {
      existingAgent.password = "kishan";
      existingAgent.role = "agent";
      await existingAgent.save();
      console.log("🟢Agent account updated successfully!");
    } else {
      const newAgent = new User({
        name: "Kishan",
        email: "kishapatoriya2007@gmail.com",
        password: "kishan",
        role: "agent"
      });
      await newAgent.save();
      console.log("🟢Default Agent created successfully!");
    }
  } catch (err) {
    console.log("Error creating agent:", err);
  }
};

// Database Connection & Initializations
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully to RUMH Database');
    createAdminDirectly();
    createAgentDirectly();
  })
  .catch((err) => console.log("DB Connection Error:", err));

// --- AUTH ROUTES ---

// User Registration Route
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email!' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: 'user'
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ error: err.message });
  }
});

// User Login Route
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password!' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password!' });
    }

    res.status(200).json({
      token: user._id,
      role: user.role,
      name: user.name,
      message: 'Login successful'
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- AGENT LOGIN ROUTE ---
app.post('/api/agents/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const agent = await User.findOne({ email });
    
    if (!agent) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    let isMatch = false;
    if (agent.password.startsWith('$2a$') || agent.password.startsWith('$2b$')) {
      isMatch = await bcrypt.compare(password, agent.password);
    } else {
      isMatch = (agent.password === password);
    }

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(200).json({
      success: true,
      token: agent._id || "agent_secure_token_" + Date.now(),
      name: agent.name,
      email: agent.email,
      message: "Agent login successful"
    });
  } catch (err) {
    console.error("Agent login error:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- PROPERTY ROUTES ---

// Get all properties route
app.get('/api/properties', async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.status(200).json(properties);
  } catch (err) {
    console.error("Error fetching properties:", err);
    res.status(500).json({ error: err.message });
  }
});

// Property Creation Route with Strict Admin vs Agent Name Tagging
app.post('/api/properties', upload.array('images', 5), async (req, res) => {
  try {
    const { title, price, location, beds, baths, sqft, description, agentEmail, agentName } = req.body;
    
    const imagePaths = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    // Strict check: Agar email admin ki hai toh hamesha 'Admin' save hoga, warna agent ka naam
    let finalAgentName = 'Admin';
    if (agentEmail && agentEmail !== 'admin@gmail.com' && agentEmail !== 'admin@rumh.com') {
      finalAgentName = agentName || 'Authorized Agent';
    }

    const newProperty = new Property({
      title,
      price,
      location,
      beds,
      baths,
      sqft,
      description,
      agentEmail: agentEmail || 'admin@gmail.com',
      agentName: finalAgentName,
      image: imagePaths[0] || '',
      images: imagePaths
    });

    await newProperty.save();
    res.status(201).json({ message: 'Property created successfully with multiple images', property: newProperty });
  } catch (err) {
    console.error("Error saving property:", err);
    res.status(500).json({ error: err.message });
  }
});

// UPDATE Property Route
app.put('/api/properties/:id', async (req, res) => {
  try {
    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProperty) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json({ message: 'Property updated successfully', property: updatedProperty });
  } catch (err) {
    console.error("Error updating property:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE Property Route
app.delete('/api/properties/:id', async (req, res) => {
  try {
    const deletedProperty = await Property.findByIdAndDelete(req.params.id);
    if (!deletedProperty) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json({ message: 'Property deleted successfully' });
  } catch (err) {
    console.error("Error deleting property:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- BOOKING ROUTES ---

app.post('/api/bookings', async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.status(201).json({ message: 'Viewing booked successfully', booking: newBooking });
  } catch (err) {
    console.error("Error booking viewing:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/bookings/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.status(200).json({ message: 'Booking status updated', booking: updatedBooking });
  } catch (err) {
    console.error("Error updating booking status:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- NEWSLETTER ROUTES ---

app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'This email is already subscribed!' });
    }
    const newSub = new Newsletter({ email });
    await newSub.save();
    res.status(201).json({ message: 'Subscribed successfully!' });
  } catch (err) {
    console.error("Newsletter subscription error:", err);
    res.status(500).json({ message: 'Server error, please try again.' });
  }
});

app.get('/api/newsletter', async (req, res) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    res.status(200).json(subscribers);
  } catch (err) {
    console.error("Error fetching subscribers:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.delete('/api/newsletter/:id', async (req, res) => {
  try {
    await Newsletter.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Subscriber removed successfully' });
  } catch (err) {
    console.error("Error deleting subscriber:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});