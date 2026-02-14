# ABM E-Commerce Backend

Express.js backend API with MongoDB for ABM Laboratory Equipment E-Commerce website.

## Features

- RESTful API for products, hero slides, team, company info, contacts, and settings
- JWT authentication for admin panel
- Image upload and management
- MongoDB database with Mongoose ORM
- Admin panel for content management

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
- Copy `.env` and update MongoDB connection string
- Generate a secure JWT secret

3. Seed the database:
```bash
npm run seed
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Default Admin Credentials

- **Username**: admin
- **Password**: admin123

**⚠️ Change these credentials immediately in production!**

## API Endpoints

### Public API
- `GET /api/products` - Get all products
- `GET /api/products/:slug` - Get product by slug
- `GET /api/hero-slides` - Get hero slides
- `GET /api/team` - Get team members
- `GET /api/company` - Get company info
- `POST /api/contact` - Submit contact form
- `GET /api/settings` - Get settings

### Admin API (Requires JWT Token)
- `POST /admin/auth/login` - Login
- `GET /admin/auth/verify` - Verify token
- `/admin/api/products` - Full CRUD for products
- `/admin/api/hero-slides` - Full CRUD for slides
- `/admin/api/team` - Full CRUD for team members
- `/admin/api/company` - Full CRUD for company info
- `/admin/api/contacts` - View contact submissions
- `/admin/api/settings` - Manage settings

## Admin Panel

Access at: `http://localhost:3000/admin/`

## File Structure

```
Backend/
├── config/          # Database configuration
├── database/        # Seed scripts
├── middleware/      # Authentication, upload middleware
├── models/          # Mongoose schemas
├── routes/
│   ├── api/        # Public API routes
│   └── admin/      # Admin API routes
├── public/
│   └── admin/      # Admin panel HTML/CSS/JS
├── uploads/        # Uploaded images
├── utils/          # Helper functions
└── server.js       # Main application
```

## License

ISC
