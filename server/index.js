const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 8090;

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Server is running on port " + PORT });
});

// Student Schema
const studentSchema = mongoose.Schema(
  {
    image: String,
    name: String,
    address: String,
    grade: Number,
    class: String,
    homeMobile: String,
    motherName: String,
    fatherName: String,
    motherMobile: String,
    fatherMobile: String,
    isMotherEmployed: Boolean,
    motherEmployerName: String,
    motherJobPosition: String,
    isFatherEmployed: Boolean,
    fatherEmployerName: String,
    fatherJobPosition: String,
    hasSiblings: Boolean,
    sibling1Name: String,
    sibling2Name: String,
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

// Create Student
app.post("/create", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ success: true, message: "Student saved successfully", data: student });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to save student", error: err });
  }
});

// Get all Students
app.get("/getData", async (req, res) => {
  try {
    const students = await Student.find({});
    res.json({ success: true, data: students });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch students", error: err });
  }
});

// Update Student
app.put("/update", async (req, res) => {
  try {
    const { _id, ...rest } = req.body;
    const result = await Student.updateOne({ _id }, rest);
    res.json({ success: true, message: "Student updated successfully", data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to update student", error: err });
  }
});

// Delete Student
app.delete("/delete/:id", async (req, res) => {
  try {
    const result = await Student.deleteOne({ _id: req.params.id });
    res.json({ success: true, message: "Student deleted successfully", data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to delete student", error: err });
  }
});

// Connect to local MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => {
    console.log("Connected to local MongoDB");
    app.listen(PORT, () => console.log("Server running on port " + PORT));
  })
  .catch((err) => console.log("MongoDB connection error:", err));
