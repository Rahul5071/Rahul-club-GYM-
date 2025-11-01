// API integration for Rahul Club website

// Using mock data instead of actual API calls
const API_BASE_URL = 'mock'; // Changed to mock to prevent actual API calls

// Helper function for making API requests - now handles mock data
async function apiRequest(endpoint, method = 'GET', data = null, token = null) {
  // If we're using mock data, don't make actual API calls
  if (API_BASE_URL === 'mock') {
    console.log(`Mock API call: ${method} ${endpoint}`);
    
    // Return mock responses based on the endpoint
    if (endpoint === '/login') {
      return {
        success: true,
        token: 'mock_token_' + Date.now(),
        user: {
          id: 'user123',
          name: data.email.split('@')[0],
          email: data.email,
          membershipType: 'Pro'
        }
      };
    }
    
    if (endpoint === '/register') {
      return {
        success: true,
        message: 'Registration successful'
      };
    }
    
    // For any other endpoints, return a success response
    return {
      success: true,
      data: {}
    };
  }
  
  // Original API request code for when we're not using mock data
  const headers = {
    'Content-Type': 'application/json'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    method,
    headers
  };

  if (data && (method === 'POST' || method === 'PUT')) {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Something went wrong');
    }

    return result;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Auth functions
const auth = {
  // Store token in localStorage
  setToken: (token) => {
    localStorage.setItem('rahulclub_token', token);
  },

  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem('rahulclub_token');
  },

  // Remove token from localStorage
  removeToken: () => {
    localStorage.removeItem('rahulclub_token');
  },

  // Store user data in localStorage
  setUser: (user) => {
    localStorage.setItem('rahulclub_user', JSON.stringify(user));
  },

  // Get user data from localStorage
  getUser: () => {
    const user = localStorage.getItem('rahulclub_user');
    return user ? JSON.parse(user) : null;
  },

  // Remove user data from localStorage
  removeUser: () => {
    localStorage.removeItem('rahulclub_user');
  },

  // Check if user is logged in
  isLoggedIn: () => {
    return !!auth.getToken();
  },

  // Login user
  login: async (email, password) => {
    try {
      const result = await apiRequest('/login', 'POST', { email, password });
      
      if (result.success && result.token) {
        auth.setToken(result.token);
        auth.setUser(result.user);
      }
      
      return result;
    } catch (error) {
      throw error;
    }
  },

  // Register user
  register: async (name, email, password) => {
    try {
      return await apiRequest('/register', 'POST', { name, email, password });
    } catch (error) {
      throw error;
    }
  },

  // Logout user
  logout: () => {
    auth.removeToken();
    auth.removeUser();
  }
};

// Classes API
const classes = {
  // Get all classes - now returns mock data
  getAll: async () => {
    try {
      // Mock data for classes
      return [
        {
          _id: '1',
          name: 'Morning Yoga',
          trainer: 'Priya Sharma',
          time: '6:00 AM - 7:00 AM',
          day: 'Monday, Wednesday, Friday',
          description: 'Start your day with energizing yoga poses and breathing exercises.',
          available: 8
        },
        {
          _id: '2',
          name: 'HIIT Workout',
          trainer: 'Rahul Verma',
          time: '5:30 PM - 6:30 PM',
          day: 'Tuesday, Thursday',
          description: 'High-intensity interval training to boost your metabolism and strength.',
          available: 5
        },
        {
          _id: '3',
          name: 'Zumba Dance',
          trainer: 'Neha Kapoor',
          time: '7:00 PM - 8:00 PM',
          day: 'Monday, Wednesday, Friday',
          description: 'Fun dance workout combining Latin and international music.',
          available: 12
        },
        {
          _id: '4',
          name: 'Strength Training',
          trainer: 'Vikram Singh',
          time: '6:00 PM - 7:00 PM',
          day: 'Monday, Wednesday, Friday',
          description: 'Build muscle and improve strength with weights and resistance training.',
          available: 0
        }
      ];
    } catch (error) {
      throw error;
    }
  },

  // Get class by ID - now returns mock data
  getById: async (classId) => {
    try {
      // Mock data lookup based on ID
      const allClasses = await classes.getAll();
      return allClasses.find(c => c._id === classId) || null;
    } catch (error) {
      throw error;
    }
  }
};

// Bookings API
const bookings = {
  // Book a class - now uses mock data
  bookClass: async (classId) => {
    try {
      const token = auth.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      // Mock successful booking response
      return {
        success: true,
        message: 'Class booked successfully',
        booking: {
          _id: 'booking_' + Date.now(),
          classId: classId,
          userId: auth.getUser().id,
          date: new Date().toISOString(),
          status: 'confirmed'
        }
      };
    } catch (error) {
      throw error;
    }
  },

  // Get user's bookings - now uses mock data
  getUserBookings: async () => {
    try {
      const token = auth.getToken();
      const user = auth.getUser();
      
      if (!token || !user) {
        throw new Error('Authentication required');
      }

      // Mock bookings data
      return [
        {
          _id: 'booking1',
          classId: '1',
          className: 'Morning Yoga',
          date: '2023-09-15T06:00:00Z',
          status: 'confirmed'
        },
        {
          _id: 'booking2',
          classId: '3',
          className: 'Zumba Dance',
          date: '2023-09-16T19:00:00Z',
          status: 'confirmed'
        }
      ];
    } catch (error) {
      throw error;
    }
  }
};

// User API
const user = {
  // Get user profile
  getProfile: async () => {
    try {
      const token = auth.getToken();
      const userData = auth.getUser();
      
      if (!token || !userData) {
        throw new Error('Authentication required');
      }

      return await apiRequest(`/users/${userData.id}`, 'GET', null, token);
    } catch (error) {
      throw error;
    }
  }
};

// Export API modules
const api = {
  auth,
  classes,
  bookings,
  user
};

// Make API available globally
window.rahulClubApi = api;