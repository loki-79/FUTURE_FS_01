# schemas/lead.py
from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List
from enum import Enum
from datetime import datetime
import re

class LeadStatus(str, Enum):
    New = "New"
    Contacted = "Contacted"
    Qualified = "Qualified"
    Converted = "Converted"
    Lost = "Lost"

class LeadSource(str, Enum):
    Website = "Website"
    Referral = "Referral"
    Social_Media = "Social Media"
    Cold_Call = "Cold Call"
    Email_Campaign = "Email Campaign"
    Other = "Other"

class NoteCreate(BaseModel):
    text: str

class NoteResponse(BaseModel):
    id: str
    text: str
    added_by: str
    created_at: datetime

class FollowUpCreate(BaseModel):
    date: str
    note: str

class FollowUpResponse(BaseModel):
    id: str
    date: str
    note: str
    completed: bool
    created_at: datetime

class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    source: LeadSource = LeadSource.Website
    status: LeadStatus = LeadStatus.New
    company: Optional[str] = None
    message: Optional[str] = None

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v):
        if v and not re.match(r"^\d{10}$", v):
            raise ValueError("Phone must be 10 digits")
        return v

class LeadUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    source: Optional[LeadSource] = None
    status: Optional[LeadStatus] = None
    company: Optional[str] = None
    message: Optional[str] = None

class LeadResponse(BaseModel):
    id: str
    name: str
    email: str
    phone: Optional[str]
    source: str
    status: str
    company: Optional[str]
    message: Optional[str]
    notes: List[NoteResponse] = []
    follow_ups: List[FollowUpResponse] = []
    created_at: datetime
    updated_at: datetime

class LeadListResponse(BaseModel):
    leads: List[LeadResponse]
    total: int
    page: int
    pages: int

class StatsResponse(BaseModel):
    total: int
    by_status: dict
    by_source: dict
    recent_leads: List[LeadResponse]
