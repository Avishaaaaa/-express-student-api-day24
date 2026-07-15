const express = require("express");
const app = express();

app.use((req, res, next) => {
    console.log("Middleware Executed");
    next();
});

app.get("/", (req, res) => {
  res.send("Hello, welcome to the express server!");
});

app.get("/about", (req, res) => {
  res.send("This is the about page of the express server.");
});

app.get("/contact", (req, res) => {
  res.send("This is the contact page of the express server.");
});     

app.get("/student/:id", (req, res) => {
    res.send(req.params.id);
});

app.get("/student-info/:id", (req, res) => {
    res.send("Student ID is : " + req.params.id);
});

app.get("/students/:course/:id", (req, res) => {
    res.send(
        "Course: " +
        req.params.course +
        " ID: " +
        req.params.id
    );
});

app.get("/search", (req, res) => {
    res.send(req.query.name);
});

app.get("/searchonly", (req, res) => {
    res.send(
        "Name: " +
        req.query.name +
        " Age: " +
        req.query.age
    );
});

app.get("/user", (req, res) => {
    res.json({
        name: "Avisha",
        age: 19,
        city: "Dehradun",
        course: "B.Tech"
    });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});



