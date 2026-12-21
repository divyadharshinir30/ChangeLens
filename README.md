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
- **Changed File Selection** – Identify files selected for impact analysis.
- **Dependency Analysis** – Examine relationships between source-code modules.
- **Impact Detection** – Identify files that may be affected by a change.
- **Risk Assessment** – Calculate a score representing potential change risk.
- **Risk Classification** – Categorize risk into Low, Medium, and High levels.
- **Analysis Dashboard** – Review dependency and impact analysis results.

*Note: Complete end-to-end workflows and persistent analysis history are still subject to verification.*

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
| API | REST API |
| Version Control | Git and GitHub |
| Development Assistance | Code0 for VS Code |

---

## System Architecture

ChangeLens uses a modular frontend-backend architecture. The frontend communicates with the backend through API endpoints, while the backend coordinates dependency analysis.

```text
                 ┌──────────────────────┐
                 │      Developer       │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    React Frontend    │
                 │       (Vite)         │
                 └──────────┬───────────┘
                            │
                         REST API
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Express Backend    │
                 │                      │
                 │  Analysis Controller │
                 │      API Routes      │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │  Dependency Analyzer │
                 │                      │
                 │ Dependency Detection │
                 │ Impact Identification│
                 │   Risk Assessment    │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │       MongoDB        │
                 │ Intended persistence │
                 └──────────────────────┘
```

*MongoDB persistence is intended, but database connectivity and storage have not yet been fully verified.*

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

Follow these instructions to set up the project locally.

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

Replace the placeholder with your actual MongoDB connection string.

**Security:** Never commit your `.env` file, database credentials, or other secrets to GitHub.

### 4. Start the Backend

From the `server` directory, run:

```bash
npm run dev
```

### 5. Install and Start the Frontend

Open a second terminal from the project root and run:

```bash
cd client
npm install
npm run dev
```

Open the local development URL displayed in the terminal.

*If a command is unavailable, check the scripts defined in the corresponding `package.json`.*

---

## Testing and Verification

ChangeLens has undergone initial manual testing during development.

### Verified During Development

- Backend server startup and API availability.
- Frontend and backend communication during local testing.
- Source-code file upload and analysis workflow.
- Display of analysis results in the application.

### Pending Verification

- Dependency detection across different project structures.
- Accuracy of impacted-file identification.
- Risk-score calculation across different input scenarios.
- Invalid file and input handling.
- MongoDB Atlas connectivity and persistent storage.
- Analysis history persistence after refreshing the application.

Further testing is required to improve reliability and verify all workflows across different project structures.

---

## Code0 Development Experience

Code0, an AI-assisted development extension for VS Code, was used during selected development activities. Suggestions were reviewed as part of the implementation process.

### Development Activity 1 – Dependency Analyzer Review

- **Objective:** Review the dependency-analysis implementation.
- **Code0 Assistance:** Supported review of the dependency analyzer and possible implementation improvements.
- **Verification:** Inspected the analyzer source code and examined sample analysis output.
- **Outcome:** Dependency-analysis functionality was developed.

### Development Activity 2 – Backend Organization

- **Objective:** Review the structure of backend analysis functionality.
- **Code0 Assistance:** Supported review of the analysis controller and API route organization.
- **Verification:** Inspected the controller and route files.
- **Outcome:** Backend functionality was separated into controller and route modules.

### Development Activity 3 – Frontend and Backend Integration

- **Objective:** Work on connecting frontend functionality with backend analysis operations.
- **Code0 Assistance:** Integration suggestions were explored.
- **Verification:** Complete end-to-end verification remains pending.
- **Outcome:** Integration work was carried out, with additional workflow testing required.

*These descriptions should reflect activities actually performed using Code0. Add further activities only when you have genuinely completed and independently verified them.*

---

## Current Limitations

- MongoDB Atlas connectivity and persistent analysis history require verification.
- Dynamic JavaScript imports are not currently supported.
- Additional testing is needed for different source-code structures and import patterns.
- File-upload and complete frontend-backend workflows require further verification.

## Future Enhancements

- Complete and verify MongoDB-backed analysis history.
- Expand support for programming languages and import patterns.
- Improve dependency visualization.
- Increase automated testing coverage.
- Strengthen input validation and error handling.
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