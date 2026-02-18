/**
 * Main application entry point
 * - Creates an Express app
 * - Connects to MongoDB using Mongoose
 * - Mounts route handlers
 *
 * Environment variables:
 * - `CONNECTION_STRING` in `.env` (used by mongoose.connect)
 */

const express = require("express")
const app = express()
const port = 3000
const mongoose = require("mongoose")

// Use public DNS resolvers (Cloudflare / Google) to avoid local ISP DNS issues
const dns = require("dns"); 
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Native driver imports are available if needed elsewhere in the app
const { MongoClient, ServerApiVersion } = require('mongodb');
const bookRouter = require("./routes/books.routes")

require("dotenv").config()

// Parse JSON bodies for incoming requests
app.use(express.json())

// Mount the books router at /books (handles POST/GET/PUT/DELETE)
app.use("/books", bookRouter)

// Connect to MongoDB using the connection string from .env
// The connection should be established before performing database operations
const connectionString = process.env.CONNECTION_STRING
mongoose.connect(connectionString)       
    .then(() => {
        console.log("Connected to MongoDB ^_^")     
    })
    .catch((error) => {
        // Connection errors are logged; routes should handle DB unavailability gracefully
        console.error("Error connecting to MongoDB:", error)
    })

// Start HTTP server
app.listen(port, () => {
    console.log(`Server is running on port ${port}` )
})
