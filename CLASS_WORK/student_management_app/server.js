const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/college')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: Number,
    branch: String,
    age: Number
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// Insert API
app.post('/insert', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.json({
            message: "Student Inserted Successfully",
            data: student
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Students API
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});