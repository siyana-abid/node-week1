
import express from "express";
import mongoose from "mongoose";
import Student from "./models/Student.js";

const app = express();

app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/StudentsDB")
 .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));


// 1. CREATE STUDENT
app.post("/students", async (req, res) => {

    const student = await Student.create(req.body);

    res.json(student);

});


// 2. GET ALL STUDENTS
app.get("/students", async (req, res) => {

    const students = await Student.find();

    res.json(students);

});


// 3. GET SINGLE STUDENT
app.get("/students/:id", async (req, res) => {

    const student = await Student.findById(req.params.id);

    res.json(student);

});


// 4. UPDATE STUDENT
app.put("/students/:id", async (req, res) => {

    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    res.json(student);

});


// 5. DELETE STUDENT
app.delete("/students/:id", async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.json({ message: "Student deleted successfully" });

});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});
