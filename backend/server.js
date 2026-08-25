const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const User = require('./models/User');
const Agent = require('./models/Agent'); // Dedicated Agent Model
const Property = require('./models/Property');
const Booking = require('./models/Booking');

const app = express();
app.use(express.json());
app.use(cors());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

// Admin Creator (Stores ONLY in users collection)
const createAdminDirectly = async () => {
  try {
    const existingAdmin = await User.findOne({ email: "admin@gmail.com" });
    const hashedPassword = await bcrypt.hash("admin123", 10);
    
    if (existingAdmin) {
      existingAdmin.password = hashedPassword;
      existingAdmin.role = "admin";
      await existingAdmin.save();
    } else {
      const newAdmin = new User({
        name: "Admin",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin"
      });
      await newAdmin.save();
    }
  } catch (err) {
    console.log("Error creating admin:", err);
  }
};

// Agent Creator (Stores ONLY in agents collection)
const createAgentDirectly = async () => {
  try {
    const existingAgent = await Agent.findOne({ email: "kishapatoriya2007@gmail.com" });
    const hashedPassword = await bcrypt.hash("kishan", 10);
    
    if (existingAgent) {
      existingAgent.password = hashedPassword;
      await existingAgent.save();
    } else {
      const newAgent = new Agent({
        name: "Kishan",
        email: "kishapatoriya2007@gmail.com",
        password: hashedPassword,
        role: "agent"
      });
      await newAgent.save();
    }
  } catch (err) {
    console.log("Error creating default agent:", err);
  }
};

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');
    createAdminDirectly();
    createAgentDirectly();
  })
  .catch((err) => console.log("DB Connection Error:", err));

// --- AUTH ROUTES ---

// User Registration Route
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists!' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ 
      name, 
      email, 
      phone: phone || '', 
      password: hashedPassword, 
      role: 'user' 
    });
    
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// User & Admin Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials!' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials!' });

    // Send name, email, role, and phone number in the login response
    res.status(200).json({ 
      token: user._id, 
      role: user.role, 
      name: user.name,
      email: user.email,
      phone: user.phone || ''
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- AGENT AUTH ROUTES ---

// New Agent Registration Endpoint (Stores in 'agents' collection)
app.post('/api/agents/register', async (req, res) => {
  try {
    const { name, email, password, phone, designation } = req.body;
    const existingAgent = await Agent.findOne({ email });
    if (existingAgent) return res.status(400).json({ message: 'Agent already registered with this email!' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAgent = new Agent({
      name,
      email,
      password: hashedPassword,
      phone: phone || '+91 98765 43210',
      designation: designation || 'Senior Luxury Specialist'
    });

    await newAgent.save();
    res.status(201).json({ message: 'Agent account created successfully! Please login.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agent Login Route (Checks 'agents' collection)
app.post('/api/agents/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const agent = await Agent.findOne({ email });
    if (!agent) return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, agent.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    res.status(200).json({
      success: true,
      token: agent._id,
      name: agent.name,
      email: agent.email,
      role: 'agent'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Property & Booking Routes Remain standard
app.get('/api/properties', async (req, res) => {
  const properties = await Property.find().sort({ createdAt: -1 });
  res.status(200).json(properties);
});

app.post('/api/properties', upload.array('images', 5), async (req, res) => {
  const { title, price, location, beds, baths, sqft, description, agentEmail, agentName } = req.body;
  const imagePaths = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

  const newProperty = new Property({
    title, price, location, beds, baths, sqft, description,
    agentEmail: agentEmail || 'admin@gmail.com',
    agentName: agentName || 'Admin',
    image: imagePaths[0] || '',
    images: imagePaths
  });
  await newProperty.save();
  res.status(201).json({ message: 'Property created successfully', property: newProperty });
});

app.delete('/api/properties/:id', async (req, res) => {
  await Property.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: 'Property deleted' });
});

app.post('/api/bookings', async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.status(201).json({ message: 'Booked successfully', booking });
});

app.get('/api/bookings', async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 });
  res.status(200).json(bookings);
});
// --- GET ALL AGENTS ---
app.get('/api/agents', async (req, res) => {
  try {
    const agents = await Agent.find().sort({ createdAt: -1 });
    res.status(200).json(agents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- DELETE AGENT BY ID ---
app.delete('/api/agents/:id', async (req, res) => {
  try {
    await Agent.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Agent deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Register Agent with designation support
app.post('/api/agents/register', async (req, res) => {
  try {
    const { name, email, password, phone, designation } = req.body;
    const existingAgent = await Agent.findOne({ email });
    if (existingAgent) return res.status(400).json({ message: 'Agent already registered!' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAgent = new Agent({
      name,
      email,
      password: hashedPassword,
      phone: phone || '+91 98765 43210',
      designation: designation || 'Senior Luxury Specialist'
    });

    await newAgent.save();
    res.status(201).json({ message: 'Agent account created successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Agent Details (Profile update)
app.put('/api/agents/:id', async (req, res) => {
  try {
    const updatedAgent = await Agent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedAgent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// PUT Endpoint: Update Booking Status (e.g. 'Confirmed')
app.put('/api/bookings/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.status(200).json({ message: 'Booking status updated successfully', booking: updatedBooking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE Endpoint: Remove Booking Completely when Cancelled
app.delete('/api/bookings/:id', async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Booking deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));