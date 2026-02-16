// 1. Import required packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// 2. Create express app
const app = express();

// 3. Middleware (VERY IMPORTANT)
app.use(cors());
app.use(express.json()); // to read JSON data

// 4. Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/crudDB")
  .then(() => console.log("Database Connected"))
  .catch((err) => console.log(err));

// 5. Create Schema
const StudentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
});

// 6. Create Model
const Student = mongoose.model("Student", StudentSchema);

// 7. POST – Add student
app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.send("Student added successfully");
  } catch (error) {
    res.status(500).send(error);
  }
});

// 8. GET – Fetch all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).send(error);
  }
});

// 9. Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

