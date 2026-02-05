# Online Voting System

A secure, modern web application for conducting online voting/polls with real-time results.

## 🎯 Features

- **User Management**: Registration and secure authentication with JWT tokens
- **Poll Management**: Create, update, and manage polls (admin only)
- **Secure Voting**: One-person-one-vote mechanism with duplicate vote prevention
- **Real-time Results**: Live voting results with percentage calculations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Admin Dashboard**: Dedicated admin panel for poll creation and management

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite (can be upgraded to PostgreSQL)
- **Authentication**: JWT (JSON Web Tokens)
- **ORM**: SQLAlchemy
- **Server**: Uvicorn

### Frontend
- **Framework**: React 18
- **Styling**: Bootstrap 5 + Custom CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **UI Components**: React Bootstrap
- **Notifications**: React Toastify

## 📁 Project Structure

```
OnlineVotingSystem/
├── backend/
│   ├── app/
│   │   ├── models.py          # Database models
│   │   ├── schemas.py         # Pydantic schemas
│   │   ├── database.py        # Database configuration
│   │   ├── routes/
│   │   │   ├── auth.py        # Authentication endpoints
│   │   │   ├── polls.py       # Poll management
│   │   │   └── votes.py       # Voting endpoints
│   │   └── utils/
│   │       └── security.py    # Security utilities
│   ├── main.py                # Entry point
│   ├── run.py                 # Server runner
│   ├── requirements.txt        # Python dependencies
│   └── .env.example           # Environment template
│
├── frontend/
│   ├── src/
│   │   ├── pages/             # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── PollDetail.jsx
│   │   │   ├── Results.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── PollCard.jsx
│   │   │   ├── VoteForm.jsx
│   │   │   └── ResultsChart.jsx
│   │   ├── services/          # API services
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── pollService.js
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Python 3.8+ (for backend)
- Node.js 14+ (for frontend)
- npm or yarn (for package management)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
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

5. Initialize database (create tables):
```bash
python -c "from app.models import Base; from app.database import engine; Base.metadata.create_all(bind=engine)"
```

6. Run the server:
```bash
python run.py
```

The API will be available at `http://localhost:8000`
- API docs: `http://localhost:8000/docs` (Swagger UI)
- ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

1. Navigate to frontend directory:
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

4. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "string",
  "email": "user@example.com",
  "full_name": "string",
  "password": "string"
}
```

#### Login
```
POST /api/auth/login?username=string&password=string
```

Response:
```json
{
  "access_token": "string",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "username": "string",
    "email": "string",
    "full_name": "string",
    "is_admin": false,
    "created_at": "2024-01-01T00:00:00"
  }
}
```

### Poll Endpoints

#### Get All Polls
```
GET /api/polls
```

#### Get Poll Details
```
GET /api/polls/{poll_id}
```

#### Create Poll (Admin Only)
```
POST /api/polls
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "string",
  "description": "string",
  "start_time": "2024-01-01T10:00:00",
  "end_time": "2024-01-01T18:00:00",
  "options": [
    {"text": "Option 1"},
    {"text": "Option 2"}
  ]
}
```

### Voting Endpoints

#### Cast a Vote
```
POST /api/polls/{poll_id}/vote
Authorization: Bearer {token}
Content-Type: application/json

{
  "option_id": 1
}
```

#### Get Results
```
GET /api/polls/{poll_id}/results
```

Response:
```json
{
  "poll_id": 1,
  "title": "string",
  "total_votes": 100,
  "options": [
    {
      "id": 1,
      "text": "Option 1",
      "votes": 60,
      "percentage": 60.0
    }
  ]
}
```

## 🔐 Security Features

- **Password Hashing**: Bcrypt password hashing
- **JWT Authentication**: Token-based authentication with expiration
- **CORS Protection**: Configured CORS headers
- **One Vote Per User**: Database constraints prevent duplicate votes
- **Input Validation**: Pydantic schemas for request validation

## 📊 Database Schema

### Users Table
- id (PK)
- username (UNIQUE)
- email (UNIQUE)
- hashed_password
- full_name
- is_admin
- created_at

### Polls Table
- id (PK)
- title
- description
- created_by (FK -> users.id)
- start_time
- end_time
- is_active
- created_at

### Options Table
- id (PK)
- poll_id (FK -> polls.id)
- text
- vote_count
- created_at

### Votes Table
- id (PK)
- poll_id (FK -> polls.id)
- option_id (FK -> options.id)
- user_id (FK -> users.id)
- created_at

## 🧪 Testing

To test the API, you can use:
- Swagger UI: `http://localhost:8000/docs`
- Postman: Import from API documentation
- Browser Dev Tools for frontend

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL=sqlite:///./voting_system.db
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
```

## 🚢 Production Deployment

### Backend
1. Use PostgreSQL instead of SQLite
2. Update `DATABASE_URL` in `.env`
3. Generate a strong `SECRET_KEY`
4. Use Gunicorn/Uvicorn with reverse proxy (Nginx)
5. Enable HTTPS

### Frontend
1. Build the application: `npm run build`
2. Deploy `build/` folder to static hosting
3. Configure backend API URL for production
4. Use CDN for static assets

## 📦 Dependencies

### Backend
- fastapi
- uvicorn
- sqlalchemy
- pydantic
- python-dotenv
- passlib
- python-jose
- bcrypt

### Frontend
- react
- react-router-dom
- bootstrap
- react-bootstrap
- axios
- react-toastify
- date-fns

## 🐛 Troubleshooting

### Backend Issues
- **Port 8000 already in use**: Change port in `run.py`
- **Database errors**: Delete `voting_system.db` and restart
- **Import errors**: Ensure virtual environment is activated

### Frontend Issues
- **Node modules issues**: Delete `node_modules/` and run `npm install`
- **Port 3000 already in use**: Use `PORT=3001 npm start`
- **API connection issues**: Check `REACT_APP_API_URL` in `.env`

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a College Project

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ by College Students**
