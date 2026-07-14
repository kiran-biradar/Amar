# AMAR - Getting Started Guide

## Prerequisites

Before running AMAR, ensure you have the following installed:
- Node.js (v16 or higher)
- npm (comes with Node.js)

## Installation

1. **Install frontend dependencies**:
   ```bash
   npm install
   ```

2. **Install backend dependencies**:
   ```bash
   cd server
   npm install
   cd ..
   ```

## Configuration

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Create a `.env` file with your Gemini API key:
   ```env
   GEMINI_API_KEY=AIzaSyDXOrHAZnYsLw4xUPcxufnsixnU8b5GUgg
   PORT=3001
   ```

## Running the Application

### Option 1: Run Frontend and Backend Separately

1. **Start the backend server**:
   ```bash
   # In one terminal
   cd server
   npm run dev
   ```
   The backend will be available at `http://localhost:3001`

2. **Start the frontend**:
   ```bash
   # In another terminal
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

### Option 2: Run Both Concurrently

```bash
npm run dev:full
```

This will start both the frontend (port 5173) and backend (port 3001) simultaneously.

## Testing the API

You can test the backend API directly with curl or Postman:

```bash
curl -X POST http://localhost:3001/api/research \
  -H "Content-Type: application/json" \
  -d '{"topic": "machine learning"}'
```

## Application Flow

1. Visit `http://localhost:5173` in your browser
2. Enter a research topic in the input field
3. The system will:
   - Fetch relevant papers from arXiv
   - Analyze them with Google Gemini
   - Generate a structured research draft
4. View the papers on the results screen
5. Generate and view the AI-created draft on the final screen

## Troubleshooting

### Common Issues

1. **API Key Error**: Make sure your Gemini API key is correctly set in the server `.env` file
2. **Port Conflicts**: Change the PORT value in the server `.env` file if 3001 is in use
3. **CORS Errors**: The backend is configured to allow CORS from any origin

### Need Help?

Check the detailed documentation in:
- [README.md](README.md) - Main project documentation
- [SUMMARY.md](SUMMARY.md) - Implementation summary
- [docs/architecture.md](docs/architecture.md) - System architecture