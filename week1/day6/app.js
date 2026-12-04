import express from "express";

const app = express();

app.get("/products", (req, res) => {
    res.send("Get Products");
});

app.post("/products", (req, res) => {
    res.send("Product Created");
});

app.put("/products", (req, res) => {
    res.send("Product Updated");
});

app.delete("/products", (req, res) => {
    res.send("Product Deleted");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
    console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
process.nextTick(() => console.log('4'));
console.log('5');
});


// 1
// 4
// 5
// 2
// 3