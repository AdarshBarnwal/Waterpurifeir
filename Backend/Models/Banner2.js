import { Schema, model } from "mongoose";

const bannerSchema = new Schema({
    url: {
        type: String,
        required: true
    }
});

export default model("Banner2", bannerSchema);
