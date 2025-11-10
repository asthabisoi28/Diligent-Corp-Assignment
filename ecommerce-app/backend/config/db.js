// backend/config/db.js
const mongoose = require('mongoose');

// Fail fast on DB operations if not connected, so routes can return 500 instead of hanging
mongoose.set('bufferCommands', false);

const connectDB = async () => {
    let uri = process.env.MONGO_URI;
    const isValid = typeof uri === 'string' && (uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://'));
    if (!isValid) {
        console.warn('MONGO_URI is missing or invalid. Falling back to mongodb://127.0.0.1:27017/ecommerce');
        uri = 'mongodb://127.0.0.1:27017/ecommerce';
    }
    try {
        const conn = await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`MongoDB connection error: ${err.message}`);
        // Do not exit the process; allow the server to run and return 500s on DB-backed routes
    }
};

module.exports = connectDB;
