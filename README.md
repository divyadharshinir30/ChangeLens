
# ChangeLens
### Intelligent Code Change Impact & Risk Analysis Platform

ChangeLens is a MERN-stack application that analyzes source-code dependencies and identifies the potential impact and risk of code changes. It helps developers understand which modules may be affected before modifying a project.

## Features

- Upload multiple source-code files.
- Identify changed files.
- Analyze module dependencies.
- Detect impacted files.
- Calculate a change-risk score.
- Classify risk as Low, Medium, or High.
- View dependency relationships.
- Review impact analysis results.
- View analysis history.

## Technology Stack

- Frontend: React.js, Vite
- Backend: Node.js, Express.js
- Database: MongoDB
- API: REST API

## Project Architecture

```text
ChangeLens/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ChangeLens
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
```

Never publish your actual database credentials.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Testing

The application has been tested with sample JavaScript files to verify:

- Source-file analysis.
- Dependency relationship identification.
- Impacted-file detection.
- Risk-score calculation.
- Dashboard result display.

## Code0 Development Experience

The following development activities will be documented with the actual prompts, assistance received, independent verification, and final outcomes:

1. Dependency analysis implementation and improvement.
2. Backend API controller and route implementation.
3. Frontend and backend integration.
4. Database persistence implementation.
5. Testing and bug fixing.

## Current Limitations

- Analysis history persistence in MongoDB is pending.
- Dynamic JavaScript imports are not currently supported.
- Additional testing is required for different project structures and file types.

## Project Status

Under development.
