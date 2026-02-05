from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from typing import List
from app.database import get_db
from app.schemas import PollCreate, PollResponse
from app.models import Poll, Option, User
from app.utils.security import get_current_user
from datetime import datetime

router = APIRouter(prefix="/api/polls", tags=["polls"])

@router.get("", response_model=List[PollResponse])
async def get_all_polls(db: Session = Depends(get_db)):
    """Get all active polls"""
    polls = db.query(Poll).options(joinedload(Poll.options)).all()
    return polls

@router.get("/{poll_id}", response_model=PollResponse)
async def get_poll(poll_id: int, db: Session = Depends(get_db)):
    """Get poll details"""
    poll = db.query(Poll).options(joinedload(Poll.options)).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    return poll

@router.post("", response_model=PollResponse)
async def create_poll(
    poll: PollCreate, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new poll (admin only)"""
    # Check if user is admin
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only admins can create polls")
    
    # Create poll
    db_poll = Poll(
        title=poll.title,
        description=poll.description,
        created_by=current_user.id,
        start_time=poll.start_time,
        end_time=poll.end_time
    )
    db.add(db_poll)
    db.commit()
    db.refresh(db_poll)
    
    # Add options
    for option in poll.options:
        db_option = Option(poll_id=db_poll.id, text=option.text)
        db.add(db_option)
    
    db.commit()
    db.refresh(db_poll)
    return db_poll

@router.put("/{poll_id}", response_model=PollResponse)
async def update_poll(
    poll_id: int, 
    poll: PollCreate, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update poll (admin only)"""
    db_poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not db_poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only admins can update polls")
    
    db_poll.title = poll.title
    db_poll.description = poll.description
    db_poll.start_time = poll.start_time
    db_poll.end_time = poll.end_time
    
    db.commit()
    db.refresh(db_poll)
    return db_poll

@router.delete("/{poll_id}")
async def delete_poll(
    poll_id: int, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete poll (admin only)"""
    db_poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not db_poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only admins can delete polls")
    
    db.delete(db_poll)
    db.commit()
    return {"message": "Poll deleted successfully"}
