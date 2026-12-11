
import express from "express";
import multer from "multer";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log("Request received");
    next();
});

app.get("/products", (req, res) => {
    res.send("Get all products");
});

app.post("/products", (req, res) => {
    res.send("Product created");
});

const upload = multer({
    dest: "uploads/"
});

app.post("/upload", upload.single("image"), (req, res) => {
    res.send("File uploaded successfully");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
