# Online Voting System - Frontend

React-based frontend for the Online Voting System.

## Features
- User authentication and registration
- Browse active polls
- Cast votes securely
- View real-time voting results
- Admin dashboard for poll management
- Responsive design with Bootstrap

## Tech Stack
- **Framework**: React 18
- **Routing**: React Router v6
- **UI Library**: React Bootstrap
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Styling**: Bootstrap 5

## Setup Instructions

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
REACT_APP_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
frontend/
├── package.json
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── index.js
│   ├── App.jsx
│   ├── App.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── PollDetail.jsx
│   │   ├── Results.jsx
│   │   └── Dashboard.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PollCard.jsx
│   │   ├── VoteForm.jsx
│   │   └── ResultsChart.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── pollService.js
│   └── utils/
│       └── localStorage.js
└── .env
```

## Available Scripts

### npm start
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### npm build
Builds the app for production

### npm test
Launches the test runner

## API Integration

The frontend communicates with the FastAPI backend at `http://localhost:8000`

### Key Endpoints:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/polls` - Fetch all polls
- `GET /api/polls/{id}` - Get poll details
- `POST /api/polls/{id}/vote` - Cast a vote
- `GET /api/polls/{id}/results` - Get voting results

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.
