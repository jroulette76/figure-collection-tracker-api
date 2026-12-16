import express, { Request, Response } from "express";
import figureRoutes from "./api/v1/routes/figureRoutes";
import categoryRoutes from "./api/v1/routes/categoryRoutes";
import collectionRoutes from "./api/v1/routes/collectionRoutes";
import userRoutes from "./api/v1/routes/userRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";
import { consoleLogger } from "./api/v1/middleware/logger";


const app = express();

app.use(consoleLogger);

app.use(express.json());

app.use("/api/v1/figures", figureRoutes);

app.use("/api/v1/categories", categoryRoutes);

app.use("/api/v1/collections", collectionRoutes);

app.use("/api/v1/users", userRoutes);

app.use("/api/v1/admin", adminRoutes);

app.get("/api/v1/health", (_req: Request, res: Response) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

app.use(errorHandler);

export default app;
