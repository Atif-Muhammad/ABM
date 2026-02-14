const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');
const authMiddleware = require('../../middleware/auth');
const upload = require('../../middleware/upload');
const { validationResult } = require('express-validator');
const validators = require('../../utils/validators');

// All routes require authentication
router.use(authMiddleware);

/**
 * @route   GET /admin/api/products
 * @desc    Get all products (including inactive)
 * @access  Private
 */
router.get('/', async (req, res) => {
    try {
        const { category, status, search } = req.query;

        const filter = {};
        if (category) filter.category = category;
        if (status) filter.status = status;
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { model: { $regex: search, $options: 'i' } }
            ];
        }

        const products = await Product.find(filter)
            .sort({ createdAt: -1 })
            .lean();

        const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
        const formattedProducts = products.map(product => ({
            ...product,
            images: product.images.map(img => ({
                ...img,
                url: `${baseUrl}/${img.url}`
            })),
            specifications: product.specifications || {}
        }));

        res.json({
            success: true,
            data: formattedProducts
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
 * @route   POST /admin/api/products
 * @desc    Create new product
 * @access  Private
 */
router.post('/', upload.array('images', 5), validators.createProduct, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { name, model, category, description, price, specifications, status, whatsappLink } = req.body;

        // Parse specifications if it's a string
        let specsArr = [];
        if (specifications) {
            try {
                specsArr = typeof specifications === 'string' ? JSON.parse(specifications) : specifications;
            } catch (e) {
                console.error('Invalid specifications format');
            }
        }

        // Handle uploaded images
        const images = req.files ? req.files.map((file, index) => ({
            url: file.path.replace(/\\/g, '/'),
            isPrimary: index === 0
        })) : [];

        const product = await Product.create({
            name,
            model,
            category,
            description,
            price,
            specifications: specsArr,
            images,
            status,
            whatsappLink
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating product'
        });
    }
});

/**
 * @route   PUT /admin/api/products/:id
 * @desc    Update product
 * @access  Private
 */
router.put('/:id', upload.array('images', 5), validators.updateProduct, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const updates = { ...req.body };

        // Parse specifications if provided
        if (updates.specifications) {
            try {
                updates.specifications = typeof updates.specifications === 'string'
                    ? JSON.parse(updates.specifications)
                    : updates.specifications;
            } catch (e) {
                console.error('Invalid specifications format');
                delete updates.specifications;
            }
        }

        // Handle new images if uploaded
        if (req.files && req.files.length > 0) {
            const newImages = req.files.map((file, index) => ({
                url: file.path.replace(/\\/g, '/'),
                isPrimary: false // New images are not primary by default during update
            }));

            // We append new images. If user wants to replace, they should delete old ones first
            // or we could implement a complete replace if 'replaceImages' flag is sent
            const product = await Product.findById(req.params.id);
            if (product) {
                product.images.push(...newImages);
                // Copy other updates to product
                Object.keys(updates).forEach(key => {
                    product[key] = updates[key];
                });
                await product.save();

                return res.json({
                    success: true,
                    message: 'Product updated successfully',
                    data: product
                });
            }
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            message: 'Product updated successfully',
            data: product
        });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating product'
        });
    }
});

/**
 * @route   DELETE /admin/api/products/:id
 * @desc    Delete product
 * @access  Private
 */
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting product'
        });
    }
});

/**
 * @route   POST /admin/api/products/:id/images
 * @desc    Add images to product
 * @access  Private
 */
router.post('/:id/images', upload.array('images', 5), async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const newImages = req.files.map((file, index) => ({
            url: file.path.replace(/\\/g, '/'),
            isPrimary: product.images.length === 0 && index === 0
        }));

        product.images.push(...newImages);
        await product.save();

        res.json({
            success: true,
            message: 'Images added successfully',
            data: product
        });
    } catch (error) {
        console.error('Error adding images:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding images'
        });
    }
});

/**
 * @route   DELETE /admin/api/products/:id/images/:imageId
 * @desc    Delete product image
 * @access  Private
 */
router.delete('/:id/images/:imageId', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        product.images = product.images.filter(img => img._id.toString() !== req.params.imageId);
        await product.save();

        res.json({
            success: true,
            message: 'Image deleted successfully',
            data: product
        });
    } catch (error) {
        console.error('Error deleting image:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting image'
        });
    }
});

/**
 * @route   PUT /admin/api/products/:id/images/:imageId/primary
 * @desc    Set image as primary
 * @access  Private
 */
router.put('/:id/images/:imageId/primary', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Set all images to non-primary
        product.images.forEach(img => img.isPrimary = false);

        // Set selected image as primary
        const targetImage = product.images.find(img => img._id.toString() === req.params.imageId);
        if (targetImage) {
            targetImage.isPrimary = true;
        }

        await product.save();

        res.json({
            success: true,
            message: 'Primary image updated',
            data: product
        });
    } catch (error) {
        console.error('Error setting primary image:', error);
        res.status(500).json({
            success: false,
            message: 'Error setting primary image'
        });
    }
});

module.exports = router;
