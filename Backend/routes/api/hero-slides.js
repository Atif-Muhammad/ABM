const express = require('express');
const router = express.Router();
const HeroSlide = require('../../models/HeroSlide');

/**
 * @route   GET /api/hero-slides
 * @desc    Get all active hero slides
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        const slides = await HeroSlide.find({ isActive: true })
            .sort({ order: 1, createdAt: -1 })
            .lean();

        // Format image URLs
        const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
        const formattedSlides = slides.map(slide => ({
            ...slide,
            image_url: slide.imageUrl.startsWith('http')
                ? slide.imageUrl
                : `${baseUrl}/${slide.imageUrl}`,
            is_active: slide.isActive ? 1 : 0,
            link_url: slide.linkUrl,
            link_text: slide.linkText
        }));

        res.json({
            success: true,
            data: formattedSlides
        });
    } catch (error) {
        console.error('Error fetching hero slides:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching hero slides'
        });
    }
});

module.exports = router;
