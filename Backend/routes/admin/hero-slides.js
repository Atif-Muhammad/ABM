const express = require('express');
const router = express.Router();
const HeroSlide = require('../../models/HeroSlide');
const authMiddleware = require('../../middleware/auth');
const upload = require('../../middleware/upload');
const { validationResult } = require('express-validator');
const validators = require('../../utils/validators');

router.use(authMiddleware);

/**
 * @route   GET /admin/api/hero-slides
 * @desc    Get all hero slides
 * @access  Private
 */
router.get('/', async (req, res) => {
    try {
        const slides = await HeroSlide.find().sort({ order: 1 }).lean();
        res.json({ success: true, data: slides });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching slides' });
    }
});

/**
 * @route   POST /admin/api/hero-slides
 * @desc    Create new hero slide
 * @access  Private
 */
router.post('/', upload.single('image'), validators.createHeroSlide, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const { title, subtitle, linkUrl, linkText, isActive, order } = req.body;
        const imageUrl = req.file ? req.file.path.replace(/\\/g, '/') : '';

        const slide = await HeroSlide.create({
            title,
            subtitle,
            imageUrl,
            linkUrl,
            linkText,
            isActive: isActive === 'true' || isActive === true,
            order: order || 0
        });

        res.status(201).json({ success: true, data: slide });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating slide' });
    }
});

/**
 * @route   PUT /admin/api/hero-slides/:id
 * @desc    Update hero slide
 * @access  Private
 */
router.put('/:id', upload.single('image'), async (req, res) => {
    try {
        const updates = { ...req.body };

        if (req.file) {
            updates.imageUrl = req.file.path.replace(/\\/g, '/');
        }

        if (updates.isActive) {
            updates.isActive = updates.isActive === 'true' || updates.isActive === true;
        }

        const slide = await HeroSlide.findByIdAndUpdate(req.params.id, updates, { new: true });

        if (!slide) {
            return res.status(404).json({ success: false, message: 'Slide not found' });
        }

        res.json({ success: true, data: slide });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating slide' });
    }
});

/**
 * @route   DELETE /admin/api/hero-slides/:id
 * @desc    Delete hero slide
 * @access  Private
 */
router.delete('/:id', async (req, res) => {
    try {
        const slide = await HeroSlide.findByIdAndDelete(req.params.id);
        if (!slide) {
            return res.status(404).json({ success: false, message: 'Slide not found' });
        }
        res.json({ success: true, message: 'Slide deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting slide' });
    }
});

module.exports = router;
