# backend/main.py
from typing import List

from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, engine, SessionLocal
import models
import crud
import schemas

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Allow frontend (Vite default port 5173) to call this API
origins = [
  "http://localhost:5173",
   "http://127.0.0.1:5173",
   "http://localhost:5174"
    "http://127.0.0.1:5174",
]

app.add_middleware(
  CORSMiddleware,
  allow_origins=origins,
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)


# Dependency: get DB session for each request
def get_db():
  db = SessionLocal()
  try:
    yield db
  finally:
    db.close()


@app.post("/skills", response_model=schemas.Skill)
def add_skill(skill: schemas.SkillCreate, db: Session = Depends(get_db)):
  return crud.create_skill(db, skill)


@app.get("/skills", response_model=List[schemas.Skill])
def fetch_skills(db: Session = Depends(get_db)):
  return crud.get_skills(db)
