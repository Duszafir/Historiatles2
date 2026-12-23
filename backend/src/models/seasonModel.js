import mongoose from "mongoose";

const seasonSchema = new mongoose.Schema({
    year: {
        type: Number,
        required: true
    },
    divisions: {
        type: [String],
        required: true
    }
})

const Season = new mongoose.model('Season', seasonSchema);
export default Season;