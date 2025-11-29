# backend/crud.py
from sqlalchemy.orm import Session
from models import Skill
from schemas import SkillCreate


def create_skill(db: Session, skill: SkillCreate):
  db_skill = Skill(**skill.dict())
  db.add(db_skill)
  db.commit()
  db.refresh(db_skill)
  return db_skill


def get_skills(db: Session):
  return db.query(Skill).all()
