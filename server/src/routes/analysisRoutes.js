import express from "express";
import { runAnalysis } from "../controllers/analysisController.js";

const router = express.Router();

/**
 * POST /api/analysis
 * Body: { files: [{ path, content }, ...], changedFiles: ["path1", "path2", ...] }
 */
router.post("/api/analysis", runAnalysis);

export default router;