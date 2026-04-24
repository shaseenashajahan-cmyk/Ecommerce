# Ecommerce Clothing Store

A full-stack ecommerce application for a clothing business built with React, Node.js/Express, and MongoDB.

## Features
- Home page with featured products
- About page
- Contact page with Gmail and Instagram links
- Product listing with filters (Men, Women, Kids)
- Product subcategories (Men: Shirts, Pants | Women: Sarees, Dresses)
- Responsive design

## Tech Stack
- **Frontend**: React
- **Backend**: Node.js with Express.js
- **Database**: MongoDB

## Project Structure
```
Ecommerce/
├── client/              # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── pages/       # Page components (Home, About, Contact, Products)
│   │   ├── components/  # Reusable components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/              # Node.js/Express backend
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── .github/
    └── copilot-instructions.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm
- MongoDB Atlas account or local MongoDB installation

### Setup Instructions

1. **Install Node.js**
   - Download from [nodejs.org](https://nodejs.org/) (LTS version recommended)

2. **Client Setup**
   ```bash
   cd client
   npm install
   npm start
   ```
   The React app will open at `http://localhost:3000`

3. **Server Setup**
   ```bash
   cd server
   npm install
   ```

4. **Configure Environment Variables**
   - Create a `.env` file in the server folder
   - Copy the content from `.env.example`
   - Add your MongoDB connection string:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
     PORT=5000
     NODE_ENV=development
     ```

5. **Start the Server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```
   The server will run at `http://localhost:5000`

## Next Steps

1. Create MongoDB collections for:
   - Products
   - Categories
   - Orders (future)
   - Users (future)

2. Build the following pages:
   - Home Page
   - About Page
   - Contact Page
   - Product Listing Page (with filters)

3. Create API endpoints for:
   - GET /api/products
   - GET /api/products?category=men
   - GET /api/categories
   - POST /api/contact (for contact form)

## License
ISC
