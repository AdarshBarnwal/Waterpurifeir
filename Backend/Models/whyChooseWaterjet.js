
import { Schema, model } from "mongoose";

const whyChooseWaterjetSchema = new Schema({
    heading: {
        type: String
    },
    subHeading: {
        type: String
    },
    sections: [
        {
            title: {
                type: String
            },
            description: {
                type: String
            }
        }
    ]
}, { timestamps: true });

export default model("WhyChooseWaterjet", whyChooseWaterjetSchema);
