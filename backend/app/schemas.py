from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    username: str
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_admin: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Option Schemas
class OptionBase(BaseModel):
    text: str

class OptionCreate(OptionBase):
    pass

class OptionResponse(OptionBase):
    id: int
    vote_count: int
    
    class Config:
        from_attributes = True

# Poll Schemas
class PollBase(BaseModel):
    title: str
    description: Optional[str] = None

class PollCreate(PollBase):
    start_time: datetime
    end_time: datetime
    options: List[OptionCreate]

class PollResponse(PollBase):
    id: int
    created_by: int
    is_active: bool
    published: bool
    start_time: datetime
    end_time: datetime
    options: List[OptionResponse] = []
    created_at: datetime
    
    class Config:
        from_attributes = True

# Vote Schemas
class VoteCreate(BaseModel):
    option_id: int

class VoteResponse(BaseModel):
    id: int
    poll_id: int
    option_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Token Schema
class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class TokenData(BaseModel):
    username: Optional[str] = None
