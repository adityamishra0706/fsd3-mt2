const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGO_URI environment variable is not defined');
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: 'CampusComplaintDB',
  });

  console.log(`MongoDB connected: ${conn.connection.host} (DB: ${conn.connection.name})`);
  return conn;
};

module.exports = connectDB;
