# LUXE Store — Premium E-Commerce Platform

A complete e-commerce website with Express.js + SQLite backend, fully responsive frontend, admin panel, cart, checkout, and order management.

## Live Demo
(Deploy ke baad URL daalna)

## Admin Credentials (For Reviewers)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@luxe.com | Admin@123 |
| Test User | test@example.com | Test@1234 |

## Features

- User registration & login (bcrypt password hashing)
- Product browsing with search & category filters
- Shopping cart (session-based)
- Checkout with shipping address
- Order history for users
- Admin panel for product management (add/edit/delete)
- Admin order management (view all orders, update status)
- Security: helmet, rate limiting, input validation
- Session fixation protection

## Tech Stack

- Backend: Node.js, Express.js
- Database: SQLite (better-sqlite3)
- Frontend: HTML, CSS, JavaScript (vanilla)
- Security: bcryptjs, helmet, express-rate-limit

## Local Setup

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/luxe-store.git
cd luxe-store

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and set your values
# SESSION_SECRET=your_secret_key_here
# ADMIN_EMAIL=admin@luxe.com
# ADMIN_PASSWORD=Admin@123
# ADMIN_NAME=Super Admin

# Start the server
npm start