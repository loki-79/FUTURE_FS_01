# routes/leads.py
from fastapi import APIRouter, HTTPException, Depends, Query
from bson import ObjectId
from datetime import datetime
import math, uuid

from core.database import get_db
from core.deps import get_current_user
from schemas.lead import LeadCreate, LeadUpdate

router = APIRouter(prefix="/api/leads", tags=["Leads"])

# ── Helpers ────────────────────────────────────────────────────

def oid(id: str):
    try:
        return ObjectId(id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ID")

def fmt_note(n):
    return {"id": n["id"], "text": n["text"], "added_by": n.get("added_by", "Admin"), "created_at": n["created_at"]}

def fmt_followup(f):
    return {"id": f["id"], "date": f["date"], "note": f["note"], "completed": f.get("completed", False), "created_at": f["created_at"]}

def fmt_lead(l):
    return {
        "id": str(l["_id"]),
        "name": l["name"], "email": l["email"],
        "phone": l.get("phone"), "source": l.get("source", "Website"),
        "status": l.get("status", "New"), "company": l.get("company"),
        "message": l.get("message"),
        "notes": [fmt_note(n) for n in l.get("notes", [])],
        "follow_ups": [fmt_followup(f) for f in l.get("follow_ups", [])],
        "created_at": l.get("created_at", datetime.utcnow()),
        "updated_at": l.get("updated_at", datetime.utcnow()),
    }

# ── Stats ──────────────────────────────────────────────────────

@router.get("/stats")
async def get_stats(current_user=Depends(get_current_user)):
    db = get_db()
    total = await db.leads.count_documents({})

    by_status_raw = db.leads.aggregate([{"$group": {"_id": "$status", "count": {"$sum": 1}}}])
    by_status = {d["_id"]: d["count"] async for d in by_status_raw}

    by_source_raw = db.leads.aggregate([{"$group": {"_id": "$source", "count": {"$sum": 1}}}])
    by_source = {d["_id"]: d["count"] async for d in by_source_raw}

    recent = await db.leads.find().sort("created_at", -1).limit(5).to_list(5)
    return {"total": total, "by_status": by_status, "by_source": by_source, "recent_leads": [fmt_lead(l) for l in recent]}

# ── CRUD ───────────────────────────────────────────────────────

@router.get("")
async def get_leads(
    status: str = None, source: str = None, search: str = None,
    page: int = Query(1, ge=1), limit: int = Query(10, le=100),
    current_user=Depends(get_current_user)
):
    db = get_db()
    query = {}
    if status: query["status"] = status
    if source: query["source"] = source
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"email": {"$regex": search, "$options": "i"}},
            {"company": {"$regex": search, "$options": "i"}},
        ]
    total = await db.leads.count_documents(query)
    leads = await db.leads.find(query).sort("created_at", -1).skip((page - 1) * limit).limit(limit).to_list(limit)
    return {"leads": [fmt_lead(l) for l in leads], "total": total, "page": page, "pages": math.ceil(total / limit) if total else 1}

@router.post("", status_code=201)
async def create_lead(body: LeadCreate, current_user=Depends(get_current_user)):
    db = get_db()
    now = datetime.utcnow()
    lead = {**body.model_dump(), "notes": [], "follow_ups": [], "created_at": now, "updated_at": now}
    result = await db.leads.insert_one(lead)
    lead["_id"] = result.inserted_id
    return fmt_lead(lead)

@router.get("/{lead_id}")
async def get_lead(lead_id: str, current_user=Depends(get_current_user)):
    db = get_db()
    lead = await db.leads.find_one({"_id": oid(lead_id)})
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return fmt_lead(lead)

@router.put("/{lead_id}")
async def update_lead(lead_id: str, body: LeadUpdate, current_user=Depends(get_current_user)):
    db = get_db()
    updates = {k: v for k, v in body.model_dump().items() if v is not None}
    updates["updated_at"] = datetime.utcnow()
    result = await db.leads.find_one_and_update(
        {"_id": oid(lead_id)}, {"$set": updates}, return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return fmt_lead(result)

@router.delete("/{lead_id}")
async def delete_lead(lead_id: str, current_user=Depends(get_current_user)):
    db = get_db()
    result = await db.leads.delete_one({"_id": oid(lead_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted successfully"}

# ── Notes ──────────────────────────────────────────────────────

@router.post("/{lead_id}/notes", status_code=201)
async def add_note(lead_id: str, body: dict, current_user=Depends(get_current_user)):
    db = get_db()
    note = {"id": str(uuid.uuid4()), "text": body["text"], "added_by": current_user["name"], "created_at": datetime.utcnow()}
    result = await db.leads.find_one_and_update(
        {"_id": oid(lead_id)}, {"$push": {"notes": note}, "$set": {"updated_at": datetime.utcnow()}}, return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return fmt_lead(result)

@router.delete("/{lead_id}/notes/{note_id}")
async def delete_note(lead_id: str, note_id: str, current_user=Depends(get_current_user)):
    db = get_db()
    result = await db.leads.find_one_and_update(
        {"_id": oid(lead_id)}, {"$pull": {"notes": {"id": note_id}}, "$set": {"updated_at": datetime.utcnow()}}, return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return fmt_lead(result)

# ── Follow-ups ─────────────────────────────────────────────────

@router.post("/{lead_id}/followups", status_code=201)
async def add_followup(lead_id: str, body: dict, current_user=Depends(get_current_user)):
    db = get_db()
    fu = {"id": str(uuid.uuid4()), "date": body["date"], "note": body["note"], "completed": False, "created_at": datetime.utcnow()}
    result = await db.leads.find_one_and_update(
        {"_id": oid(lead_id)}, {"$push": {"follow_ups": fu}, "$set": {"updated_at": datetime.utcnow()}}, return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return fmt_lead(result)

@router.patch("/{lead_id}/followups/{fu_id}")
async def toggle_followup(lead_id: str, fu_id: str, current_user=Depends(get_current_user)):
    db = get_db()
    lead = await db.leads.find_one({"_id": oid(lead_id)})
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    follow_ups = lead.get("follow_ups", [])
    for fu in follow_ups:
        if fu["id"] == fu_id:
            fu["completed"] = not fu["completed"]
            break
    result = await db.leads.find_one_and_update(
        {"_id": oid(lead_id)}, {"$set": {"follow_ups": follow_ups, "updated_at": datetime.utcnow()}}, return_document=True
    )
    return fmt_lead(result)
