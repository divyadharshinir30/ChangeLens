# ChangeLens

### Intelligent Code Change Impact & Risk Analysis Platform

**Understand the impact of code changes before they become problems.**

ChangeLens is a full-stack web application designed to help developers understand how changes in source code can affect other parts of a project. It analyzes module dependencies, identifies potentially impacted files, and calculates a change-risk score to support safer software development.

---

## Overview

In software development, modifying one file can unexpectedly affect several connected modules. Identifying these dependencies manually can be time-consuming.

ChangeLens aims to simplify this process by analyzing source-code relationships and presenting potential change impacts in an understandable format.

## Key Features

- **Multi-file Source Code Upload** – Upload multiple source-code files for analysis.
- **Changed File Selection** – Select files that have been modified.
- **Dependency Analysis** – Examine relationships between source-code modules.
- **Impact Detection** – Identify files that may be affected by a change.
- **Risk Assessment** – Calculate a score representing potential change risk.
- **Risk Classification** – Categorize risk into Low, Medium, and High levels.
- **Analysis Dashboard** – Review dependency and impact analysis results.
- **Dependency Visualization** – View relationships between project files.

**Note:** Persistent analysis history and MongoDB-backed storage are not yet verified.

---

## Application Screenshots

### 1. Dashboard

The main dashboard provides an overview of code analysis, risk assessment, and project information.

![ChangeLens Dashboard](client/screenshots/dashboard.png)

### 2. Risk Analysis

Displays the change-risk assessment and helps identify potentially affected files.

![ChangeLens Risk Analysis](client/screenshots/risk-analysis.png)

### 3. Dependency Map

Provides an overview of detected relationships between source-code modules.

![ChangeLens Dependency Map](client/screenshots/dependency-map.png)

### 4. Analysis History

Displays the analysis history interface.

![ChangeLens Analysis History](client/screenshots/analysis-history.png)

---

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (integration in progress) |
| Code Parsing | Babel Parser |
| API | REST API |
| Version Control | Git and GitHub |
| AI Development Assistance | CodeZero for VS Code |

---

## System Architecture

ChangeLens follows a modular frontend-backend architecture.

1. The developer uploads source-code files through the React frontend.
2. The frontend sends file contents and selected changed-file paths to the Express backend.
3. The analysis controller validates the request.
4. The dependency analyzer extracts imports and builds a dependency graph.
5. The analyzer identifies impacted files and calculates a risk score.
6. The backend returns the analysis results to the frontend.

```text
                 Developer
                     |
                     v
              React Frontend
                  (Vite)
                     |
                  REST API
                     |
                     v
              Express Backend
                     |
              Analysis Controller
                     |
                     v
             Dependency Analyzer
                     |
          +----------+-----------+
          |          |           |
          v          v           v
       Import     Impact       Risk
      Detection  Detection   Assessment
                     |
                     v
              Analysis Results
                     |
                     v
              React Dashboard

          MongoDB Atlas
       (Persistence intended;
        integration in progress)
```

### Project Structure

