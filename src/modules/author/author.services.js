import { db } from "../../DB/connectionDB.js";


//2.Create an implicit collection by inserting data directly into a new collection named
//“authors”.

export const createAuthor = async (req, res, next) => {
    try {
        const author = req.body;
        if (!author) {
            return  res.status(400).json({ message: "Author is required" })
        }
    
        const result = await db.collection("authors").insertOne(author);
        res.status(201).json({ message: "Author created successfully", author: result });
    } catch (error) {
        res.status(500).json({ message: "Error creating author", error: error.message ,stack:error.stack})

    }
}