import express from "express";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import connectDB from "./db.js";
import User from "./User.js";
import auth, { adminOnly } from "./auth.js";
import upload from "./upload.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB connection
connectDB();


// 1. REGISTER ADMIN

app.post("/register", async (req, res) => {

    try {

        const { name, email, username, password } = req.body;

        const existingAdmin = await User.findOne({ role: "admin" });

        if (existingAdmin) {
            return res.status(403).json({
                message: "Admin already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await User.create({
            name,
            email,
            username,
            password: hashedPassword,
            role: "admin"
        });

        res.status(201).json({
            message: "Admin registered",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// 2. LOGIN

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const admin = await User.findOne({
            email,
            role: "admin"
        });

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Wrong password"
            });
        }

        const token = jwt.sign(
            { id: admin._id, role: admin.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// 3. CREATE USER

app.post("/users", auth, adminOnly, upload.single("photo"), async (req, res) => {

    try {

        const { name, email, username } = req.body;

        const user = await User.create({
            name,
            email,
            username,
            photo: req.file ? req.file.filename : null,
            role: "user"
        });

        res.status(201).json({
            message: "User created",
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// 4. GET ALL USERS

app.get("/users", auth, adminOnly, async (req, res) => {

    try {

        const users = await User.find({ role: "user" });

        res.json(users);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// 5. GET SINGLE USER

app.get("/users/:id", auth, adminOnly, async (req, res) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const user = await User.findOne({
            _id: req.params.id,
            role: "user"
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// 6. UPDATE USER

app.put("/users/:id", auth, adminOnly, upload.single("photo"), async (req, res) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const updateData = {
            name: req.body.name,
            email: req.body.email,
            username: req.body.username
        };

        Object.keys(updateData).forEach(key => {
            if (updateData[key] === undefined) {
                delete updateData[key];
            }
        });

        if (req.file) {
            updateData.photo = req.file.filename;
        }

        const user = await User.findOneAndUpdate(
            { _id: req.params.id, role: "user" },
            updateData,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User updated",
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// 7. DELETE USER

app.delete("/users/:id", auth, adminOnly, async (req, res) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const user = await User.findOneAndDelete({
            _id: req.params.id,
            role: "user"
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// SERVER

const PORT = process.env.PORT || 5001;

connectDB().then(() => {

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

});