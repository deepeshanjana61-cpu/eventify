const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running successfully");
});

app.get("/api/welcome", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Event Feedback Management System"
    });
});

app.use("/api/feedback", feedbackRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();