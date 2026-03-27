const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Replace 'manthan' with your database name
        const conn = await mongoose.connect('mongodb://127.0.0.1:27017/manthan');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;