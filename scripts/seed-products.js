// Script to seed sample products
// Run with: node scripts/seed-products.js

const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const ProductSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  images: [String],
  category: String,
  brand: String,
  sizes: [String],
  colors: [String],
  stock: Number,
  rating: Number,
  reviews: Number,
  featured: Boolean,
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const sampleProducts = [
  {
    name: "Junu's Premium Polo Shirt",
    description: "Stylish polo shirt with Junu's World branding",
    price: 599,
    originalPrice: 999,
    images: ["/products/polo-shirt.png"],
    category: "Men",
    brand: "Junu's World",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Navy", "White", "Black"],
    stock: 75,
    rating: 4.6,
    reviews: 150,
    featured: true,
  },
  {
    name: "Junu's Heritage Denim",
    description: "Premium denim jeans with signature Junu's stitching",
    price: 1499,
    originalPrice: 2299,
    images: ["/products/denim.png"],
    category: "Men",
    brand: "Junu's World",
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Dark Blue", "Black", "Light Blue"],
    stock: 45,
    rating: 4.7,
    reviews: 120,
    featured: true,
  },
  {
    name: "Junu's Floral Elegance Dress",
    description: "Exclusive floral design for Junu's World collection",
    price: 1799,
    originalPrice: 2899,
    images: ["/products/dress.png"],
    category: "Women",
    brand: "Junu's World",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Coral", "Teal", "Purple"],
    stock: 35,
    rating: 4.8,
    reviews: 250,
    featured: true,
  },
  {
    name: "Junu's Performance Runner",
    description: "Advanced running shoes with Junu's comfort technology",
    price: 3499,
    originalPrice: 4999,
    images: ["/products/shoes.png"],
    category: "Men",
    brand: "Junu's World",
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Royal Blue", "Red"],
    stock: 50,
    rating: 4.9,
    reviews: 200,
    featured: true,
  },
  {
    name: "Junu's Statement Handbag",
    description: "Luxury leather bag with Junu's World signature",
    price: 2999,
    originalPrice: 4299,
    images: ["/products/handbag.png"],
    category: "Women",
    brand: "Junu's World",
    sizes: ["One Size"],
    colors: ["Cognac", "Black", "Maroon", "Cream"],
    stock: 20,
    rating: 4.9,
    reviews: 180,
    featured: true,
  },
  {
    name: "Junu's Kids Adventure Collection",
    description: "Colorful and comfortable kids wear from Junu's World",
    price: 399,
    originalPrice: 599,
    images: ["/products/kids-wear.png"],
    category: "Kids",
    brand: "Junu's World",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Rainbow", "Blue", "Green", "Orange"],
    stock: 80,
    rating: 4.7,
    reviews: 140,
    featured: true,
  },
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products (optional)
    // await Product.deleteMany({});

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${products.length} products successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();


