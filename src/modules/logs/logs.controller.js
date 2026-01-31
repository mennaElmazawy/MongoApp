import { Router } from "express";
import { createlogsCollection, insertLogs } from "./logs.services.js";


const logsRouter=Router()

logsRouter.post("/capped",createlogsCollection)
logsRouter.post("/",insertLogs)

export default logsRouter;