const express = require("express");
const app = express();

const userRoutes = require("./routes/userRoutes");
const logger = require("./middleware/logger");

const PORT = 3000;

// Built-in middleware
app.use(express.json());

// Custom middleware
app.use(logger);

// Routes
app.get("/", (req, res) => {
    res.json({
        message: "Server Running",
        time: new Date()
    });
});

// User routes
app.use("/users", userRoutes);

// Login route
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({
            message: "All fields required",
            time: new Date()
        });
    }

    if (email === "admin@gmail.com" && password === "1234") {
        return res.json({
            message: "Login Success",
            time: new Date()
        });
    }

    res.json({
        message: "Invalid Credentials",
        time: new Date()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});