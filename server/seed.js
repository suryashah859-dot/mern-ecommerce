import 'dotenv/config';
import mongoose from 'mongoose';
import {connectDB} from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
const demo=[
{name:'Everyday Backpack',description:'A lightweight backpack with a padded laptop sleeve and useful pockets.',price:2499,image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900',category:'Accessories',brand:'Northline',countInStock:18},
{name:'Minimal Sneakers',description:'Versatile everyday sneakers designed for comfort and simple styling.',price:3299,image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900',category:'Footwear',brand:'Stride',countInStock:24},
{name:'Classic Wristwatch',description:'A timeless watch with a clean dial and comfortable strap.',price:4599,image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',category:'Accessories',brand:'Moment',countInStock:12},
{name:'Wireless Headphones',description:'Over-ear headphones for music, calls, and focused work.',price:5999,image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',category:'Electronics',brand:'Soundform',countInStock:15},
{name:'Ceramic Coffee Mug',description:'A sturdy ceramic mug for coffee or afternoon tea.',price:699,image:'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900',category:'Home',brand:'Dailyware',countInStock:40},
{name:'Modern Desk Lamp',description:'A compact desk lamp for a calm and productive workspace.',price:1899,image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900',category:'Home',brand:'Luma',countInStock:10}
];
try {
  await connectDB();
  if (!(await User.findOne({ email: 'admin@example.com' }))) {
    await User.create({
      name: 'Store Admin',
      email: 'admin@example.com',
      password: process.env.ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log('Admin created: admin@example.com');
  }
  if (!(await Product.countDocuments())) {
    await Product.insertMany(demo);
    console.log('Sample products inserted.');
  } else {
    console.log('Products already exist; seed skipped.');
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}