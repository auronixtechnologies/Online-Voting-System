"""
Script to create an admin user for the Online Voting System
"""

from app.database import SessionLocal
from app.models import User
from app.utils.security import get_password_hash

def create_admin():
    db = SessionLocal()
    
    # Check if admin already exists
    existing_admin = db.query(User).filter(User.username == "admin").first()
    if existing_admin:
        print("❌ Admin user already exists!")
        db.close()
        return
    
    # Create admin user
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
    db.refresh(admin_user)
    
    print("✅ Admin user created successfully!")
    print("\n📋 Admin Credentials:")
    print("=" * 40)
    print(f"Username: admin")
    print(f"Password: admin123")
    print(f"Email: admin@votingsystem.com")
    print("=" * 40)
    print("\n💡 Use these credentials to:")
    print("   1. Login to the application")
    print("   2. Access the Admin Dashboard")
    print("   3. Create and manage polls")
    
    db.close()

if __name__ == "__main__":
    create_admin()
