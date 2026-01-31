import { ObjectId } from "mongodb";
import { db } from "../../DB/connectionDB.js";



//3.Create a capped collection named “logs” with a size limit of 1MB. 

export const createlogsCollection = async (req, res, next) => {
    try {
        await db.createCollection("logs", {
            capped: true,
            size: 1024 * 1024 
        });

        res.status(201).json({
            message: "Capped logs collection created "
        });
    } catch (error) {
        res.status(400).json({ error: error.message });

    }
}


//7. Insert a new log into the logs collection.

export const insertLogs = async (req, res, next) => {
    try {
        const data = req.body;
        if (!data) {
            return res.status(400).json({ message: "Log data is required" });
        }
        const log = await db.collection("logs").insertOne({book_id: new ObjectId(data.book_id), action: data.action,});
        res.status(201).json({ message: "Log inserted successfully", log });
    } catch (error) {
        res.status(400).json({ message: "Error inserting log", error: error.message, stack: error.stack });
    }
}