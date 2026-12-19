import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import connectDatabase from "./config/database.js";
import { clientUrl, nodeEnv, port } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: clientUrl, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
if (nodeEnv !== "test") app.use(morgan("dev"));

app.get("/", (_request, response) =>
  response.json({ success: true, name: "ShopSphere API" }),
);
app.use("/api/health", healthRoutes);
app.use((_request, response) =>
  response.status(404).json({ success: false, message: "Route not found" }),
);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDatabase();
    app.listen(port, () =>
      console.log(`API listening on http://localhost:${port}`),
    );
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
