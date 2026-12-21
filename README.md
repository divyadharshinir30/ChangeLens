# ChangeLens
### Intelligent Code Change Impact & Risk Analysis Platform

ChangeLens is a full-stack web application designed to help developers understand the potential impact of source-code changes. It analyzes module dependencies, identifies potentially affected files, and evaluates change risk to support safer and more informed software development.

---

## Key Features

- **Source Code Upload:** Upload multiple source-code files for analysis.
- **Changed File Identification:** Select files for change-impact analysis.
- **Dependency Analysis:** Examine relationships between source-code modules.
- **Impact Detection:** Identify files that may be affected by a code change.
- **Risk Assessment:** Calculate a change-risk score.
- **Risk Classification:** Categorize assessed risk as Low, Medium, or High.
- **Analysis Dashboard:** Review dependency and impact analysis results.

*Note: Analysis history persistence and complete end-to-end workflows require further verification.*

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| API Communication | REST API |
| Version Control | Git, GitHub |
| AI Development Tool | Code0 for VS Code |

## Application Architecture

ChangeLens follows a frontend-backend architecture with separate modules for API handling and dependency analysis.

```text
ChangeLens/
├── client/
│   ├── public/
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

### Architecture Overview

1. **Frontend:** React provides the user interface for submitting source files and viewing analysis results.
2. **Backend:** Express.js handles API requests and coordinates analysis operations.
3. **Analysis Service:** The dependency analyzer examines module relationships and identifies potentially impacted files.
4. **Database:** MongoDB is intended for persistent analysis history. Successful database connectivity and persistence still need verification.

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB connection string for database functionality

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

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
```

Replace the placeholder with your MongoDB connection string. Never upload credentials or `.env` files to GitHub.

### 4. Start the backend

```bash
npm run dev
```

### 5. Start the frontend

Open a separate terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local development URL displayed in the frontend terminal.

*Check the scripts in each package.json if a command is unavailable.*

## Testing and Verification

Development-stage checks have been carried out using sample JavaScript files. Further verification is required before all workflows can be considered complete.

Areas to test include:

- Source-code file analysis.
- Dependency relationship identification.
- Impacted-file detection.
- Risk-score calculation.
- Dashboard result presentation.
- File-upload and frontend-backend integration.
- MongoDB connectivity and persistent storage.
- Invalid input and error handling.

## Code0 Development Experience

Code0, the VS Code AI development extension, was used during selected development activities. Its suggestions were reviewed as part of the implementation process.

### Activity 1: Dependency Analyzer Review

- **Objective:** Review the dependency analysis implementation.
- **Code0 contribution:** Assisted with reviewing the dependency analyzer and considering implementation improvements.
- **Independent verification:** Reviewed the analyzer source code and examined its analysis output.
- **Outcome:** Dependency analysis functionality was developed.

### Activity 2: Backend Controller and API Routes

- **Objective:** Review the organization of backend analysis functionality.
- **Code0 contribution:** Assisted with reviewing the analysis controller and API route structure.
- **Independent verification:** Inspected the controller and route files.
- **Outcome:** Backend functionality was organized into separate controller and route modules.

### Activity 3: Frontend and Backend Integration

- **Objective:** Connect the frontend with backend analysis functionality.
- **Code0 contribution:** Integration assistance was explored.
- **Independent verification:** Further end-to-end verification is required.
- **Outcome:** Integration work was carried out, with additional workflow testing pending.

*These activities should be retained only to the extent that they accurately reflect the work performed using Code0.*

## Current Limitations

- MongoDB Atlas connectivity and persistent analysis history are pending verification.
- Dynamic JavaScript imports are not currently supported.
- Additional testing is needed for different project structures and source-code file types.
- File-upload and complete frontend-backend workflows require further verification.

## Future Improvements

- Complete and verify MongoDB-backed analysis history.
- Improve support for additional programming languages and import patterns.
- Expand automated testing coverage.
- Improve input validation and error handling.
- Enhance dependency visualization and analysis reporting.

## Project Status

**Under Development**

ChangeLens demonstrates an approach to dependency analysis and change-risk assessment. Database persistence, broader workflow verification, and additional testing remain development priorities.

---

## Author

**Divya Dharshini**

GitHub: https://github.com/divyadharshinir30/ChangeLens