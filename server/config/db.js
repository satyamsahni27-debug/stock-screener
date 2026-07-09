import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`[Database] MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database Error] Connection failed: ${error.message}`);
    process.exit(1); // प्रोसेस को बंद करें अगर कनेक्शन फेल हो जाए
  }
};

// डेटाबेस डिस्कनेक्ट होने पर मॉनिटर करें
mongoose.connection.on('disconnected', () => {
  console.warn('[Database] Lost MongoDB connection. Attempting reconnection...');
});

mongoose.connection.on('error', (err) => {
  console.error(`[Database Error] Runtime exception: ${err}`);
});

export default connectDB;