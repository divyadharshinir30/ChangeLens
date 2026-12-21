import { analyzeDependencies } from "../services/dependencyAnalyzer.js";

/**
 * POST /api/analysis
 * Body: { files: [{ path, content }, ...], changedFiles: ["path1", "path2", ...] }
 *
 * Runs dependency + impact analysis on the provided source files.
 */
export const runAnalysis = (req, res) => {
  try {
    const { files, changedFiles } = req.body;

    // --- Input validation ---
    if (!files || !Array.isArray(files) || files.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Validation error",
        message: "files must be a non-empty array of { path, content } objects.",
      });
    }

    if (
      !changedFiles ||
      !Array.isArray(changedFiles) ||
      changedFiles.length === 0
    ) {
      return res.status(400).json({
        success: false,
        error: "Validation error",
        message:
          "changedFiles must be a non-empty array of file path strings.",
      });
    }

    for (const file of files) {
      if (
        !file ||
        typeof file.path !== "string" ||
        typeof file.content !== "string"
      ) {
        return res.status(400).json({
          success: false,
          error: "Validation error",
          message: "Every file must contain a path and content string.",
        });
      }
    }

    // --- Delegate to dependency analyzer ---
    // analyzeDependencies performs deeper validation (path traversal,
    // file-not-found, parse errors, etc.) and throws on invalid input.
    const result = analyzeDependencies(files, changedFiles);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    // dependencyAnalyzer throws for client errors (bad paths, missing files,
    // parse failures, size limits). Surface them as 400 with the message.
    return res.status(400).json({
      success: false,
      error: "Analysis error",
      message: error.message || "An unexpected error occurred during analysis.",
    });
  }
};
