const sharp = require('sharp');
const path = require('path');
const fs = require('fs').promises;

/**
 * Process and optimize uploaded images
 * @param {string} filePath - Path to the uploaded image
 * @param {object} options - Processing options
 * @returns {Promise<string>} - Path to processed image
 */
async function processImage(filePath, options = {}) {
    const {
        width = 800,
        quality = 80,
        format = 'jpeg'
    } = options;

    try {
        const outputPath = filePath.replace(/\.[^.]+$/, `-optimized.${format}`);

        await sharp(filePath)
            .resize(width, null, {
                fit: 'inside',
                withoutEnlargement: true
            })
            .jpeg({ quality })
            .toFile(outputPath);

        // Delete original file
        await fs.unlink(filePath);

        return outputPath;
    } catch (error) {
        console.error('Image processing error:', error);
        throw error;
    }
}

/**
 * Create thumbnail from image
 * @param {string} filePath - Path to the image
 * @returns {Promise<string>} - Path to thumbnail
 */
async function createThumbnail(filePath) {
    const parsedPath = path.parse(filePath);
    const thumbnailPath = path.join(parsedPath.dir, `${parsedPath.name}-thumb${parsedPath.ext}`);

    await sharp(filePath)
        .resize(200, 200, {
            fit: 'cover'
        })
        .toFile(thumbnailPath);

    return thumbnailPath;
}

module.exports = {
    processImage,
    createThumbnail
};
