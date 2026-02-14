const mongoose = require('mongoose');
const slugify = require('../utils/slugify');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true
    },
    model: {
        type: String,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ['new-machines', 'used-machines', 'parts', 'reagents']
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        default: 0
    },
    specifications: {
        type: [String],
        default: []
    },
    images: [{
        url: {
            type: String,
            required: true
        },
        isPrimary: {
            type: Boolean,
            default: false
        }
    }],
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
    whatsappLink: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

// Auto-generate slug from name before saving
productSchema.pre('save', function (next) {
    if (!this.slug || this.isModified('name')) {
        this.slug = slugify(this.name);
    }
    next();
});

// Virtual for image_url (primary image)
productSchema.virtual('image_url').get(function () {
    const primaryImage = this.images.find(img => img.isPrimary);
    return primaryImage ? primaryImage.url : (this.images[0] ? this.images[0].url : '');
});

// Ensure virtuals are included in JSON
productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);
