# ChangeLens – Source Code Change Impact Analyzer

ChangeLens is a MERN-based application designed to analyze source-code dependencies and identify which files may be affected when a particular file is changed.

It helps developers understand dependency relationships, estimate change impact, and assess potential project risk before making code modifications.

---

## Project Overview

When developers modify source code, other files that depend on the modified file may also be affected.

ChangeLens addresses this problem by analyzing uploaded source files, identifying their dependencies, finding potentially impacted files, and calculating a risk score.

The application provides a dashboard with risk information, impact analysis, dependency information, and analysis history.

## Key Features

- Upload JavaScript, JSX, and TypeScript source files.
- Select changed files for impact analysis.
- Extract static dependencies using Babel Parser.
- Build a dependency graph.
- Identify files that depend on changed files.
- Calculate a change risk score.
- Display risk levels: Low, Medium, and High.
- View impacted files and dependency information.
- Display analysis history during the current session.
- Provide backend API validation and error messages.

## Application Screenshots

### Dashboard

![ChangeLens Dashboard](client/screenshots/dashboard.png)

### Risk Analysis

![ChangeLens Risk Analysis](client/screenshots/risk-analysis.png)

### Dependency Map

![ChangeLens Dependency Map](client/screenshots/dependency-map.png)

### Analysis History

![ChangeLens Analysis History](client/screenshots/analysis-history.png)

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Planned database integration |
| Mongoose | MongoDB connection |
| Babel Parser | JavaScript dependency extraction |
| CSS | Application styling |
| Git and GitHub | Version control and source-code hosting |
| CodeZero | AI-assisted development and code review |

## System Architecture

```text
              USER
                |
                v
       REACT FRONTEND
                |
       Upload Source Files
                |
       Select Changed Files
                |
                v
        EXPRESS REST API
                |
                v
       ANALYSIS CONTROLLER
                |
                v
       DEPENDENCY ANALYZER
                |
        +-------+-------+
        |       |       |
        v       v       v
     Extract  Build   Calculate
     Imports  Graph   Risk Score
        |       |       |
        +-------+-------+
                |
                v
        IMPACTED FILES
                |
                v
       ANALYSIS RESULTS
                |
                v
       REACT DASHBOARD
```

MongoDB Atlas integration is planned but is not yet verified as operational. Analysis history currently remains in frontend session state.

## Project Structure

