
/**
 * Book Mongoose model
 * - Defines the schema for `Book` documents stored in MongoDB
 * - Exports the compiled model for use in route handlers
 */

const mongoose = require("mongoose")

// Define the schema for a book document
// Fields:
// - bookName: name/title of the book (string, required)
// - countInStock: how many copies are available (number, required)
// - price: sale price for the book (number, required)
const bookSchema = new mongoose.Schema({
    bookName: { 
        type: String, 
        required: [true, "Book name is required"], 
        minlength: 5,
        maxlength: 100},
    countInStock: { type: Number, required: true },
    price: { type: Number, required: true },
});

// Create a virtual `id` field that returns the hex string of _id
// This is useful when sending JSON to clients so they see `id` instead of `_id`.
bookSchema.virtual("id").get(function() {
    return this._id.toHexString();
});

// Adjust JSON conversion behavior:
// - include virtuals (so `id` is present)
// - remove the `__v` version key
// - remove `_id` because `id` is provided
bookSchema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) { delete ret._id }
});

// Export the model named 'Book' -> collection will be 'books' (Mongoose pluralizes)
module.exports = mongoose.model("Book", bookSchema)
