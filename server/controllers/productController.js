const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Seed mock data
// @route   POST /api/products/seed
// @access  Private (Dev only)
const seedProducts = async (req, res) => {
    const mockProducts = [
        {
            name: "Eternity Diamond Ring",
            category: "rings",
            price: 105000,
            image: "https://images.unsplash.com/photo-1605100804763-ebea2406a95f?w=800&q=80",
            description: "A timeless symbol of never-ending love. This Eternity Diamond Ring features a continuous circle of brilliantly cut diamonds set in 18k White Gold.",
            countInStock: 10,
            specs: { material: "18k White Gold", gemstone: "Diamond", weight: "4.5g" }
        },
        {
            name: "Gold Pearl Necklace",
            category: "necklaces",
            price: 72000,
            image: "https://images.unsplash.com/photo-1599643477877-531454c1530e?w=800&q=80",
            description: "Elegant and sophisticated, this Gold Pearl Necklace adds a touch of grace to any ensemble. Features premium freshwater pearls.",
            countInStock: 15,
            specs: { material: "18k Yellow Gold", gemstone: "Pearl", length: "18 inches" }
        },
        {
            name: "Sapphire Drop Earrings",
            category: "earrings",
            price: 38000,
            image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
            description: "Stunning Sapphire Drop Earrings that catch the light with every movement. Deep blue sapphires surrounded by a halo of diamonds.",
            countInStock: 8,
            specs: { material: "Platinum", gemstone: "Sapphire", weight: "3.2g" }
        },
        {
            name: "Rose Gold Bangle",
            category: "bracelets",
            price: 55000,
            image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
            description: "A modern classic. This Rose Gold Bangle features a sleek, minimalist design perfect for stacking or wearing alone.",
            countInStock: 20,
            specs: { material: "18k Rose Gold", gemstone: "None", size: "Medium" }
        }
    ];

    try {
        await Product.deleteMany();
        const createdProducts = await Product.insertMany(mockProducts);
        res.status(201).json(createdProducts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getProducts, getProductById, seedProducts };
