import mongoose from "mongoose";

function connectDb() {
    mongoose.connect(process.env.MONGO_DB_URI).then(() => {
        console.log("Conectado exitosamente a la db");
    })
    .catch((err) => {
        console.log(err);
    })
}

export default connectDb;