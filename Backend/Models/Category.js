import { Schema, model } from "mongoose";

const categorySchema = new Schema({
    image: String,
    capacity:String
});

export default model("Category", categorySchema);
