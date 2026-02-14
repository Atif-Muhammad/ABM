# ABM E-Commerce - Backend Setup Guide

## 🚀 Quick Start

### Prerequisites
1. **MongoDB** - Install MongoDB or use MongoDB Atlas (cloud)
   - Local: Download from https://www.mongodb.com/try/download/community
   - Cloud: Create free account at https://www.mongodb.com/cloud/atlas

2. **Node.js** - Version 14 or higher
   - Download from https://nodejs.org/

### Installation Steps

1. **Navigate to Backend directory**
   ```bash
   cd c:\xampp\htdocs\E-Commerce\Backend
   ```

2. **Install dependencies** (already done if npm install completed)
   ```bash
   npm install
   ```

3. **Configure MongoDB Connection**
   - Open `.env` file
   - Update `MONGODB_URI`:
     - Local: `mongodb://localhost:27017/abm_ecommerce`
     - Cloud (Atlas): Get connection string from MongoDB Atlas dashboard

4. **Seed the Database**
   ```bash
   npm run seed
   ```
   This creates:
   - Admin user (username: `admin`, password: `admin123`)
   - 4 sample products
   - Default hero slide
   - 4 team members
   - Company info sections
   - Default settings

5. **Start the Server**
   ```bash
   npm start
   ```
   
   For development (auto-reload):
   ```bash
   npm run dev
   ```

   Server will start at: **http://localhost:3000**

## 📋 Access Points

- **API Root**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/
- **Admin Login**: admin / admin123 ⚠️ CHANGE THIS!

## 🔌 API Endpoints

### Public API (No Authentication Required)
- `GET /api/products` - All products
- `GET /api/products/:slug` - Single product
- `GET /api/hero-slides` - Hero slides
- `GET /api/team` - Team members
- `GET /api/company` - Company info
- `POST /api/contact` - Submit contact form
- `GET /api/settings` - Site settings

### Admin API (JWT Token Required)
All admin endpoints require `Authorization: Bearer <token>` header

**Authentication:**
- `POST /admin/auth/login` - Login & get JWT token
- `GET /admin/auth/verify` - Verify token

**Products:**
- `GET /admin/api/products` - List all
- `POST /admin/api/products` - Create (with image upload)
- `PUT /admin/api/products/:id` - Update
- `DELETE /admin/api/products/:id` - Delete
- `POST /admin/api/products/:id/images` - Add images
- `DELETE /admin/api/products/:id/images/:imageId` - Remove image

**Other Resources:** Similar CRUD for hero-slides, team, company, contacts, settings

## 🎨 Admin Panel Features

1. **Dashboard** - Statistics & recent contacts
2. **Products** - Full CRUD with image upload
3. **Hero Slides** - Manage homepage carousel
4. **Team Members** - Staff profiles
5. **Company Info** - About us sections
6. **Contacts** - View submissions
7. **Settings** - Site configuration

## 🔧 Frontend Integration

Update `Frontend/js/api-config.js`:
```javascript
const API_CONFIG = {
    BASE_URL: 'http://localhost:3000',  // Change from PHP backend
    API_PATH: '/api',
    UPLOAD_URL: 'http://localhost:3000/uploads'
};
```

## ⚠️ Important Notes

1. **Change Default Password**: Login to admin panel and create a new admin user
2. **JWT Secret**: Update `JWT_SECRET` in `.env` for production
3. **MongoDB**: Ensure MongoDB is running before starting the server
4. **CORS**: Configure CORS in `server.js` for production domains
5. **File Uploads**: Images saved to `uploads/` directory

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Check if MongoDB service is running
- Verify MONGODB_URI in `.env`
- For Atlas: Check IP whitelist settings

**Port Already in Use:**
- Change PORT in `.env` file
- Default is 3000

**JWT Token Errors:**
- Token expired - login again
- Invalid token - clear localStorage and login

## 📁 Project Structure
```
Backend/
├── config/          - Database config
├── database/        - Seed script
├── middleware/      - Auth, upload
├── models/          - Mongoose schemas
├── routes/
│   ├── api/        - Public routes
│   └── admin/      - Admin routes
├── public/admin/   - Admin panel
├── uploads/        - Uploaded images
├── utils/          - Helpers
└── server.js       - Main app
```

## 🎯 Next Steps

1. ✅ Start MongoDB
2. ✅ Run `npm run seed`
3. ✅ Run `npm start`
4. ✅ Login to admin panel
5. ✅ Update Frontend api-config.js
6. ✅ Test integration
