const express = require("express");

const app = express();
const PORT = 3000;

// Middleware: read JSON from request bodies
app.use(express.json());

// In-memory "database"
let students = [
  {
    id: 1,
    name: "Nahom Chernet",
    email: "nahom@csec.dev",
    course: "Frontend Development",
  },
  {
    id: 2,
    name: "Hana Tesfaye",
    email: "hana@csec.dev",
    course: "Backend Development",
  },
  {
    id: 3,
    name: "Dawit Alemu",
    email: "dawit@csec.dev",
    course: "Cybersecurity",
  },
];
let nextId = 4;

// Helper: check required fields
const validateStudent = (body) => {
  const errors = [];
  if (!body.name || body.name.trim() === "") errors.push("name is required");
  if (!body.email || !body.email.includes("@"))
    errors.push("a valid email is required");
  if (!body.course || body.course.trim() === "")
    errors.push("course is required");
  return errors;
};

// Home route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Student Management API is running" });
});

// READ all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// READ one student
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res
      .status(404)
      .json({ error: `Student with id ${req.params.id} not found` });
  }

  res.status(200).json(student);
});

// CREATE a student
app.post("/students", (req, res) => {
  const errors = validateStudent(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const newStudent = {
    id: nextId++,
    name: req.body.name.trim(),
    email: req.body.email.trim(),
    course: req.body.course.trim(),
  };
  students.push(newStudent);

  res.status(201).json(newStudent);
});

// UPDATE a student
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res
      .status(404)
      .json({ error: `Student with id ${req.params.id} not found` });
  }

  const errors = validateStudent(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  student.name = req.body.name.trim();
  student.email = req.body.email.trim();
  student.course = req.body.course.trim();

  res.status(200).json(student);
});

// DELETE a student
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = students.some((s) => s.id === id);

  if (!exists) {
    return res
      .status(404)
      .json({ error: `Student with id ${req.params.id} not found` });
  }

  students = students.filter((s) => s.id !== id);
  res.status(200).json({ message: `Student ${id} deleted` });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Server errors (for example, broken JSON in the request)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
