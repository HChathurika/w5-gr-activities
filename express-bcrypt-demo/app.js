const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());

// 1️⃣ CONNECT TO MONGODB
mongoose
  .connect("mongodb://localhost:27017/auth-demo")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// 2️⃣ USER MODEL
const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model("User", userSchema);

// 3️⃣ REGISTRATION ROUTE (THIS IS THE PART YOU ASKED ABOUT)
app.post("/api/users", async (req, res) => {
  const { username, password } = req.body;

  try {
    // 🔹 Generate a salt
    const salt = await bcrypt.genSalt(10);

    // 🔹 Hash the password
    const hashedPassword = await bcrypt.hash(password, salt);

    // 🔹 Save to database
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// 4️⃣ START SERVER
app.listen(3001, () => console.log("Server running on port 3001"));
