const express = require("express");

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Rahul", course: "React", age: 22 },
    { id: 2, name: "Anjali", course: "Node", age: 21 },
    { id: 3, name: "Aman", course: "Js", age: 20 }
];

app.use((req, res, next) => {

    const currentTime = new Date().toLocaleTimeString();

    console.log(`${req.method} ${req.url} - ${currentTime}`);

    next();

});

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Welcome to Student API"
    });

});

app.get("/students", (req, res) => {

    const course = req.query.course;

    if (course) {

        const filteredStudents = students.filter(student =>
            student.course.toLowerCase() === course.toLowerCase()
        );

        return res.json(filteredStudents);

    }

    res.json(students);

});

app.get("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {

        return res.status(404).json({
            success: false,
            message: "Student not found"
        });

    }

    res.json(student);

});

app.post("/students", (req, res) => {

    const newStudent = req.body;

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student added successfully",
        student: newStudent
    });

});

app.put("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {

        return res.status(404).json({
            success: false,
            message: "Student not found"
        });

    }

    student.name = req.body.name;
    student.course = req.body.course;
    student.age = req.body.age;

    res.json({
        success: true,
        message: "Student updated successfully",
        student
    });

});

app.delete("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({
        success: true,
        message: "Student deleted successfully"
    });

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});