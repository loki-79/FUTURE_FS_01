# seed.py
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "leadcrm")
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "admin@leadcrm.com")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "Admin@123")

from passlib.context import CryptContext
pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")

SAMPLE_LEADS = [
    {"name": "Ravi Kumar", "email": "ravi@example.com", "phone": "9876543210", "source": "Website", "status": "New", "company": "TechCorp", "message": "Interested in your SaaS product.", "notes": [], "follow_ups": [], "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
    {"name": "Priya Sharma", "email": "priya@example.com", "phone": "9123456789", "source": "Referral", "status": "Contacted", "company": "DesignHub", "message": "Looking for a custom solution.", "notes": [], "follow_ups": [], "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
    {"name": "Arjun Rao", "email": "arjun@example.com", "phone": "9988776655", "source": "Social Media", "status": "Qualified", "company": "StartupXYZ", "message": "Need pricing details.", "notes": [], "follow_ups": [], "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
    {"name": "Meena Iyer", "email": "meena@example.com", "phone": "9001122334", "source": "Email Campaign", "status": "Converted", "company": "RetailPlus", "message": "Ready to sign up.", "notes": [], "follow_ups": [], "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
    {"name": "Vikram Nair", "email": "vikram@example.com", "phone": "9445566778", "source": "Cold Call", "status": "Lost", "company": "OldCo", "message": "Went with a competitor.", "notes": [], "follow_ups": [], "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
    {"name": "Ananya Singh", "email": "ananya@example.com", "phone": "9334455667", "source": "Website", "status": "New", "company": "NewBiz", "message": "Found you on Google.", "notes": [], "follow_ups": [], "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
]

async def seed():
    client = AsyncIOMotorClient(MONGO_URI)
    db = client[DB_NAME]

    # Admin user
    existing = await db.users.find_one({"email": ADMIN_EMAIL})
    if not existing:
        await db.users.insert_one({"name": "Admin", "email": ADMIN_EMAIL, "password": pwd.hash(ADMIN_PASSWORD), "role": "admin"})
        print(f"✅ Admin created: {ADMIN_EMAIL} / {ADMIN_PASSWORD}")
    else:
        print("Admin already exists")

    # Sample leads
    count = await db.leads.count_documents({})
    if count == 0:
        await db.leads.insert_many(SAMPLE_LEADS)
        print(f"✅ {len(SAMPLE_LEADS)} sample leads inserted")
    else:
        print("Leads already exist, skipping")

    client.close()
    print("✅ Seed complete!")

if __name__ == "__main__":
    asyncio.run(seed())
