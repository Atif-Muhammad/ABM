const express = require('express');
const router = express.Router();
const TeamMember = require('../../models/TeamMember');

/**
 * @route   GET /api/team
 * @desc    Get all team members
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        const teamMembers = await TeamMember.find()
            .sort({ order: 1, createdAt: 1 })
            .lean();

        // Format photo URLs
        const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
        const formattedMembers = teamMembers.map(member => ({
            ...member,
            photo_url: member.photoUrl.startsWith('http')
                ? member.photoUrl
                : `${baseUrl}/${member.photoUrl}`
        }));

        res.json({
            success: true,
            data: formattedMembers
        });
    } catch (error) {
        console.error('Error fetching team members:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching team members'
        });
    }
});

module.exports = router;
