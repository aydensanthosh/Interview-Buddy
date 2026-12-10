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
app.set("trust proxy", 1);
app.use(express.json());

const normalizeOrigin = (value) => value.trim().replace(/\/+$/, "");

const configuredOrigins = (process.env.FRONTEND_URL || "")
    .split(",")
    .map(normalizeOrigin)
    .filter(Boolean);

const explicitAllowedOrigins = new Set([
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://interview-buddy-murex.vercel.app",
    ...configuredOrigins,
]);

const previewOriginPatterns = [
    /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/i,
    /^https:\/\/(?:[a-z0-9-]+\.)*interview-buddy[a-z0-9-]*\.(?:vercel\.app|pages\.dev|workers\.dev)$/i,
];

function isOriginAllowed(origin) {
    if (!origin) return true;
    const normalized = normalizeOrigin(origin);
    if (explicitAllowedOrigins.has(normalized)) return true;
    return previewOriginPatterns.some((pattern) => pattern.test(normalized));
}

const corsOptions = {
    origin(origin, callback) {
        callback(null, isOriginAllowed(origin));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.use(cookie()); //Minor Bug written cookie instead of cookie()

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});


//routes any api with /api/auth to the auth routes
app.use("/api/auth",authRoutes);
app.use("/api/interview",interviewRoutes);
app.use(errorMiddleware);

module.exports = app;