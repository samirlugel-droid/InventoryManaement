/**
 * Books routes
 * - POST   /books       -> create a new book
 * - GET    /books       -> list all books
 * - GET    /books/:id   -> get a single book by id
 * - PUT    /books/:id   -> update a book by id
 * - DELETE /books/:id   -> delete a book by id
 *
 * Each handler uses the exported `Book` model to perform CRUD operations.
 */

const express = require("express")  
const BookModel = require("../models/Book.model")

const router = express.Router()

// Create a new book document
router.post("/", async (req, res) => {
    try {
        // req.body should contain the book fields (bookName, countInStock, price)
        const book = new BookModel(req.body)
        await book.save()
        // Return the created document with HTTP 201
        res.status(201).json(book)
    } catch (error) {
        // Validation errors return HTTP 400
        res.status(400).json({ error: error.message })
    }
})

// List all books
router.get("/", async (req, res) => {
    try {
        const bookList = await BookModel.find()
        res.status(200).json(bookList)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})  

// Get a single book by its id
router.get("/:id", async (req, res) => {
    try {
        const book = await BookModel.findById(req.params.id)
        if (!book) {
            return res.status(404).json({ error: "Book not found" })
        }
        res.status(200).json(book)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// Delete a book by id
router.delete("/:id", async (req, res) => {  
    try {
        const { id } = req.params
        const deletedBook = await BookModel.findByIdAndDelete(id)
        if (!deletedBook) {
            return res.status(404).json({ error: "Book not found" })
        }
        res.status(200).json({ message: "Book deleted successfully" })
    } catch (error) {
        res.status(500).json({ error: error.message })  
    }
})

// Update a book by id. `findByIdAndUpdate` returns the updated document when `{ new: true }`.
router.put("/:id", async (req, res) => {  
    try {
        const { id } = req.params
        const updatedBook = await BookModel.findByIdAndUpdate(id, req.body, { new: true })
        if (!updatedBook) {
            return res.status(404).json({ error: "Book not found" })
        }
        res.status(200).json({ message: "Book updated successfully", book: updatedBook })
    } catch (error) {
        res.status(500).json({ error: error.message })  
    }
})

module.exports = router
