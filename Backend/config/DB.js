import { connect } from "mongoose";

const connectDB = async () => {
    try {
        await connect("mongodb://127.0.0.1:27017/waterjet");
        // await connect("mongodb+srv://adrashmk122_db_user:QENqZ0YrLRgirgcm@cluster0.e74qiam.mongodb.net/")
        console.log("MongoDB Connected ✅");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

export default connectDB;
