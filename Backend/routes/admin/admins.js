const express = require('express');
const router = express.Router();
const Admin = require('../../models/Admin');
const authMiddleware = require('../../middleware/auth');
const { body, validationResult } = require('express-validator');

// All routes require auth
router.use(authMiddleware);

/**
 * @route   GET /admin/api/admins
 * @desc    Get all admins
 * @access  Private
 */
router.get('/', async (req, res) => {
    try {
        const admins = await Admin.find().select('-password').lean();
        res.json({ success: true, data: admins });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching admins' });
    }
});

/**
 * @route   POST /admin/api/admins
 * @desc    Create a new admin
 * @access  Private
 */
router.post('/', [
    body('username').notEmpty().trim(),
    body('password').isLength({ min: 6 })
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
        const { username, password } = req.body;

        // Check if admin already exists
        let admin = await Admin.findOne({ username });
        if (admin) {
            return res.status(400).json({ success: false, message: 'Admin already exists' });
        }

        admin = new Admin({ username, password });
        await admin.save();

        res.status(201).json({
            success: true,
            message: 'Admin created successfully',
            data: { id: admin._id, username: admin.username }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating admin' });
    }
});

/**
 * @route   DELETE /admin/api/admins/:id
 * @desc    Delete an admin
 * @access  Private
 */
router.delete('/:id', async (req, res) => {
    try {
        // Prevent deleting self? (Optional, but good practice)
        if (req.admin.id === req.params.id) {
            return res.status(400).json({ success: false, message: 'You cannot delete your own account' });
        }

        const admin = await Admin.findByIdAndDelete(req.params.id);
        if (!admin) {
            return res.status(404).json({ success: false, message: 'Admin not found' });
        }

        res.json({ success: true, message: 'Admin deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting admin' });
    }
});

/**
 * @route   PUT /admin/api/admins/:id
 * @desc    Update an admin
 * @access  Private
 */
router.put('/:id', [
    body('username').optional().trim(),
    body('password').optional().isLength({ min: 6 })
], async (req, res) => {
    try {
        const { username, password } = req.body;
        const admin = await Admin.findById(req.params.id);

        if (!admin) {
            return res.status(404).json({ success: false, message: 'Admin not found' });
        }

        if (username) admin.username = username;
        if (password) admin.password = password; // Middleware will hash it

        await admin.save();

        res.json({
            success: true,
            message: 'Admin updated successfully',
            data: { id: admin._id, username: admin.username }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating admin' });
    }
});

module.exports = router;
