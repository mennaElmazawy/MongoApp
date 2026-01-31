import { Router } from "express";
import { createAuthor } from "./author.services.js";



const authorRouter=Router()

authorRouter.post("/",createAuthor)

export default authorRouter;