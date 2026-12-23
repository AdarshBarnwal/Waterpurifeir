import { model, Schema } from "mongoose";

const Services = new Schema({
      heading: {
        type: String
    },
    subHeading: {
        type: String
    },
    sections: [
        {
            img: {
                type: String
            },
            description: {
                type: String
            }
        }
    ]
}, { timestamps: true });

const Services_card = model("Services_card", Services);

export default Services_card;