const express = require('express');
const router = express.Router();
const TeamMember = require('../../models/TeamMember');
const authMiddleware = require('../../middleware/auth');
const upload = require('../../middleware/upload');
const { validationResult } = require('express-validator');
const validators = require('../../utils/validators');

router.use(authMiddleware);

router.get('/', async (req, res) => {
    try {
        const members = await TeamMember.find().sort({ order: 1 }).lean();
        const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
        const formatted = members.map(m => ({
            ...m,
            photoUrl: m.photoUrl.startsWith('http') ? m.photoUrl : `${baseUrl}/${m.photoUrl}`
        }));
        res.json({ success: true, data: formatted });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching team members' });
    }
});

router.post('/', upload.single('photo'), validators.createTeamMember, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const { name, position, bio, order } = req.body;
        const photoUrl = req.file ? req.file.path.replace(/\\/g, '/') : '';

        const member = await TeamMember.create({ name, position, bio, photoUrl, order: order || 0 });
        res.status(201).json({ success: true, data: member });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating team member' });
    }
});

router.put('/:id', upload.single('photo'), async (req, res) => {
    try {
        const updates = { ...req.body };
        if (req.file) updates.photoUrl = req.file.path.replace(/\\/g, '/');

        const member = await TeamMember.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!member) return res.status(404).json({ success: false, message: 'Member not found' });

        res.json({ success: true, data: member });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating member' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const member = await TeamMember.findByIdAndDelete(req.params.id);
        if (!member) return res.status(404).json({ success: false, message: 'Member not found' });
        res.json({ success: true, message: 'Member deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting member' });
    }
});

module.exports = router;
