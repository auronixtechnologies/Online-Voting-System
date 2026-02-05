# Online Voting System - Backend

FastAPI-based backend for the Online Voting System.

## Features
- User authentication and authorization
- Poll/Election management
- Secure voting mechanism
- Real-time results tracking
- Admin dashboard APIs

## Tech Stack
- **Framework**: FastAPI
- **Database**: SQLite (can be switched to PostgreSQL)
- **Authentication**: JWT (JSON Web Tokens)
- **ORM**: SQLAlchemy

## Setup Instructions

### Prerequisites
- Python 3.8+
- pip

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/Scripts/activate  # Windows
# or
source venv/bin/activate  # Linux/Mac
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Run the server:
```bash
python run.py
```

The API will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/docs`

## Project Structure

```
backend/
├── main.py              # Entry point
├── run.py              # Server runner
├── requirements.txt    # Dependencies
├── .env.example        # Environment variables template
├── app/
│   ├── __init__.py
│   ├── main.py        # FastAPI app initialization
│   ├── models.py      # Database models
│   ├── schemas.py     # Pydantic schemas
│   ├── database.py    # Database configuration
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── auth.py    # Authentication endpoints
│   │   ├── polls.py   # Poll management endpoints
│   │   └── votes.py   # Voting endpoints
│   └── utils/
│       ├── __init__.py
│       └── security.py # Security utilities
└── tests/
    └── __init__.py
```

## API Endpoints (To be implemented)

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Polls
- `GET /api/polls` - Get all polls
- `POST /api/polls` - Create new poll (admin)
- `GET /api/polls/{id}` - Get poll details
- `PUT /api/polls/{id}` - Update poll (admin)
- `DELETE /api/polls/{id}` - Delete poll (admin)

### Voting
- `POST /api/polls/{id}/vote` - Cast a vote
- `GET /api/polls/{id}/results` - Get voting results

## Environment Variables

```
DATABASE_URL         # Database connection URL
SECRET_KEY          # Secret key for JWT
ALGORITHM           # JWT algorithm (HS256)
ACCESS_TOKEN_EXPIRE_MINUTES  # Token expiration time
```
