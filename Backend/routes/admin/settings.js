const express = require('express');
const router = express.Router();
const Settings = require('../../models/Settings');
const authMiddleware = require('../../middleware/auth');

router.use(authMiddleware);

router.get('/', async (req, res) => {
    try {
        const settings = await Settings.find().lean();
        res.json({ success: true, data: settings });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching settings' });
    }
});

router.put('/', async (req, res) => {
    try {
        const updates = req.body; // Expected: { key1: value1, key2: value2, ... }

        const bulkOps = Object.entries(updates).map(([key, value]) => ({
            updateOne: {
                filter: { key },
                update: { $set: { value } },
                upsert: true
            }
        }));

        await Settings.bulkWrite(bulkOps);
        const settings = await Settings.find().lean();

        res.json({ success: true, data: settings });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating settings' });
    }
});

module.exports = router;
