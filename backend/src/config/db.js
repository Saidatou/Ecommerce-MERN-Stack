import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/xecomm`)
        console.log("database connected successfully.")
    } catch (error) {
        console.log("Connection failed.")
        process.exit(1)
        
    }
}

