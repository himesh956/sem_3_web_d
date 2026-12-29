const Student = require("../models/Student");

const ALLOWED_FIELDS = ["name", "email", "age", "course", "enrollmentDate"];
const OBJECT_ID = /^[0-9a-fA-F]{24}$/;

// keep only allowed fields from the request body
function pickFields(body) {
  const data = {};
  for (const field of ALLOWED_FIELDS) {
    if (body && body[field] !== undefined) {
      data[field] = body[field];
    }
  }
  if (typeof data.email === "string") {
    data.email = data.email.trim().toLowerCase();
  }
  return data;
}

function handleError(res, err) {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(err.errors).map((e) => e.message)
    });
  }
  if (err.code === 11000) {
    return res.status(400).json({ message: "A student with this email already exists" });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid value for " + err.path });
  }
  console.error(err);
  return res.status(500).json({ message: "Server error" });
}

// POST /students
const createStudent = async (req, res) => {
  try {
    const data = pickFields(req.body);

    if (typeof data.email === "string") {
      const existing = await Student.findOne({ email: data.email });
      if (existing) {
        return res.status(400).json({ message: "A student with this email already exists" });
      }
    }

    const student = await Student.create(data);
    res.status(201).json(student);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /students and GET /students?minAge=20
const getStudents = async (req, res) => {
  try {
    const filter = {};

    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ message: "minAge must be a number" });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter);
    res.status(200).json(students);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /students/:id
const getStudentById = async (req, res) => {
  try {
    if (!OBJECT_ID.test(req.params.id)) {
      return res.status(400).json({ message: "Invalid student id" });
    }
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(student);
  } catch (err) {
    handleError(res, err);
  }
};

// PUT /students/:id  (uses $set)
const updateStudent = async (req, res) => {
  try {
    if (!OBJECT_ID.test(req.params.id)) {
      return res.status(400).json({ message: "Invalid student id" });
    }

    const data = pickFields(req.body);
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: "Send at least one field to update: " + ALLOWED_FIELDS.join(", ") });
    }

    if (typeof data.email === "string") {
      const clash = await Student.findOne({ email: data.email, _id: { $ne: req.params.id } });
      if (clash) {
        return res.status(400).json({ message: "A student with this email already exists" });
      }
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(student);
  } catch (err) {
    handleError(res, err);
  }
};

// DELETE /students/:id
const deleteStudent = async (req, res) => {
  try {
    if (!OBJECT_ID.test(req.params.id)) {
      return res.status(400).json({ message: "Invalid student id" });
    }
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted", student: student });
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { createStudent, getStudents, getStudentById, updateStudent, deleteStudent };
