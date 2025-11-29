# backend/schemas.py
from pydantic import BaseModel


class SkillBase(BaseModel):
  skillName: str
  resourceType: str
  platform: str
  status: str
  hours: float
  difficulty: int
  notes: str


class SkillCreate(SkillBase):
  pass


class Skill(SkillBase):
  id: int

  class Config:
    orm_mode = True
