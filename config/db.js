import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()



const mongo_URL = process.env.MONGO_URL
const connectDB = async () => {
    try {
        await mongoose.connect(mongo_URL, {
            dbName: "studentManagement"
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);

    }
};

export default connectDB