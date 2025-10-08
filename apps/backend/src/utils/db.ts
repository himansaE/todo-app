import mongoose from "mongoose";

export const connectToDatabase = () => {
    const mongoDBUri = process.env.MONGO_URL;
    
    if (!mongoDBUri) {
      console.error('MONGO_URL environment variable is not set.');
      process.exit(1);
    }
    mongoose.connect(mongoDBUri, {
     autoCreate: true,
      autoIndex: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      forceServerObjectId: true,
    
    }).then(() => {
      console.log('Connected to MongoDB');
    }).catch((err) => {
      console.error('Failed to connect to MongoDB', err);
      process.exit(1);
    });

    mongoose.connection.on('disconnected', () => {
      console.error('MongoDB connection lost. Reconnecting...');
    });

    return mongoose.connection;
}