```text
ChangeLens/
│
├── client/
│   ├── public/
│   ├── screenshots/
│   │   ├── dashboard.png
│   │   ├── risk-analysis.png
│   │   ├── dependency-map.png
│   │   └── analysis-history.png
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── analysisController.js
│   │   ├── routes/
│   │   │   └── analysisRoutes.js
│   │   ├── services/
│   │   │   └── dependencyAnalyzer.js
│   │   └── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git
- MongoDB connection string (for database functionality)

### 1. Clone the Repository

```bash
git clone https://github.com/divyadharshinir30/ChangeLens.git
cd ChangeLens
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
```

Replace the placeholder with your MongoDB connection string.

**Security:** Never commit your `.env` file, database credentials, or other secrets to GitHub.

### 4. Start the Backend

From the `server` directory, run:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 5. Install and Start the Frontend

Open a second terminal from the project root and run:

```bash
cd client
npm install
npm run dev
```

Open the local development URL displayed in the terminal.

---

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend availability |
| POST | `/api/analysis` | Analyzes uploaded source files and identifies potential impact |

### Analysis Request

The analysis endpoint accepts file information and the selected changed-file paths.

Example request structure:

```json
{
  "files": [
    {
      "path": "src/App.js",
      "content": "import Header from './Header';"
    },
    {
      "path": "src/Header.js",
      "content": "export default function Header() {}"
    }
  ],
  "changedFiles": [
    "src/Header.js"
  ]
}
```

---

## Testing and Verification

ChangeLens has undergone initial manual testing during development.

### Verified During Development

- Backend server startup and API availability.
- Frontend and backend communication during local testing.
- Source-code file upload and analysis workflow.
- Display of analysis results in the application.
- Display of risk and dependency analysis information.

### Pending Verification

- Dependency detection across different project structures.
- Accuracy of impacted-file identification across different input scenarios.
- Risk-score calculation across different input scenarios.
- Invalid file and input handling across different cases.
- MongoDB Atlas connectivity and persistent storage.
- Analysis history persistence after refreshing the application.

Further testing is required to improve reliability and verify all workflows across different project structures.

---

## CodeZero AI Development Experience

CodeZero, an AI-assisted development extension for VS Code, was used during selected development activities to review project architecture, dependency analysis, and backend validation.

AI-generated suggestions were independently compared with the actual source code to check their accuracy.

### Activity 1: Project Architecture Analysis

**Tool used:** CodeZero AI

**Objective:** Understand the ChangeLens project structure, component responsibilities, backend architecture, and analysis workflow.

**Activity performed:** Asked CodeZero to review the frontend and backend folder structures, explain the main files, describe frontend-backend communication, and identify architectural improvements.

**AI assistance:** CodeZero provided an architectural overview, explained the Express routes, analysis controller, dependency analysis service, and suggested improvements involving persistence, testing, validation, and maintainability.

**Independent verification:** Reviewed `client/src/App.jsx` and verified the actual `fetch()` implementation. Confirmed that the frontend sends file contents and changed-file information to the backend through `POST /api/analysis`.

**Outcome:** Gained a clearer understanding of the project architecture and identified MongoDB persistence and analysis-history storage as areas requiring further improvement. An inaccurate AI finding about frontend-backend communication was identified and corrected through source-code verification.

### Activity 2: Dependency Analysis Implementation Review

**Tool used:** CodeZero AI

**Objective:** Review the dependency extraction, dependency graph construction, impacted-file identification, and risk-score calculation.

**Activity performed:** Asked CodeZero to inspect `server/src/services/dependencyAnalyzer.js` and identify implementation details, possible bugs, edge cases, and limitations.

**AI assistance:** CodeZero explained the use of Babel Parser for extracting static imports and exports, relative-import resolution, dependency graph construction, breadth-first search for impacted-file identification, and the risk-scoring formula.

**Independent verification:** Manually inspected `dependencyAnalyzer.js` and verified the parsing logic, supported file extensions, relative-import handling, impacted-file traversal, and risk-score calculation.

**Outcome:** Improved understanding of the dependency-analysis algorithm and identified limitations involving dynamic imports, external dependencies, changed-file path normalization, and the count-based risk-scoring approach.

### Activity 3: Backend Validation and Error-Handling Review

**Tool used:** CodeZero AI

**Objective:** Review backend request validation, error handling, API routing, and potential security weaknesses.

**Activity performed:** Asked CodeZero to inspect `analysisController.js`, `analysisRoutes.js`, and `server.js` and identify validation gaps, error-handling issues, and security improvements.

**AI assistance:** CodeZero identified existing request validation, the 1 MB JSON body limit, permissive CORS configuration, missing rate limiting and authentication, and opportunities to improve error handling and input-size restrictions.

**Independent verification:** Manually inspected all three backend files. Confirmed that the controller validates the `files` and `changedFiles` arrays, the router registers `POST /api/analysis`, and the server configures CORS and JSON parsing with a 1 MB limit. Also verified that MongoDB connection failures are caught and the server continues in local development mode.

**Outcome:** Improved understanding of backend request handling and identified areas for future improvements, including stricter input validation, safer error responses, request-rate limiting, and production CORS configuration.

---

## Current Limitations

- MongoDB Atlas connectivity and persistent analysis history require further verification.
- Dynamic JavaScript imports are not currently supported.
- External package imports are not resolved as project dependencies.
- Additional testing is needed for different source-code structures and import patterns.
- Risk scoring is based on the number of changed and impacted files rather than deeper code complexity or module criticality.
- Additional validation and security improvements are required before production use.

---

## Future Enhancements

- Complete and verify MongoDB-backed analysis history.
- Expand support for programming languages and import patterns.
- Improve dependency visualization.
- Increase automated testing coverage.
- Strengthen input validation and error handling.
- Introduce more advanced risk-assessment techniques.
- Enhance analysis reporting and usability.

---

## Project Status

**Under Development**

ChangeLens demonstrates an approach to source-code dependency analysis and change-impact assessment. Further database integration, workflow verification, and testing are planned improvements.

---

## Author

**Divya Dharshini**

GitHub: [@divyadharshinir30](https://github.com/divyadharshinir30)

Project Repository: [ChangeLens](https://github.com/divyadharshinir30/ChangeLens)

---

*Built as a software development project focused on understanding code dependencies and reducing change-related risks.*
