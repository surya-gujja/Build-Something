from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from datetime import datetime
import os

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@postgres:5432/fitnessdb")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Workout(Base):
    __tablename__ = "workouts"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    duration_min = Column(Float, nullable=False)
    calories = Column(Float, nullable=False)
    date = Column(DateTime, default=datetime.utcnow)

class WorkoutCreate(BaseModel):
    name: str
    duration_min: float
    calories: float
    date: datetime = None

class WorkoutRead(BaseModel):
    id: int
    name: str
    duration_min: float
    calories: float
    date: datetime
    class Config:
        orm_mode = True

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app = FastAPI()

@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/workouts", response_model=WorkoutRead)
def add_workout(workout: WorkoutCreate, db: Session = Depends(get_db)):
    db_workout = Workout(
        name=workout.name,
        duration_min=workout.duration_min,
        calories=workout.calories,
        date=workout.date or datetime.utcnow()
    )
    db.add(db_workout)
    db.commit()
    db.refresh(db_workout)
    return db_workout

@app.get("/workouts", response_model=list[WorkoutRead])
def list_workouts(db: Session = Depends(get_db)):
    return db.query(Workout).order_by(Workout.date.desc()).all()
