const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/registrationDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema & Model
const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model("users", UserSchema);

// Route to Register User
app.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.json({ message: "User Registered Successfully!" });
});

// Start Server
app.listen(4000, () => console.log("Server running on port 4000"));
