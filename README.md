# Rahul Club - Fitness Website

A modern fitness website for Rahul Club, offering various fitness programs, membership plans, and class bookings.

## Features

- Responsive design that works on desktop, tablet, and mobile devices
- Interactive UI with animations and transitions
- Membership plans and program information
- Testimonials from club members
- Mock backend API for simulating server functionality

## Project Structure

```
├── index.html          # Main HTML file
├── css/                # CSS styles
│   └── style.css       # Main stylesheet
├── js/                 # JavaScript files
│   └── script.js       # Main JavaScript file
├── images/             # Image assets
│   ├── hero-image.svg
│   ├── program-*.svg   # Program images
│   ├── testimonial-*.svg # Testimonial images
│   ├── app-mockup.svg
│   ├── app-store.svg
│   └── play-store.svg
└── api/                # Backend API
    ├── server.js       # Express server
    └── package.json    # Node.js dependencies
```

## Getting Started

### Frontend

To view the website, simply open the `index.html` file in your web browser.

### Backend API (Optional)

To run the mock backend API:

1. Navigate to the `api` directory:
   ```
   cd api
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

4. The API will be available at `http://localhost:3000`

## API Endpoints

- `GET /api/classes` - Get all fitness classes
- `GET /api/classes/:id` - Get a specific class by ID
- `POST /api/login` - User login
- `POST /api/register` - User registration
- `GET /api/users/:id` - Get user profile
- `POST /api/bookings` - Book a class
- `GET /api/users/:id/bookings` - Get user's bookings

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (ES6+)
- SVG for images
- Express.js for the backend API

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for demonstration purposes only.