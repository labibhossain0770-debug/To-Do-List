import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/task.routes.js";
import { errorHandler } from "./middlewares/error.middlewares.js";



const app = express();

// 1. Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// 2. Routes
app.get("/", (_req: Request, res: Response) => {
  res.json({ status: "ok", message: "To-Do List API is running" });
});

app.use("/api/tasks", taskRoutes);

// 3. Error Handler (MUST be after routes)
app.use(errorHandler);

// 4. Start Server
const PORT = process.env.PORT || 3000;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
