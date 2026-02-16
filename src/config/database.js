// config/database.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/project-management';
        
        const conn = await mongoose.connect(mongoURI);
        
        console.log(` MongoDB conectado: ${conn.connection.host}`);
        console.log(` Base de datos: ${conn.connection.name}`);

    } catch (error) {
        console.error(' Error conectando a MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;