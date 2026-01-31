import { db } from "../../DB/connectionDB.js";



//1.Create an explicit collection named “books” with a validation rule to ensure that each
//document has a non-empty “title” field.

export const createBooksCollection = async (req, res) => {

    try {

        await db.createCollection("books", {

            validator: {
                $jsonSchema: {
                    bsonType: "object",
                    required: ["title"],
                    properties: {
                        title: {
                            bsonType: "string",
                            minLength: 1,
                            description: "title must be a non-empty string"
                        }
                    }
                }
            }
        });

        res.status(201).json({
            message: "Books collection created successfully with validation"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }

};



//4.Create an index on the books collection for the title field.

export const createBookIndex = async (req, res, next) => {
    try {
        const indexName = await db.collection("books").createIndex({ title: 1 });

        res.status(201).json({ message: "Index created on books.title", indexName });
    } catch (error) {

        res.status(500).json({ message: "Error creating index", error: error.message, stack: error.stack })
    }
}


// 5.Insert one document into the books collection.

export const insertBook = async (req, res, next) => {
    try {
        const data = req.body;
        if (!data) {
            return res.status(400).json({ message: "Book data is required" })
        }
        const book = await db.collection("books").insertOne(data);

        res.status(201).json({ message: "Book created successfully", book })
    } catch (error) {
        res.status(400).json({ message: "Error creating book", error: error.message, stack: error.stack })
    }
}

//6.Insert multiple documents into the books collection with at least three records.

export const insertMultipleBooks = async (req, res, next) => {
    try {
        const data = req.body;
        if (!data || !Array.isArray(data) || data.length === 0) {
            return res.status(400).json({ message: " data is required" })

        }
        if (data.length < 3) {
            return res.status(400).json({ message: "at least 3 books data is required" })
        }

        const books = await db.collection("books").insertMany(data);
        res.status(201).json({ message: "Books created successfully", books });
    } catch (error) {
        res.status(400).json({ message: "Error creating books", error: error.message, stack: error.stack })
    }
}


//8.Update the book with title “Future” change the year to be 2022.

export const updateBooks = async (req, res, next) => {
    try {

        const updated = await db.collection("books").updateOne(
            { title: "future" },
            { $set: { year: 2022 } }
        );
        res.status(200).json({ message: "Books updated successfully", updated });
    } catch (error) {
        res.status(400).json({ message: "Error updating books", error: error.message, stack: error.stack })
    }
}

//9.Find a Book with title “Brave New World”.

export const getBookByTitle = async (req, res, next) => {
    try {
        const title = req.query.title;
        if (!title) {
            return res.status(400).json({ message: "Title query parameter is required" });
        }
        const book = await db.collection("books").findOne({ title });
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json({ book });
    } catch (error) {
        res.status(400).json({ message: "Error retrieving book", error: error.message, stack: error.stack })
    }
}


//10.Find all books published between 1990 and 2010.

export const getBooksByYears = async (req, res, next) => {
    try {
        const { from, to } = req.query;
        if (!from || !to) {
            return res.status(400).json({ message: "from and to query parameters are required" });
        }
        const books = await db.collection("books").find({ year: { $gte: parseInt(from), $lte: parseInt(to) } }).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error retrieving books by years", error: error.message, stack: error.stack })
    }

}



//11.Find books where the genre includes "Science Fiction".

export const getBookByGenre = async (req, res, next) => {
    try {
        const { genre } = req.query;
        if (!genre) {
            return res.status(400).json({ message: "Genre query parameter is required" });
        }
        const books = await db.collection("books").find({ genres: genre }).toArray();
        //or const books = await db.collection("books").find({ genres: { $in: [genre] } }).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error retrieving books by genre", error: error.message, stack: error.stack })
    }
}



//12.Skip the first two books, limit the results to the next three, sorted by year in descending

export const skipLimitBooks = async (req, res, next) => {
    try {
        const books = await db.collection("books").find().sort({ year: -1 }).skip(2).limit(3).toArray();  //sorting first then skip and limit
        //or  const books = await db.collection("books").find().skip(2).limit(3).sort({ year: -1 }).toArray();  //skip and limit first then sorting
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error retrieving books with skip and limit", error: error.message, stack: error.stack })
    }
}


//13.Find books where the year field stored as an integer.

export const getBooksByYearsTypeInteger = async (req, res, next) => {
    try {
        const books = await db.collection("books").find({ year: { $type: "int" } }).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error retrieving books by year type integer", error: error.message, stack: error.stack })
    }
}


//14.Find all books where the genres field does not include any of the genres "Horror" or
//"Science Fiction".

export const excludeGenres = async (req, res, next) => {
    try {
        const books = await db.collection("books").find({ genres: { $nin: ["Horror", "science fiction"] } }).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error retrieving books excluding genres", error: error.message, stack: error.stack })
    }
}


//15.Delete all books published before 2000.

export const deleteBooksBeforeYear = async (req, res, next) => {
    try {
        const year = parseInt(req.query.year);
        if (!year || isNaN(year)) {
            return res.status(400).json({ message: "Invalid year parameter" });
        }
        const deleted = await db.collection("books").deleteMany({ year: { $lt: year } });
        if (deleted.deletedCount === 0) {
            return res.status(404).json({ message: `No books found before year ${year}` });
        }
        res.status(200).json({ message: `Books before year ${year} deleted successfully` });
    } catch (error) {
        res.status(400).json({ message: "Error deleting books before year", error: error.message, stack: error.stack })
    }
}


//16.Using aggregation Functions, Filter books published after 2000 and sort them by year
//descending.

export const filterBooks1 = async (req, res, next) => {
    try {
        const books = await db.collection("books").aggregate([
            { $match: { year: { $gt: 2000 } } },
            { $sort: { year: -1 } }
        ]).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error filtering books", error: error.message, stack: error.stack })
    }
}


//17.Using aggregation functions, Find all books published after the year 2000. For each
//matching book, show only the title, author, and year fields.

export const filterBooks2 = async (req, res, next) => {
    try {
        const books = await db.collection("books").aggregate([
            { $match: { year: { $gt: 2000 } } },
            {
                $project: {
                    _id: 0,
                    title: 1,
                    author: 1,
                    year: 1
                }
            }
        ]).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error filtering books", error: error.message, stack: error.stack })
    }
}



//18.Using aggregation functions,break an array of genres into separate documents.



export const filterBooks3 = async (req, res, next) => {
    try {
        const books = await db.collection("books").aggregate([{ $unwind: "$genres" }]).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error filtering books", error: error.message, stack: error.stack })
    }
}


//19.Using aggregation functions, Join the books collection with the logs collection.

export const filterBooks4 = async (req, res, next) => {
    try {
        const books = await db.collection("books").aggregate([{
            $lookup: {
                from: "logs",
                localField: "_id",
                foreignField: "book_id",
                as: "book_logs"
            }
        }]).toArray();
        res.status(200).json({ books });
    } catch (error) {
        res.status(400).json({ message: "Error filtering books", error: error.message, stack: error.stack })
    }
}































