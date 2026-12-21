
import { parse } from "@babel/parser";
import path from "path";

// Extract imported file paths from JavaScript code
function extractDependencies(content) {
  const dependencies = [];

  try {
    const ast = parse(content, {
      sourceType: "unambiguous",
      plugins: ["jsx", "typescript"]
    });

    for (const node of ast.program.body) {
      if (
        node.type === "ImportDeclaration" ||
        node.type === "ExportNamedDeclaration" ||
        node.type === "ExportAllDeclaration"
      ) {
        if (node.source && node.source.value) {
          dependencies.push(node.source.value);
        }
      }
    }
  } catch (error) {
    throw new Error(`Unable to parse JavaScript file: ${error.message}`);
  }

  return dependencies;
}

// Resolve relative imports to files in the uploaded project
function resolveDependency(importPath, currentFile, fileMap) {
  if (!importPath.startsWith(".")) {
    return null;
  }

  const directory = path.posix.dirname(currentFile);
  const resolved = path.posix.normalize(
    path.posix.join(directory, importPath)
  );

  const candidates = [
    resolved,
    `${resolved}.js`,
    `${resolved}.jsx`,
    `${resolved}.ts`,
    `${resolved}.tsx`,
    `${resolved}/index.js`,
    `${resolved}/index.jsx`
  ];

  return candidates.find(candidate => fileMap.has(candidate)) || null;
}

// Main dependency analysis function
export function analyzeDependencies(files, changedFiles) {
  if (!Array.isArray(files) || files.length === 0) {
    throw new Error("At least one source file is required.");
  }

  if (!Array.isArray(changedFiles) || changedFiles.length === 0) {
    throw new Error("Select at least one changed file.");
  }

  if (files.length > 200) {
    throw new Error("Maximum 200 files allowed per analysis.");
  }

  const fileMap = new Map();

  for (const file of files) {
    if (
      !file ||
      typeof file.path !== "string" ||
      typeof file.content !== "string"
    ) {
      throw new Error("Every file must contain a path and content.");
    }

    const filePath = path.posix.normalize(
      file.path.replaceAll("\\", "/")
    );

    if (
      filePath.startsWith("/") ||
      filePath === ".." ||
      filePath.startsWith("../") ||
      filePath.includes("/../")
    ) {
      throw new Error("Invalid file path detected.");
    }

    fileMap.set(filePath, file.content);
  }

  const graph = new Map();

  for (const [filePath, content] of fileMap) {
    const imports = extractDependencies(content);
    const dependencies = [];

    for (const importPath of imports) {
      const resolved = resolveDependency(importPath, filePath, fileMap);

      if (resolved) {
        dependencies.push(resolved);
      }
    }

    graph.set(filePath, dependencies);
  }

  // Find files that depend on the changed files
  const impactedFiles = new Set();
  const queue = [...changedFiles];

  for (const changedFile of changedFiles) {
    if (!fileMap.has(changedFile)) {
      throw new Error(`Changed file not found: ${changedFile}`);
    }
  }

  while (queue.length > 0) {
    const current = queue.shift();

    for (const [filePath, dependencies] of graph.entries()) {
      if (
        dependencies.includes(current) &&
        !impactedFiles.has(filePath) &&
        !changedFiles.includes(filePath)
      ) {
        impactedFiles.add(filePath);
        queue.push(filePath);
      }
    }
  }

  const impacted = [...impactedFiles];

  const riskScore = Math.min(
    100,
    changedFiles.length * 15 + impacted.length * 10
  );

  return {
    changedFiles,
    impactedFiles: impacted,
    totalFiles: fileMap.size,
    impactedCount: impacted.length,
    riskScore,
    riskLevel:
      riskScore >= 70 ? "High" :
      riskScore >= 35 ? "Medium" : "Low",
    dependencyGraph: Object.fromEntries(graph)
  };
}
