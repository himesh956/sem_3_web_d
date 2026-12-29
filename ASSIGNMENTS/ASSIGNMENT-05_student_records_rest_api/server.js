require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Student Records REST API is running", students: "/students" });
});

app.use("/students", studentRoutes);

// unknown route
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// invalid JSON body and other errors
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server running at http://localhost:" + PORT + "/students");
  });
});
