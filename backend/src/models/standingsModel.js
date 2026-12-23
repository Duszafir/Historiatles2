import mongoose, { mongo } from "mongoose";

const standingSchema = new mongoose.Schema({
    year: {
        type: Number,
        required: true
    },
    divisions: {
        type: String,
        required: true
    },
    club: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Club",
        required: true
    },
    played: Number,
    won: Number,
    drawn: Number,
    lost: Number,
    goalsFor: Number,
    goalsAgainst: Number,
    points: Number
})

const Standing = new mongoose.model('Standing', standingSchema);
export default Standing;