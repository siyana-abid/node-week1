
import express from "express";
import multer from "multer";

const app = express();

// Middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log("Request received");
    next();
});

// GET route
app.get("/products", (req, res) => {
    res.send("Get all products");
});

// POST route
app.post("/products", (req, res) => {
    res.send("Product created");
});

// Multer
const upload = multer({
    dest: "uploads/"
});

// File upload
app.post("/upload", upload.single("image"), (req, res) => {
    res.send("File uploaded successfully");
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
