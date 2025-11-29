# backend/models.py
from sqlalchemy import Column, Integer, String, Float
from database import Base


class Skill(Base):
  __tablename__ = "skills"

  id = Column(Integer, primary_key=True, index=True)
  skillName = Column(String, index=True)
  resourceType = Column(String)
  platform = Column(String)
  status = Column(String)
  hours = Column(Float)
  difficulty = Column(Integer)
  notes = Column(String)
