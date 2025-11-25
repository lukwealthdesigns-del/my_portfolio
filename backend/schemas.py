from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ContactResponse(BaseModel):
    id: int
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime
    status: str

    class Config:
        from_attributes = True

class ReplyCreate(BaseModel):
    contact_id: int
    reply_message: str

class ReplyResponse(BaseModel):
    id: int
    contact_id: int
    reply_message: str
    replied_at: datetime

    class Config:
        from_attributes = True