# Ecommerce Clothing Application - Development Guide

## Project Overview
Full-stack ecommerce application for a clothing business with product listings, filtering by category (Men, Women, Kids), and subcategories.

**Tech Stack:**
- Frontend: React
- Backend: Node.js with Express.js
- Database: MongoDB

## Project Structure
```
Ecommerce/
├── client/          # React frontend
├── server/          # Node.js/Express backend
└── .github/         # Configuration files
```

## Pages to Build
1. **Home Page** - Landing page with featured products
2. **About Page** - Business information
3. **Contact Page** - Contact form with Gmail and Instagram links
4. **Product Listing** - Products with filters and subcategories
   - Categories: Men, Women, Kids
   - Men Subcategories: Shirts, Pants
   - Women Subcategories: Sarees, Dresses

## Setup Instructions

### Prerequisites
- Node.js and npm installed
- MongoDB instance running (local or Atlas)

### Client Setup
```bash
cd client
npm install
npm start
```

### Server Setup
```bash
cd server
npm install
npm start
```

## Environment Variables
Create `.env` file in the server folder with:
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
```
