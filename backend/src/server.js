import express from "express";
import mongoose from "mongoose";
import tasksRouter from "./routes/tasks.js"
import authRouter from "./routes/auth.js"
import aiRouter from "./routes/ai.js"
import cors from "cors"
import requireAuth from "./middlewares/auth.js";
import aiRateLimiter from "./middlewares/rateLimit.js";
import workSpaceRouter from "./routes/workSpace.js"
import http from "http";

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(cors())

// Middleware runs during request processing.
// It can inspect the request, prepare data, send a response, or pass control onward.
app.use((req, res, next) => {

  if(req.path.startsWith('/api')) {
    console.log('Internal API:')
  }
  console.log("Received: ", req.method, req.path);
  next();
});

app.get("/", (req, res) => {
  res.json({
    text: "Hello!!!"
  })
})

app.get("/api/health", (req, res) => {
  res.json({
    application: "PulseWorks AI",
    status: "running"
  });
});

// import requireAuth from "./middlewares/auth.js";
app.use("/api/tasks", requireAuth, tasksRouter);
app.use("/api/auth", authRouter);
app.use("/api/ai", requireAuth, aiRateLimiter, aiRouter);
app.use("/api/workspace", requireAuth, workSpaceRouter);


// Error handler — must come after all the routes.
// Errors thrown in routes and middlewares (e.g. multer) end up here.
app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "File is too large (max 5 MB)" });
  }
  if (err.name === "MulterError" || err.status === 400) {
    return res.status(400).json({ message: err.message });
  }
  if (err.name === "CastError") {
    return res.status(404).json({ message: "Not found" });
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("Connected to MongoDB :)");
    server.listen(3000, () => {
      console.log(`Server running at http://localhost:3000`);
    });
  } catch (error) {
    console.error("Could not start the application:", error.message);
    process.exit(1);
  }
}

startServer();
export default server;