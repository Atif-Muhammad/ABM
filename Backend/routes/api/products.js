const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');

/**
 * @route   GET /api/products
 * @desc    Get all products with filters
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        const { category, status, search, limit, page } = req.query;

        // Build filter object
        const filter = {};

        if (category) {
            filter.category = category;
        }

        if (status) {
            filter.status = status;
        } else {
            // Default to active products for public API
            filter.status = 'active';
        }

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { model: { $regex: search, $options: 'i' } }
            ];
        }

        // Pagination
        const pageNum = parseInt(page) || 1;
        const limitNum = parseInt(limit) || 50;
        const skip = (pageNum - 1) * limitNum;

        // Get products
        let products;
        if (req.query.random === 'true') {
            // Use aggregation for random sampling
            products = await Product.aggregate([
                { $match: filter },
                { $sample: { size: limitNum } }
            ]);
        } else {
            products = await Product.find(filter)
                .sort({ createdAt: -1 })
                .limit(limitNum)
                .skip(skip)
                .lean();
        }

        // Get total count (for non-random)
        const total = req.query.random === 'true' ? products.length : await Product.countDocuments(filter);

        // Format response
        const formattedProducts = products.map(product => ({
            ...product,
            image_url: product.images && product.images.length > 0
                ? `http://localhost:${process.env.PORT || 3000}/${product.images.find(img => img.isPrimary)?.url || product.images[0].url}`
                : null,
            specifications: product.specifications || {}
        }));

        res.json({
            success: true,
            data: {
                products: formattedProducts,
                total,
                page: pageNum,
                pages: Math.ceil(total / limitNum)
            }
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching products'
        });
    }
});

/**
 * @route   GET /api/products/:slug
 * @desc    Get single product by slug
 * @access  Public
 */
router.get('/:slug', async (req, res) => {
    try {
        const product = await Product.findOne({
            slug: req.params.slug,
            status: 'active'
        }).lean();

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Format images with full URLs
        const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
        const formattedProduct = {
            ...product,
            image_url: product.images && product.images.length > 0
                ? `${baseUrl}/${product.images.find(img => img.isPrimary)?.url || product.images[0].url}`
                : null,
            images: product.images.map(img => ({
                ...img,
                image_url: `${baseUrl}/${img.url}`,
                is_primary: img.isPrimary ? 1 : 0
            })),
            specifications: product.specifications || {}
        };

        res.json({
            success: true,
            data: formattedProduct
        });
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching product'
        });
    }
});

/**
 * @route   GET /api/products/id/:id
 * @desc    Get single product by ID
 * @access  Public
 */
router.get('/id/:id', async (req, res) => {
    try {
        const product = await Product.findOne({
            _id: req.params.id,
            status: 'active'
        }).lean();

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
        const formattedProduct = {
            ...product,
            image_url: product.images && product.images.length > 0
                ? `${baseUrl}/${product.images.find(img => img.isPrimary)?.url || product.images[0].url}`
                : null,
            images: product.images.map(img => ({
                ...img,
                image_url: `${baseUrl}/${img.url}`,
                is_primary: img.isPrimary ? 1 : 0
            })),
            specifications: product.specifications || {}
        };

        res.json({
            success: true,
            data: formattedProduct
        });
    } catch (error) {
        console.error('Error fetching product by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching product'
        });
    }
});

module.exports = router;
