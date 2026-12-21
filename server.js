
const express = require("express");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
require("dotenv").config();

const { validStudent } = require("./validation");

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(express.json({ limit: "20kb" }));

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false
}));

// Sample student data
const students = [
    {
        id: 1,
        name: "Ali",
        semester: 4
    },
    {
        id: 2,
        name: "Sara",
        semester: 3
    }
];

// Authentication middleware
function authenticate(req, res, next) {
    const token = req.headers.authorization;

    if (!process.env.API_TOKEN ||
        token !== `Bearer ${process.env.API_TOKEN}`) {
        return res.status(401).json({
            message: "Unauthorized access"
        });
    }

    next();
}

// Health endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Student API is running"
    });
});

// Create student
app.post("/students", authenticate, (req, res) => {
    if (!validStudent(req.body)) {
        return res.status(400).json({
            message: "Invalid student input"
        });
    }

    const student = {
        id: students.length + 1,
        name: req.body.name.trim(),
        semester: req.body.semester
    };

    students.push(student);

    res.status(201).json({
        message: "Student created successfully",
        student
    });
});

// Get student by ID
app.get("/students/:id", authenticate, (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid student ID"
        });
    }

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

// Generic error handler
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: "Invalid JSON input"
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
});

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
