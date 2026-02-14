const express = require('express');
const router = express.Router();
const Settings = require('../../models/Settings');

/**
 * @route   GET /api/settings
 * @desc    Get all settings as key-value object
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        const settings = await Settings.find().lean();

        // Convert to key-value object
        const settingsObj = {};
        settings.forEach(setting => {
            settingsObj[setting.key] = setting.value;
        });

        res.json({
            success: true,
            data: settingsObj
        });
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching settings'
        });
    }
});

module.exports = router;
