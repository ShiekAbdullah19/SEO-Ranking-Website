import mongoose from "mongoose";

const connectDB = async () => {
    mongoose.connection.on("connected", () => console.log("MongoDB connected"));
    
    // Render variable (MONGO_URI) illa local variable (MONGODB_URI) illa direct string... edhu irundhalum connect aydum!
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI || "mongodb+srv://abdullahaasif1928_db_user:Abdullah_1928@cluster0.ixwwpoa.mongodb.net/test?appName=Cluster0";
    
    await mongoose.connect(uri);
};

export default connectDB;