```text
ChangeLens/
|
|-- client/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- App.css
|   |
|   |-- screenshots/
|   |   |-- dashboard.png
|   |   |-- risk-analysis.png
|   |   |-- dependency-map.png
|   |   |-- analysis-history.png
|   |
|   |-- package.json
|
|-- server/
|   |-- src/
|   |   |-- controllers/
|   |   |   |-- analysisController.js
|   |   |
|   |   |-- routes/
|   |   |   |-- analysisRoutes.js
|   |   |
|   |   |-- services/
|   |   |   |-- dependencyAnalyzer.js
|   |   |
|   |   |-- server.js
|   |
|   |-- package.json
|
|-- docs/
|   |-- codezero-evidence/
|       |-- activity-1.png
|       |-- activity-2.png
|       |-- activity-3.png
|       |-- activity-4.png
|
|-- README.md
|-- .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/divyadharshinir30/ChangeLens.git
cd ChangeLens
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

MongoDB configuration is optional for running the application in local development mode.

Do not commit your actual database credentials.

### 4. Start the backend

From the `server` folder:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your terminal, usually:

```text
http://localhost:5173
```

---

## API Documentation

### Health Check

**Endpoint**

```http
GET /api/health
```

Checks whether the backend server is running.

### Run Change Impact Analysis

**Endpoint**

```http
POST /api/analysis
```

**Request body example**

```json
{
  "files": [
    {
      "path": "App.js",
      "content": "import Header from './Header';"
    },
    {
      "path": "Header.js",
      "content": "export default function Header() {}"
    }
  ],
  "changedFiles": [
    "Header.js"
  ]
}
```

The API processes the uploaded source files and returns analysis information, including:

- Changed files
- Impacted files
- Total file count
- Impacted file count
- Risk score
- Risk level
- Dependency graph

---

## Dependency Analysis Approach

ChangeLens uses Babel Parser to inspect JavaScript and related source files.

The dependency analysis process includes:

1. Parse source code into an Abstract Syntax Tree (AST).
2. Extract static import and export dependencies.
3. Resolve supported relative file paths.
4. Build a dependency graph.
5. Traverse the graph to identify files that depend on changed files.
6. Calculate a risk score based on changed-file and impacted-file counts.

### Risk Calculation

The current risk score formula is:

```javascript
Math.min(
  100,
  changedFiles.length * 15 + impacted.length * 10
);
```

Risk levels:

| Risk Score | Risk Level |
|---|---|
| 0–34 | Low |
| 35–69 | Medium |
| 70–100 | High |

The score is an estimate based on dependency impact, not a guarantee of actual software defects.

---

## Testing and Verification

The following workflows have been exercised during development:

- Backend server startup.
- Frontend application startup.
- Frontend communication with the backend analysis endpoint.
- Source-file upload and analysis workflow.
- Display of risk overview and impact analysis.
- Dependency information display.
- Analysis history display during the current session.
- Git repository setup and GitHub push.

### Known Limitations

- MongoDB Atlas connectivity and persistent database storage are not yet verified.
- Analysis history is stored in React state and does not persist after a page refresh.
- Dependency extraction focuses on supported static import and export declarations.
- Dynamic imports and external package dependencies are not fully analyzed.
- Dependency resolution supports a limited set of relative file extensions.
- Risk scoring is count-based and can be improved with more advanced dependency metrics.
- The backend API URL is currently configured for local development.
- Additional validation and automated test coverage are recommended.

---

## CodeZero AI-Assisted Development Experience

CodeZero was used as an AI-assisted development tool to review the ChangeLens project architecture, backend dependency analysis, validation and error handling, and React frontend implementation.

The AI suggestions were reviewed against the project's source code. Recommendations were treated as review findings rather than automatically accepted code changes.

### Activity 1 – Project Architecture Analysis

**Objective:** Understand the overall MERN project architecture and the responsibilities of the main frontend and backend files.

**AI assistance:**
- Reviewed the frontend and backend folder structure.
- Explained the purpose of important project files.
- Described the analysis workflow.
- Identified possible architecture improvements.

**Independent verification:**
- Checked the frontend API request in `App.jsx`.
- Confirmed that the frontend communicates with the backend through the `/api/analysis` endpoint.
- Reviewed the backend routes, controller, and dependency analyzer.

**Outcome:** Improved understanding of the application architecture and identified database persistence and maintainability as areas for future improvement.

**Evidence:** [View Activity 1 Screenshot](docs/codezero-evidence/activity-1.png)

### Activity 2 – Dependency Analysis Implementation Review

**Objective:** Review the dependency extraction, dependency graph, impacted-file detection, and risk-scoring implementation.

**AI assistance:**
- Explained Babel Parser and AST-based dependency extraction.
- Reviewed relative import resolution.
- Explained graph construction and breadth-first traversal.
- Evaluated the current risk-scoring formula.
- Identified edge cases and possible improvements.

**Independent verification:**
- Examined `server/src/services/dependencyAnalyzer.js`.
- Verified the static import and export extraction logic.
- Checked the supported relative file extensions.
- Confirmed the impacted-file traversal and risk-score formula.

**Outcome:** Identified limitations involving dynamic imports, external packages, path normalization, and count-based risk scoring.

**Evidence:** [View Activity 2 Screenshot](docs/codezero-evidence/activity-2.png)

### Activity 3 – Backend Validation and Error-Handling Review

**Objective:** Review backend request validation, error handling, and security considerations.

**AI assistance:**
- Examined request validation.
- Reviewed the analysis controller and API routes.
- Identified potential input-validation gaps.
- Reviewed CORS configuration and request-size limitations.
- Suggested improvements for error handling and security.

**Independent verification:**
- Examined `analysisController.js`.
- Checked `analysisRoutes.js`.
- Reviewed `server.js`.
- Confirmed the JSON request-size limit and MongoDB connection fallback.
- Identified that unexpected controller errors are currently returned as HTTP 400 responses.

**Outcome:** Identified improvements involving stricter input validation, CORS configuration, error classification, and request protection.

**Evidence:** [View Activity 3 Screenshot](docs/codezero-evidence/activity-3.png)

### Activity 4 – React Frontend Implementation Review

**Objective:** Evaluate the React frontend implementation and identify usability and validation improvements.

**AI assistance:**
- Reviewed state management using React hooks.
- Examined source-file upload and changed-file selection.
- Reviewed frontend-to-backend communication.
- Evaluated loading states and error messages.
- Examined risk analysis, dependency map, and history views.
- Suggested usability and maintainability improvements.

**Key findings from the AI review:**
- File selection and changed-file input may be lost during page navigation.
- File path mismatches may cause analysis requests to fail.
- Client-side validation can be strengthened.
- API response handling and error messages can be improved.
- Analysis history could be made persistent.
- The frontend could benefit from smaller reusable components.
- The dependency map could provide a clearer visual representation.

**Independent verification:** The frontend files `App.jsx` and `App.css` were inspected as part of the review. The findings and recommendations were recorded for further verification and prioritization.

**Outcome:** Established a frontend improvement plan focused on usability, validation, API reliability, and maintainability. These recommendations are not all implemented in the current version.

**Evidence:** [View Activity 4 Screenshot](docs/codezero-evidence/activity-4.png)

### CodeZero Activity Summary

| Activity | Review Area | Evidence |
|---|---|---|
| 1 | Project architecture | Screenshot 1 |
| 2 | Dependency analysis | Screenshot 2 |
| 3 | Backend validation and errors | Screenshot 3 |
| 4 | React frontend review | Screenshot 4 |

The CodeZero reviews supported the development process by helping identify implementation details, possible edge cases, and areas for improvement. Source-code verification was used to assess the AI-generated findings before documenting them.

---

## Future Enhancements

- Complete and verify MongoDB Atlas integration.
- Persist analysis history in the database.
- Improve file and folder upload handling.
- Add stronger frontend validation.
- Improve dependency visualization with nodes and edges.
- Enhance risk scoring using dependency importance and complexity.
- Add automated unit and integration tests.
- Improve API configuration for deployment.
- Split the frontend into reusable components.

---

## Project Status

The ChangeLens frontend and backend analysis workflow has been implemented and exercised locally.

Database persistence, additional automated testing, and deployment remain future improvements.

## Repository

**GitHub:** https://github.com/divyadharshinir30/ChangeLens

## Author

**Divya Dharshini**

MERN Stack Software Developer Internship Technical Assessment

**Frigga Cloud Labs**
