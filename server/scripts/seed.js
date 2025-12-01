import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

// Import models
import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb://malefashion_user:12345678@127.0.0.1:27017/male-fashion?authSource=male-fashion";

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

async function seed() {
  try {
    console.log("\n🌱 Starting database seeding...\n");

    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});

    // Create admin user
    console.log("👤 Creating admin user...");
    const adminPassword = await bcrypt.hash("Admin@123", 10);
    const adminUser = new User({
      name: "Admin User",
      email: "admin@malefashion.com",
      password: adminPassword,
      role: "admin",
    });
    await adminUser.save();
    console.log("✅ Admin user created: admin@malefashion.com / Admin@123");

    // Create sample regular users
    console.log("👥 Creating sample users...");
    const userPassword = await bcrypt.hash("User@123", 10);
    const user1 = new User({
      name: "John Doe",
      email: "john@example.com",
      password: userPassword,
      role: "user",
    });
    const user2 = new User({
      name: "Jane Smith",
      email: "jane@example.com",
      password: userPassword,
      role: "user",
    });
    await user1.save();
    await user2.save();
    console.log("✅ Sample users created");

    // Create sample products
    console.log("👕 Creating sample products...");
    const products = [
      {
        title: "Classic White Shirt",
        slug: "classic-white-shirt",
        description: "Premium quality white cotton shirt perfect for any occasion",
        category: "shirts",
        price: 49.99,
        images: ["https://via.placeholder.com/300?text=White+Shirt"],
        stock: 25,
        sizes: ["S", "M", "L", "XL"],
        colors: ["White"],
        featured: true,
      },
      {
        title: "Black Casual T-Shirt",
        slug: "black-casual-tshirt",
        description: "Comfortable black t-shirt for casual wear",
        category: "shirts",
        price: 29.99,
        images: ["https://via.placeholder.com/300?text=Black+Tshirt"],
        stock: 40,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Black"],
        featured: true,
      },
      {
        title: "Navy Blue Polo",
        slug: "navy-blue-polo",
        description: "Stylish navy blue polo shirt with collar",
        category: "shirts",
        price: 59.99,
        images: ["https://via.placeholder.com/300?text=Navy+Polo"],
        stock: 18,
        sizes: ["M", "L", "XL"],
        colors: ["Navy"],
        featured: false,
      },
      {
        title: "Slim Fit Black Jeans",
        slug: "slim-fit-black-jeans",
        description: "Modern slim fit black denim jeans",
        category: "pants",
        price: 79.99,
        images: ["https://via.placeholder.com/300?text=Black+Jeans"],
        stock: 32,
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["Black"],
        featured: true,
      },
      {
        title: "Khaki Chino Pants",
        slug: "khaki-chino-pants",
        description: "Versatile khaki chino pants for work or casual",
        category: "pants",
        price: 69.99,
        images: ["https://via.placeholder.com/300?text=Khaki+Pants"],
        stock: 22,
        sizes: ["30", "32", "34", "36"],
        colors: ["Khaki"],
        featured: false,
      },
      {
        title: "Premium White Sneakers",
        slug: "premium-white-sneakers",
        description: "High quality white leather sneakers",
        category: "shoes",
        price: 119.99,
        images: ["https://via.placeholder.com/300?text=White+Sneakers"],
        stock: 15,
        sizes: ["7", "8", "9", "10", "11", "12"],
        colors: ["White"],
        featured: true,
      },
      {
        title: "Black Leather Loafers",
        slug: "black-leather-loafers",
        description: "Elegant black leather loafers for formal occasions",
        category: "shoes",
        price: 139.99,
        images: ["https://via.placeholder.com/300?text=Black+Loafers"],
        stock: 12,
        sizes: ["8", "9", "10", "11", "12"],
        colors: ["Black"],
        featured: false,
      },
      {
        title: "Casual Brown Sneakers",
        slug: "casual-brown-sneakers",
        description: "Comfortable brown sneakers for everyday wear",
        category: "shoes",
        price: 99.99,
        images: ["https://via.placeholder.com/300?text=Brown+Sneakers"],
        stock: 8,
        sizes: ["7", "8", "9", "10", "11"],
        colors: ["Brown"],
        featured: false,
      },
      {
        title: "Classic Leather Belt",
        slug: "classic-leather-belt",
        description: "Premium leather belt with metal buckle",
        category: "accessories",
        price: 39.99,
        images: ["https://via.placeholder.com/300?text=Leather+Belt"],
        stock: 50,
        sizes: ["One Size"],
        colors: ["Black", "Brown"],
        featured: false,
      },
      {
        title: "Stylish Sunglasses",
        slug: "stylish-sunglasses",
        description: "UV protection sunglasses in trendy style",
        category: "accessories",
        price: 89.99,
        images: ["https://via.placeholder.com/300?text=Sunglasses"],
        stock: 5,
        sizes: ["One Size"],
        colors: ["Black"],
        featured: true,
      },
      {
        title: "Wool Winter Scarf",
        slug: "wool-winter-scarf",
        description: "Warm wool scarf perfect for cold weather",
        category: "accessories",
        price: 34.99,
        images: ["https://via.placeholder.com/300?text=Scarf"],
        stock: 3,
        sizes: ["One Size"],
        colors: ["Gray", "Navy"],
        featured: false,
      },
      {
        title: "Casual Cap",
        slug: "casual-cap",
        description: "Cotton casual cap in various colors",
        category: "accessories",
        price: 24.99,
        images: ["https://via.placeholder.com/300?text=Cap"],
        stock: 2,
        sizes: ["One Size"],
        colors: ["Black", "White", "Navy"],
        featured: false,
      },
    ];

    const savedProducts = await Product.insertMany(products);
    console.log(`✅ Created ${savedProducts.length} sample products`);

    // Create sample orders
    console.log("📦 Creating sample orders...");
    const orders = [];
    const today = new Date();

    for (let i = 0; i < 5; i++) {
      const orderDate = new Date(today);
      orderDate.setDate(today.getDate() - Math.floor(Math.random() * 30));

      const orderProducts = [
        {
          product: savedProducts[Math.floor(Math.random() * savedProducts.length)]._id,
          quantity: Math.floor(Math.random() * 3) + 1,
          price:
            savedProducts[Math.floor(Math.random() * savedProducts.length)].price,
        },
        {
          product: savedProducts[Math.floor(Math.random() * savedProducts.length)]._id,
          quantity: Math.floor(Math.random() * 2) + 1,
          price:
            savedProducts[Math.floor(Math.random() * savedProducts.length)].price,
        },
      ];

      const totalAmount = orderProducts.reduce((sum, p) => sum + p.price * p.quantity, 0);
      const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

      const order = new Order({
        orderNumber: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        user: user1._id,
        products: orderProducts,
        totalAmount,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        createdAt: orderDate,
      });

      orders.push(order);
    }

    await Order.insertMany(orders);
    console.log(`✅ Created ${orders.length} sample orders`);

    console.log("\n✨ Database seeding completed successfully!\n");
    console.log("📊 Summary:");
    console.log("  - Admin user: admin@malefashion.com / Admin@123");
    console.log("  - Sample users: john@example.com, jane@example.com (password: User@123)");
    console.log(`  - Products: ${savedProducts.length}`);
    console.log(`  - Orders: ${orders.length}`);
    console.log("\n🚀 You can now start the server with: npm run dev\n");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
}

// Connect and run
connectDB().then(() => seed());
