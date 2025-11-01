// Real Node.js implementation with MongoDB for Rahul Club API
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { check, validationResult } = require('express-validator');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'rahulclub-secret-key';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rahulclub';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('../'));
app.use(helmet());
app.use(morgan('dev'));

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => {
  console.error('MongoDB connection error:', err);
  // Use in-memory data if MongoDB connection fails
  console.log('Using in-memory data as fallback');
});

// Define Schemas
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  membership: { type: String, default: 'Basic' },
  joinDate: { type: Date, default: Date.now },
  upcomingClasses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Class' }],
  stats: {
    classesAttended: { type: Number, default: 0 },
    totalWorkoutHours: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 }
  }
});

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  trainer: { type: String, required: true },
  time: { type: String, required: true },
  day: { type: String, required: true },
  capacity: { type: Number, required: true },
  available: { type: Number, required: true },
  description: { type: String },
  imageUrl: { type: String }
});

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  bookingDate: { type: Date, default: Date.now }
});

// Create models
const User = mongoose.models.User || mongoose.model('User', userSchema);
const Class = mongoose.models.Class || mongoose.model('Class', classSchema);
const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);

// Fallback data (used if MongoDB connection fails)
let users = [
  {
    _id: '1',
    name: 'Test User',
    email: 'test@example.com',
    password: bcrypt.hashSync('password123', 10),
    membership: 'Basic',
    joinDate: '2023-01-15',
    upcomingClasses: ['1'],
    stats: {
      classesAttended: 12,
      totalWorkoutHours: 18,
      averageRating: 4.5
    }
  }
];

let classes = [
  {
    _id: '1',
    name: 'Yoga Basics',
    trainer: 'Priya Sharma',
    time: '6:00 AM - 7:00 AM',
    day: 'Monday, Wednesday, Friday',
    capacity: 20,
    available: 8,
    description: 'A gentle introduction to yoga poses and breathing techniques',
    imageUrl: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0'
  },
  {
    _id: '2',
    name: 'HIIT Workout',
    trainer: 'Rahul Mehta',
    time: '7:00 PM - 8:00 PM',
    day: 'Tuesday, Thursday',
    capacity: 15,
    available: 5,
    description: 'High-intensity interval training to maximize calorie burn',
    imageUrl: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c'
  },
  {
    _id: '3',
    name: 'Zumba Dance',
    trainer: 'Neha Singh',
    time: '6:00 PM - 7:00 PM',
    day: 'Monday, Wednesday, Friday',
    capacity: 25,
    available: 12,
    description: 'Fun dance workout combining Latin and international music',
    imageUrl: 'https://images.unsplash.com/photo-1533681904393-9ab6eee7e408'
  },
  {
    _id: '4',
    name: 'Strength Training',
    trainer: 'Vikram Khanna',
    time: '8:00 AM - 9:00 AM',
    day: 'Tuesday, Thursday, Saturday',
    capacity: 15,
    available: 3,
    description: 'Build muscle and increase metabolism with weight training',
    imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61'
  }
];

let bookings = [];

// Authentication middleware
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Check if MongoDB is connected
    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(decoded.userId);
      
      if (!user) {
        return res.status(401).json({ message: 'Authentication failed' });
      }
      
      req.user = user;
    } else {
      // Use in-memory data
      const user = users.find(u => u._id === decoded.userId);
      
      if (!user) {
        return res.status(401).json({ message: 'Authentication failed' });
      }
      
      req.user = user;
    }
    
    next();
  } catch (error) {
    res.status(401).json({ message: 'Authentication failed', error: error.message });
  }
};

// Helper function to check MongoDB connection
const isMongoConnected = () => mongoose.connection.readyState === 1;

// Routes

