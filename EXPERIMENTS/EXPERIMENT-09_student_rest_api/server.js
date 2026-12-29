const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rollNo: { type: String, required: true, unique: true, trim: true },
    branch: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);
const Student = mongoose.model("Student", studentSchema);

function handleError(res, err) {
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "Roll number already exists" });
  }
  console.error(err);
  return res.status(500).json({ message: "Server error" });
}

function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid student id" });
  }
  next();
}

// POST /students - add a new student
app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /students - retrieve all students
app.get("/students", async (req, res) => {
  try {
    res.status(200).json(await Student.find());
  } catch (err) {
    handleError(res, err);
  }
});

// GET /students/:id - retrieve one student
app.get("/students/:id", checkId, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
  } catch (err) {
    handleError(res, err);
  }
});

// PUT /students/:id - update a student by id
app.put("/students/:id", checkId, async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
  } catch (err) {
    handleError(res, err);
  }
});

// DELETE /students/:id - delete a student by id
app.delete("/students/:id", checkId, async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json({ message: "Student deleted", student });
  } catch (err) {
    handleError(res, err);
  }
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB: " + MONGO_URI);
    app.listen(PORT, () => {
      console.log("Server running at http://localhost:" + PORT + "/students");
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
