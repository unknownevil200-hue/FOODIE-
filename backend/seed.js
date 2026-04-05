const mongoose = require('mongoose');
require('dotenv').config();
const foodModel = require('./models/foodModel');

const foodData = [
  {
    name: "Greek salad",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 600,
    image: "/food_1.png",
    category: "Salad"
  },
  {
    name: "Veg salad",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 900,
    image: "/food_2.png",
    category: "Salad"
  },
  {
    name: "Clover Salad",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 800,
    image: "/food_3.png",
    category: "Salad"
  },
  {
    name: "Chicken Salad",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 1200,
    image: "/food_4.png",
    category: "Salad"
  },
  {
    name: "Lasagna Rolls",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 700,
    image: "/food_5.png",
    category: "Rolls"
  },
  {
    name: "Peri Peri Rolls",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 600,
    image: "/food_6.png",
    category: "Rolls"
  },
  {
    name: "Chicken Rolls",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 1000,
    image: "/food_7.png",
    category: "Rolls"
  },
  {
    name: "Veg Rolls",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 750,
    image: "/food_8.png",
    category: "Rolls"
  },
  {
    name: "Ripple Ice Cream",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 700,
    image: "/food_9.png",
    category: "Deserts"
  },
  {
    name: "Fruit Ice Cream",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 650,
    image: "/food_10.png",
    category: "Deserts"
  },
  {
    name: "Jar Ice Cream",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 1250,
    image: "/food_11.png",
    category: "Deserts"
  },
  {
    name: "Vanilla Ice Cream",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 600,
    image: "/food_12.png",
    category: "Deserts"
  },
  {
    name: "Chicken Sandwich",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 600,
    image: "/food_13.png",
    category: "Sandwich"
  },
  {
    name: "Vegan Sandwich",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 900,
    image: "/food_14.png",
    category: "Sandwich"
  },
  {
    name: "Grilled Sandwich",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 800,
    image: "/food_15.png",
    category: "Sandwich"
  },
  {
    name: "Bread Sandwich",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 1200,
    image: "/food_16.png",
    category: "Sandwich"
  },
  {
    name: "Cup Cake",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 700,
    image: "/food_17.png",
    category: "Cake"
  },
  {
    name: "Vegan Cake",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 600,
    image: "/food_18.png",
    category: "Cake"
  },
  {
    name: "Butterscotch Cake",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 1000,
    image: "/food_19.png",
    category: "Cake"
  },
  {
    name: "Sliced Cake",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 750,
    image: "/food_20.png",
    category: "Cake"
  },
  {
    name: "Garlic Mushroom",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 700,
    image: "/food_21.png",
    category: "Pure Veg"
  },
  {
    name: "Fried Cauliflower",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 650,
    image: "/food_22.png",
    category: "Pure Veg"
  },
  {
    name: "Mix Veg Pulao",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 1250,
    image: "/food_23.png",
    category: "Pure Veg"
  },
  {
    name: "Rice Zucchini",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 600,
    image: "/food_24.png",
    category: "Pure Veg"
  },
  {
    name: "Cheese Pasta",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 600,
    image: "/food_25.png",
    category: "Pasta"
  },
  {
    name: "Tomato Pasta",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 900,
    image: "/food_26.png",
    category: "Pasta"
  },
  {
    name: "Creamy Pasta",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 800,
    image: "/food_27.png",
    category: "Pasta"
  },
  {
    name: "Chicken Pasta",
    description: "Food provides essential nutrients for overall health and well-being",
    price: 1200,
    image: "/food_28.png",
    category: "Pasta"
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/food-delivery');
    await foodModel.deleteMany({});
    await foodModel.insertMany(foodData);
    console.log('Database seeded successfully');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

seedDatabase();