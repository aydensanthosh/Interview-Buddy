//installing dependencies
const cors =require('cors')
const express = require("express");
const app=express();
// const jwt = require('jsonwebtoken');
const cookie=require('cookie-parser');

//importing routes
const authRoutes= require("./routes/auth.routes");
const interviewRoutes= require("./routes/interview.routes");
const errorMiddleware = require("./middlewares/error.middleware");

//using dependencies
app.use(express.json());
const allowedOrigins = [
    "http://localhost:5173",
    "https://interview-buddy-murex.vercel.app",
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials:true
}))
app.use(cookie()); //Minor Bug written cookie instead of cookie()


//routes any api with /api/auth to the auth routes
app.use("/api/auth",authRoutes);
app.use("/api/interview",interviewRoutes);
app.use(errorMiddleware);

module.exports = app;