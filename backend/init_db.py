"""
Script to initialize the database with admin user and sample polls
"""

from app.database import SessionLocal, engine
from app.models import Base, User, Poll, Option
from app.utils.security import get_password_hash
from datetime import datetime, timedelta

def init_database():
    """Initialize database tables and create sample data"""
    
    print("📦 Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("✅ Tables created successfully!")
    
    db = SessionLocal()
    
    # Create admin user
    print("\n👤 Creating admin user...")
    existing_admin = db.query(User).filter(User.username == "admin").first()
    if not existing_admin:
        hashed_password = get_password_hash("admin123")
        admin_user = User(
            username="admin",
            email="admin@votingsystem.com",
            full_name="System Administrator",
            hashed_password=hashed_password,
            is_admin=True
        )
        db.add(admin_user)
        db.commit()
        print("✅ Admin user created: admin / admin123")
    else:
        print("⏭️  Admin user already exists")
        admin_user = existing_admin
    
    # Create sample polls
    print("\n📊 Creating sample polls...")
    
    now = datetime.utcnow()
    start_time = now
    end_time = now + timedelta(days=7)
    
    polls_data = [
        {
            "title": "What is your favorite programming language?",
            "description": "Choose the programming language you prefer for development",
            "options": ["Python", "JavaScript", "Java", "C++", "Go", "Rust"]
        },
        {
            "title": "Which web framework do you prefer?",
            "description": "What's your favorite web development framework?",
            "options": ["React", "Vue.js", "Angular", "Django", "FastAPI", "Spring"]
        },
        {
            "title": "What's the best college event?",
            "description": "Vote for your favorite college event",
            "options": ["Tech Fest", "Cultural Night", "Sports Day", "Hackathon", "Coding Competition"]
        },
        {
            "title": "Best time for morning classes?",
            "description": "What time should morning classes start?",
            "options": ["8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM"]
        },
        {
            "title": "Should exams be online or offline?",
            "description": "What's your preference for exam mode?",
            "options": ["Online", "Offline", "Hybrid (Both)"]
        }
    ]
    
    created_count = 0
    for poll_data in polls_data:
        existing = db.query(Poll).filter(Poll.title == poll_data["title"]).first()
        if existing:
            print(f"⏭️  Poll '{poll_data['title']}' already exists")
            continue
        
        poll = Poll(
            title=poll_data["title"],
            description=poll_data["description"],
            created_by=admin_user.id,
            start_time=start_time,
            end_time=end_time,
            is_active=True
        )
        db.add(poll)
        db.flush()
        
        for option_text in poll_data["options"]:
            option = Option(
                poll_id=poll.id,
                text=option_text,
                vote_count=0
            )
            db.add(option)
        
        db.commit()
        created_count += 1
        print(f"✅ Created poll: '{poll_data['title']}'")
    
    db.close()
    
    print("\n" + "=" * 50)
    print("🎉 Database initialization complete!")
    print("=" * 50)
    print("\n📋 Admin Credentials:")
    print(f"   Username: admin")
    print(f"   Password: admin123")
    print(f"\n📊 Polls created: {created_count}")
    print("\n🚀 Ready to run the application!")

if __name__ == "__main__":
    init_database()
