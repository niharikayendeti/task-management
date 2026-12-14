const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errormiddleware");

dotenv.config();

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Task Management API Running Successfully");
});

// Task routes
app.use("/api/tasks", taskRoutes);
// Handle undefined routes
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
// Error middleware
app.use(errorMiddleware);

// Start Server
const startServer = async() => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
};

startServer();