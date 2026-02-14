const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/database');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (uploads and admin panel)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/admin', express.static(path.join(__dirname, '../Admin')));

// Public API Routes
app.use('/api/products', require('./routes/api/products'));
app.use('/api/hero-slides', require('./routes/api/hero-slides'));
app.use('/api/team', require('./routes/api/team'));
app.use('/api/contact', require('./routes/api/contact'));
app.use('/api/settings', require('./routes/api/settings'));

// Admin API Routes
app.use('/admin/auth', require('./routes/admin/auth'));
app.use('/admin/api/products', require('./routes/admin/products'));
app.use('/admin/api/hero-slides', require('./routes/admin/hero-slides'));
app.use('/admin/api/team', require('./routes/admin/team'));
app.use('/admin/api/contacts', require('./routes/admin/contacts'));
app.use('/admin/api/settings', require('./routes/admin/settings'));
app.use('/admin/api/admins', require('./routes/admin/admins'));

// Root route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'ABM E-Commerce Backend API',
        version: '1.0.0',
        endpoints: {
            public: {
                products: '/api/products',
                heroSlides: '/api/hero-slides',
                team: '/api/team',
                contact: '/api/contact',
                settings: '/api/settings'
            },
            admin: {
                login: '/admin/auth/login',
                dashboard: '/admin/'
            }
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: err.message || 'Something went wrong!'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Admin Panel: http://localhost:${PORT}/admin/`);
    console.log(`📡 API Docs: http://localhost:${PORT}/\n`);
});
