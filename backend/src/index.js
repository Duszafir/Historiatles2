import express from "express";
import "dotenv/config";
import connectDb from "./db/db.js"
import clubsRouter from './routes/clubsRoute.js'
let PORT = process.env.PORT || 3000;

const app = express();
connectDb();

app.use(express.json());

app.get("/", (req,res) => {
    res.send("<h1>Arriba</h1>");
})

app.use('/clubs', clubsRouter)

app.listen(PORT, () => {
    console.log(`Escuchando  en http://localhost:${PORT}`)
})