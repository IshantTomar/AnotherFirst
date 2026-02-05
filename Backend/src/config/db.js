import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONOGODB CONNECTED SUCCESSFULLY")
    } catch (error) {
        console.error("Error connected to Database", error);
        process.exit(0);
    }
};