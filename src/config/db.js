import mongoose from 'mongoose';
import 'dotenv/config';

const MONGODB_URI = process.env.MONGODB_URI;

const connectDB = async () => {
    try{
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to the DB")
    }
    catch(err){
        console.log("Unable to connect to the database");
        throw err;
    }
}

export default connectDB;