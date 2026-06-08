# routes/auth.py
from fastapi import APIRouter, HTTPException, Depends
from bson import ObjectId
from core.database import get_db
from core.security import hash_password, verify_password, create_access_token
from core.deps import get_current_user
from schemas.user import UserCreate, UserLogin, TokenResponse, UserResponse

router = APIRouter(prefix="/api/auth", tags=["Auth"])

def fmt_user(u):
    return {"id": str(u["_id"]), "name": u["name"], "email": u["email"], "role": u["role"]}

@router.post("/register", response_model=TokenResponse)
async def register(body: UserCreate):
    db = get_db()
    if await db.users.find_one({"email": body.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    user = {"name": body.name, "email": body.email, "password": hash_password(body.password), "role": body.role}
    result = await db.users.insert_one(user)
    user["_id"] = result.inserted_id
    token = create_access_token({"sub": str(result.inserted_id)})
    return {"access_token": token, "user": fmt_user(user)}

@router.post("/login", response_model=TokenResponse)
async def login(body: UserLogin):
    db = get_db()
    user = await db.users.find_one({"email": body.email})
    if not user or not verify_password(body.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token({"sub": str(user["_id"])})
    return {"access_token": token, "user": fmt_user(user)}

@router.get("/me", response_model=UserResponse)
async def get_me(current_user=Depends(get_current_user)):
    return fmt_user(current_user)
