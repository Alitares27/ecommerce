import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";

dotenv.config();

const products = [
  {
    name: "Gaming Laptop",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    price: 1500,
    description: "High-performance gaming laptop with RTX graphics and RGB keyboard."
  },
  {
    name: "Smartphone Pro",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    price: 950,
    description: "Professional smartphone with OLED display and advanced camera."
  },
  {
    name: "Wireless Headphones",
    image: "https://images.unsplash.com/photo-1657223143975-d29d7959a70f?",
    price: 120,
    description: "Noise-cancelling wireless headphones with long battery life."
  },
  {
    name: "Smartwatch",
    image: "https://images.unsplash.com/photo-1696688713460-de12ac76ebc6?",
    price: 200,
    description: "Smartwatch with health tracking and call notifications."
  },
  {
    name: "Mechanical Keyboard",
    image: "https://images.unsplash.com/photo-1626958390898-162d3577f293?",
    price: 85,
    description: "RGB mechanical keyboard with tactile switches for precision typing."
  },
  {
    name: "4K Monitor",
    image: "https://images.unsplash.com/photo-1590212151175-e58edd96185b?",
    price: 400,
    description: "Ultra HD 4K monitor for gaming, design, and productivity."
  },
  {
    name: "Wireless Mouse",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    price: 45,
    description: "Ergonomic wireless mouse with fast response and silent click."
  },
  {
    name: "Bluetooth Speaker",
    image: "https://images.unsplash.com/photo-1589001181560-a8df1800e501?",
    price: 75,
    description: "Portable Bluetooth speaker with deep bass and waterproof design."
  },
  {
    name: "Action Camera",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    price: 250,
    description: "Compact action camera with 4K video recording and stabilization."
  },
  {
    name: "Drone with Camera",
    image: "https://images.unsplash.com/photo-1521405924368-64c5b84bec60?",
    price: 800,
    description: "4K drone with GPS, obstacle avoidance, and auto return home."
  },
  {
    name: "DSLR Camera",
    image: "https://images.unsplash.com/photo-1593449651424-adb56e5001aa?",
    price: 1100,
    description: "Professional DSLR camera for photography enthusiasts."
  },
  {
    name: "External Hard Drive",
    image: "https://images.unsplash.com/photo-1674303440321-707bb3047ec8?",
    price: 90,
    description: "2TB external hard drive with fast USB 3.0 connectivity."
  },
  {
    name: "Smart TV",
    image: "https://images.unsplash.com/photo-1646861039459-fd9e3aabf3fb?",
    price: 600,
    description: "55-inch Smart TV with 4K resolution and integrated streaming apps."
  },
  {
    name: "Office Chair",
    image: "https://images.unsplash.com/photo-1683836810476-d0c670418438?",
    price: 180,
    description: "Ergonomic office chair with lumbar support and adjustable height."
  },
  {
    name: "Desk Lamp",
    image: "https://images.unsplash.com/photo-1526040652367-ac003a0475fe?",
    price: 40,
    description: "LED desk lamp with touch control and brightness adjustment."
  },
  {
    name: "Microwave Oven",
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?",
    price: 250,
    description: "Compact microwave oven with digital controls and grill function."
  },
  {
    name: "Backpack",
    image: "https://images.unsplash.com/photo-1509762774605-f07235a08f1f?",
    price: 60,
    description: "Durable travel backpack with laptop compartment."
  },
  {
    name: "Sneakers",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?",
    price: 95,
    description: "Comfortable running sneakers with breathable mesh fabric."
  },
  {
    name: "Wrist Watch",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    price: 300,
    description: "Luxury wristwatch with stainless steel design and waterproof build."
  },
    {
    name: "Sunglasses",
    image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a",
    price: 150,
    description: "Polarized sunglasses with UV protection and stylish frame."
  }
];

const seedData = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected!");

    console.log("Deleting existing products...");
    await Product.deleteMany();

    console.log("Inserting new products...");
    await Product.insertMany(products);

    console.log("Products seeded successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding products:", error);
    mongoose.connection.close();
  }
};

seedData();
