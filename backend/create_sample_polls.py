"""
Script to create sample polls for testing the Online Voting System
"""

from app.database import SessionLocal
from app.models import Poll, Option, User
from datetime import datetime, timedelta

def create_sample_polls():
    db = SessionLocal()
    
    # Get the admin user
    admin = db.query(User).filter(User.username == "admin").first()
    if not admin:
        print("❌ Admin user not found! Create admin first.")
        db.close()
        return
    
    # Set voting times
    now = datetime.utcnow()
    start_time = now
    end_time = now + timedelta(days=7)  # 7 days from now
    
    # Sample polls data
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
        # Check if poll already exists
        existing = db.query(Poll).filter(Poll.title == poll_data["title"]).first()
        if existing:
            print(f"⏭️  Poll '{poll_data['title']}' already exists, skipping...")
            continue
        
        # Create poll
        poll = Poll(
            title=poll_data["title"],
            description=poll_data["description"],
            created_by=admin.id,
            start_time=start_time,
            end_time=end_time,
            is_active=True
        )
        db.add(poll)
        db.flush()  # Get the poll ID
        
        # Add options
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
    
    print("\n" + "=" * 50)
    print(f"📊 Total polls created: {created_count}")
    print("=" * 50)
    print("\n🎉 Sample polls ready! You can now:")
    print("   1. Go to Home page to see all polls")
    print("   2. Click 'Vote' to participate in a poll")
    print("   3. Click 'Results' to see real-time results")
    print("   4. Go to Dashboard to create more polls")
    
    db.close()

if __name__ == "__main__":
    create_sample_polls()
