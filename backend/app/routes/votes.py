from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import VoteCreate, VoteResponse
from app.models import Vote, Poll, Option, User
from app.utils.security import get_current_user
from datetime import datetime

router = APIRouter(prefix="/api/polls", tags=["votes"])

@router.post("/{poll_id}/vote", response_model=VoteResponse)
async def cast_vote(
    poll_id: int, 
    vote: VoteCreate, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Cast a vote in a poll"""
    user_id = current_user.id
    
    # Check if poll exists and is active
    poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    # Check if poll is within voting window
    now = datetime.utcnow()
    if now > poll.end_time:
        # Auto-close the poll
        poll.is_active = False
        db.commit()
        raise HTTPException(status_code=400, detail="This poll has ended")
    
    if now < poll.start_time:
        raise HTTPException(status_code=400, detail="This poll hasn't started yet")
    
    if not poll.is_active:
        raise HTTPException(status_code=400, detail="This poll is closed")
    
    # Check if user already voted
    existing_vote = db.query(Vote).filter(
        Vote.poll_id == poll_id,
        Vote.user_id == user_id
    ).first()
    if existing_vote:
        raise HTTPException(status_code=400, detail="You have already voted in this poll")
    
    # Check if option exists
    option = db.query(Option).filter(Option.id == vote.option_id).first()
    if not option or option.poll_id != poll_id:
        raise HTTPException(status_code=404, detail="Invalid option")
    
    # Record vote
    db_vote = Vote(
        poll_id=poll_id,
        option_id=vote.option_id,
        user_id=user_id
    )
    db.add(db_vote)
    
    # Update vote count
    option.vote_count += 1
    
    db.commit()
    db.refresh(db_vote)
    return db_vote

@router.get("/{poll_id}/results")
async def get_results(
    poll_id: int, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get voting results for a poll (only admin or if published)"""
    poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    # Check if user is admin or results are published
    if not current_user.is_admin and not poll.published:
        raise HTTPException(
            status_code=403, 
            detail="Results are not yet published. Check back later!"
        )
    
    options = db.query(Option).filter(Option.poll_id == poll_id).all()
    total_votes = sum(opt.vote_count for opt in options)
    
    results = {
        "poll_id": poll_id,
        "title": poll.title,
        "total_votes": total_votes,
        "published": poll.published,
        "options": [
            {
                "id": opt.id,
                "text": opt.text,
                "votes": opt.vote_count,
                "percentage": (opt.vote_count / total_votes * 100) if total_votes > 0 else 0
            }
            for opt in options
        ]
    }
    
    return results

@router.post("/{poll_id}/publish")
async def publish_results(
    poll_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Publish poll results (admin only)"""
    poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Only admins can publish results")
    
    poll.published = True
    db.commit()
    db.refresh(poll)
    
    return {
        "message": "Results published successfully!",
        "poll_id": poll_id,
        "published": poll.published
    }
