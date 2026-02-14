const mongoose = require('mongoose');
require('dotenv').config();

const Admin = require('../models/Admin');
const Product = require('../models/Product');
const HeroSlide = require('../models/HeroSlide');
const TeamMember = require('../models/TeamMember');
const CompanyInfo = require('../models/CompanyInfo');
const Settings = require('../models/Settings');

async function seed() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await Promise.all([
            Admin.deleteMany({}),
            Product.deleteMany({}),
            HeroSlide.deleteMany({}),
            TeamMember.deleteMany({}),
            CompanyInfo.deleteMany({}),
            Settings.deleteMany({})
        ]);
        console.log('Cleared existing data');

        // Create default admin user
        await Admin.create({
            username: 'admin',
            password: 'admin123'
        });
        console.log('✓ Created admin user (username: admin, password: admin123)');

        // Create sample products
        const sampleProducts = [
            {
                name: 'Mindray BC-5150 Hematology Analyzer',
                model: 'BC-5150',
                category: 'new-machines',
                description: 'Advanced 5-part differential hematology analyzer with 60 samples per hour throughput. Features include: automated sample loading, high precision, quality control management.',
                price: 2500000,
                specifications: new Map([
                    ['Throughput', '60 samples/hour'],
                    ['Parameters', '5-part differential + 23 parameters'],
                    ['Sample Volume', '20 μL'],
                    ['Display', '10.4" LCD touchscreen']
                ]),
                images: [],
                status: 'active'
            },
            {
                name: 'Used Sysmex XS-1000i',
                model: 'XS-1000i',
                category: 'used-machines',
                description: 'Refurbished hematology analyzer in excellent condition. Fully tested and calibrated. 3-part differential analysis.',
                price: 800000,
                specifications: new Map([
                    ['Condition', 'Refurbished - Excellent'],
                    ['Throughput', '60 samples/hour'],
                    ['Parameters', '18 parameters'],
                    ['Warranty', '6 months']
                ]),
                images: [],
                status: 'active'
            },
            {
                name: 'Reagent Kit for BC-5000 Series',
                model: 'BC-5000-RK',
                category: 'reagents',
                description: 'Complete reagent kit for Mindray BC-5000 series analyzers. Includes diluent, lyse, and cleaner.',
                price: 45000,
                specifications: new Map([
                    ['Tests', '~500 tests'],
                    ['Shelf Life', '12 months'],
                    ['Storage', '2-8°C'],
                    ['Components', 'Diluent, Lyse, Cleaner']
                ]),
                images: [],
                status: 'active'
            },
            {
                name: 'Printer Module for Laboratory Analyzers',
                model: 'LAB-PRINT-01',
                category: 'parts',
                description: 'Universal thermal printer module compatible with most laboratory analyzers. High-speed printing with clear output.',
                price: 35000,
                specifications: new Map([
                    ['Type', 'Thermal Printer'],
                    ['Speed', '15 lines/second'],
                    ['Paper Width', '80mm'],
                    ['Connectivity', 'RS-232, USB']
                ]),
                images: [],
                status: 'active'
            }
        ];

        await Product.insertMany(sampleProducts);
        console.log(`✓ Created ${sampleProducts.length} sample products`);

        // Create default hero slide
        await HeroSlide.create({
            title: 'Welcome to ABM Laboratory Solutions',
            subtitle: 'Your trusted partner for medical laboratory equipment across Pakistan',
            imageUrl: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=1920',
            linkUrl: '/about-us.html',
            linkText: 'Learn More',
            isActive: true,
            order: 1
        });
        console.log('✓ Created default hero slide');

        // Create team members
        const teamMembers = [
            {
                name: 'DR. Munir Ahmed',
                position: 'CEO & Founder',
                bio: 'Laboratory Machinery Engineering graduate from China with extensive experience in medical equipment.',
                photoUrl: 'https://ui-avatars.com/api/?name=Munir+Ahmed&size=400',
                order: 1
            },
            {
                name: 'Zuhaib Khan',
                position: 'Senior Engineer & Sales Director',
                bio: 'Expert in laboratory equipment sales and technical support.',
                photoUrl: 'https://ui-avatars.com/api/?name=Zuhaib+Khan&size=400',
                order: 2
            },
            {
                name: 'Zain-Ul-Abideen',
                position: 'Engineer',
                bio: 'Specialized in equipment installation and maintenance.',
                photoUrl: 'https://ui-avatars.com/api/?name=Zain+Abideen&size=400',
                order: 3
            },
            {
                name: 'Awais Ahmed',
                position: 'Engineer',
                bio: 'Technical specialist for laboratory machinery.',
                photoUrl: 'https://ui-avatars.com/api/?name=Awais+Ahmed&size=400',
                order: 4
            }
        ];

        await TeamMember.insertMany(teamMembers);
        console.log(`✓ Created ${teamMembers.length} team members`);

        // Create company info sections
        const companyInfo = [
            {
                section: 'about',
                title: 'About ABM',
                content: 'ABM was founded with a singular goal: to provide top-quality laboratory equipment and diagnostics to healthcare providers in Pakistan. We are proud to be one of the first companies offering comprehensive online services directly to healthcare professionals.'
            },
            {
                section: 'mission',
                title: 'Our Mission',
                content: 'To make quality laboratory equipment accessible, affordable, and reliable for medical professionals across Pakistan.'
            },
            {
                section: 'vision',
                title: 'Our Vision',
                content: 'To become Pakistan\'s leading provider of laboratory equipment and services, setting the standard for quality and customer satisfaction.'
            }
        ];

        await CompanyInfo.insertMany(companyInfo);
        console.log(`✓ Created ${companyInfo.length} company info sections`);

        // Create default settings
        const settings = [
            { key: 'site_name', value: 'ABM Laboratory Solutions' },
            { key: 'site_email', value: 'info@abmlabs.pk' },
            { key: 'site_phone', value: '+92 300 1234567' },
            { key: 'whatsapp_number', value: '923001234567' },
            { key: 'address', value: 'Lahore, Punjab, Pakistan' },
            { key: 'facebook_url', value: 'https://facebook.com/abmlabs' },
            { key: 'twitter_url', value: 'https://twitter.com/abmlabs' },
            { key: 'linkedin_url', value: 'https://linkedin.com/company/abmlabs' }
        ];

        await Settings.insertMany(settings);
        console.log(`✓ Created ${settings.length} settings`);

        console.log('\n✅ Database seeded successfully!\n');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