// Get all classes
app.get('/api/classes', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const allClasses = await Class.find();
      res.json(allClasses);
    } else {
      res.json(classes);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get class by ID
app.get('/api/classes/:id', async (req, res) => {
  try {
    const classId = req.params.id;
    
    if (isMongoConnected()) {
      const classItem = await Class.findById(classId);
      
      if (!classItem) {
        return res.status(404).json({ message: 'Class not found' });
      }
      
      res.json(classItem);
    } else {
      const classItem = classes.find(c => c._id === classId);
      
      if (!classItem) {
        return res.status(404).json({ message: 'Class not found' });
      }
      
      res.json(classItem);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login route
app.post('/api/login', [
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password is required').exists()
], async (req, res) => {
  // Validate request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  const { email, password } = req.body;
  
  try {
    let user;
    
    if (isMongoConnected()) {
      user = await User.findOne({ email });
    } else {
      user = users.find(u => u.email === email);
    }
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Check password
    const isMatch = isMongoConnected() 
      ? await bcrypt.compare(password, user.password)
      : await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        membership: user.membership
      },
      token
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Register route
app.post('/api/register', [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password must be at least 6 characters').isLength({ min: 6 })
], async (req, res) => {
  // Validate request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  const { name, email, password } = req.body;
  
  try {
    // Check if user already exists
    let user;
    
    if (isMongoConnected()) {
      user = await User.findOne({ email });
      
      if (user) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }
      
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      
      // Create new user
      user = new User({
        name,
        email,
        password: hashedPassword,
        membership: 'Basic',
        joinDate: new Date(),
        upcomingClasses: [],
        stats: {
          classesAttended: 0,
          totalWorkoutHours: 0,
          averageRating: 0
        }
      });
      
      await user.save();
    } else {
      // Use in-memory data
      user = users.find(u => u.email === email);
      
      if (user) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Create new user
      const newUser = {
        _id: String(users.length + 1),
        name,
        email,
        password: hashedPassword,
        membership: 'Basic',
        joinDate: new Date().toISOString(),
        upcomingClasses: [],
        stats: {
          classesAttended: 0,
          totalWorkoutHours: 0,
          averageRating: 0
        }
      };
      
      users.push(newUser);
    }
    
    res.status(201).json({
      success: true,
      message: 'Registration successful'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user profile
app.get('/api/users/:id', auth, async (req, res) => {
  try {
    const userId = req.params.id;
    
    // Only allow users to access their own profile
    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to access this profile' });
    }
    
    if (isMongoConnected()) {
      const user = await User.findById(userId).select('-password');
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      res.json(user);
    } else {
      const user = users.find(u => u._id === userId);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      // Don't send password in response
      const { password, ...userWithoutPassword } = user;
      
      res.json(userWithoutPassword);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Book a class
app.post('/api/bookings', auth, async (req, res) => {
  try {
    const { classId } = req.body;
    const userId = req.user._id;
    
    if (!classId) {
      return res.status(400).json({ message: 'Class ID is required' });
    }
    
    if (isMongoConnected()) {
      // Find the class
      const classItem = await Class.findById(classId);
      
      if (!classItem) {
        return res.status(404).json({ message: 'Class not found' });
      }
      
      if (classItem.available <= 0) {
        return res.status(400).json({ message: 'Class is fully booked' });
      }
      
      // Check if user already booked this class
      const existingBooking = await Booking.findOne({ userId, classId });
      
      if (existingBooking) {
        return res.status(400).json({ message: 'You have already booked this class' });
      }
      
      // Create booking
      const newBooking = new Booking({
        userId,
        classId
      });
      
      await newBooking.save();
      
      // Update class availability
      classItem.available -= 1;
      await classItem.save();
      
      // Update user's upcoming classes
      const user = await User.findById(userId);
      user.upcomingClasses.push(classId);
      await user.save();
      
      res.status(201).json({
        success: true,
        message: 'Class booked successfully',
        bookingId: newBooking._id
      });
    } else {
      // Use in-memory data
      const classItem = classes.find(c => c._id === classId);
      
      if (!classItem) {
        return res.status(404).json({ message: 'Class not found' });
      }
      
      if (classItem.available <= 0) {
        return res.status(400).json({ message: 'Class is fully booked' });
      }
      
      // Check if user already booked this class
      const existingBooking = bookings.find(b => b.userId === userId && b.classId === classId);
      
      if (existingBooking) {
        return res.status(400).json({ message: 'You have already booked this class' });
      }
      
      // Create booking
      const bookingId = String(bookings.length + 1);
      const newBooking = {
        _id: bookingId,
        userId,
        classId,
        bookingDate: new Date().toISOString()
      };
      
      bookings.push(newBooking);
      
      // Update class availability
      classItem.available -= 1;
      
      // Update user's upcoming classes
      const user = users.find(u => u._id === userId);
      user.upcomingClasses.push(classId);
      
      res.status(201).json({
        success: true,
        message: 'Class booked successfully',
        bookingId: 'BK' + bookingId
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's bookings
app.get('/api/users/:id/bookings', auth, async (req, res) => {
  try {
    const userId = req.params.id;
    
    // Only allow users to access their own bookings
    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to access these bookings' });
    }
    
    if (isMongoConnected()) {
      const userBookings = await Booking.find({ userId }).populate('classId');
      
      const bookingsWithDetails = userBookings.map(booking => ({
        bookingId: booking._id,
        bookingDate: booking.bookingDate,
        class: booking.classId
      }));
      
      res.json(bookingsWithDetails);
    } else {
      // Use in-memory data
      const userBookings = bookings.filter(b => b.userId === userId);
      
      // Get class details for each booking
      const bookingsWithDetails = userBookings.map(booking => {
        const classDetails = classes.find(c => c._id === booking.classId);
        return {
          bookingId: booking._id,
          bookingDate: booking.bookingDate,
          class: classDetails
        };
      });
      
      res.json(bookingsWithDetails);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create .env file if it doesn't exist
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  const envContent = `PORT=3000\nJWT_SECRET=rahulclub-secret-key\nMONGODB_URI=mongodb://localhost:27017/rahulclub`;
  fs.writeFileSync(envPath, envContent);
  console.log('.env file created with default values');
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`MongoDB connection status: ${isMongoConnected() ? 'Connected' : 'Not connected (using in-memory data)'}`);
});