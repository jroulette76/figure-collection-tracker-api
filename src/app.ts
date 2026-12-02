import express, { Request, Response } from "express";
import figureRoutes from "./api/v1/routes/figureRoutes";

const app = express();

app.use(express.json());

app.use("/api/v1/figures", figureRoutes);

app.get("/api/v1/health", (_req: Request, res: Response) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

export default app;
