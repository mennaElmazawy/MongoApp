

import express from 'express'
import {checkConnectionDB} from './DB/connectionDB.js'
import booksRouter from './modules/books/books.controller.js'
import authorRouter from './modules/author/author.controller.js'
import logsRouter from './modules/logs/logs.controller.js'

const app = express()
const port = 3000




const bootstrap = () => {


    app.use(express.json())

    checkConnectionDB();

    app.use("/collection/books",booksRouter)
    app.use("/collection/authors",authorRouter)
    app.use("/collection/logs",logsRouter)



    app.use("{/*demo}", (req, res, next) => {

        res.status(404).json({ message: `Url ${req.originalUrl} Not found` })
    })

    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}

export default bootstrap;