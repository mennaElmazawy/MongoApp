import { Router } from "express";
import * as Books from "./books.services.js";


const booksRouter = Router()

booksRouter.post("/", Books.createBooksCollection)
booksRouter.post("/index", Books.createBookIndex)
booksRouter.post("/books", Books.insertBook)
booksRouter.post("/batch", Books.insertMultipleBooks)
booksRouter.patch("/future",Books.updateBooks )
booksRouter.get("/title",Books.getBookByTitle )
booksRouter.get("/year",Books.getBooksByYears )
booksRouter.get("/genre", Books.getBookByGenre )
booksRouter.get("/skip-limit", Books.skipLimitBooks )
booksRouter.get("/year-integer", Books.getBooksByYearsTypeInteger )
booksRouter.get("/exclude-genres",Books.excludeGenres )
booksRouter.delete("/before-year",Books.deleteBooksBeforeYear )
booksRouter.get("/aggregate1",Books.filterBooks1 )
booksRouter.get("/aggregate2",Books.filterBooks2 )
booksRouter.get("/aggregate3",Books.filterBooks3 )
booksRouter.get("/aggregate4",Books.filterBooks4 )
export default booksRouter;