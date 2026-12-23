import express from "express";
import { createClub, getClub, getAll, deleteClub, updateClub } from "../controllers/clubsController.js"
const clubsRouter = express.Router();

clubsRouter.get('/', getAll)

clubsRouter.get('/:id', getClub)

clubsRouter.post('/', createClub)

clubsRouter.put('/:id', updateClub)

clubsRouter.delete('/:id', deleteClub)

export default clubsRouter;