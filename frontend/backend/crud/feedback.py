from typing import Optional

from sqlalchemy import select
from sqlalchemy.orm import Session

from models.feedback import SugFeedback
from schemas.feedback import SugFeedbackCreate


def create_feedback(db: Session, data: SugFeedbackCreate) -> SugFeedback:
    feedback = SugFeedback(**data.model_dump())
    db.add(feedback)
    db.commit()
    db.refresh(feedback)
    return feedback


def get_feedback(db: Session, feedback_id: int) -> Optional[SugFeedback]:
    return db.get(SugFeedback, feedback_id)


def get_all_feedback(db: Session, skip: int = 0, limit: int = 100) -> list[SugFeedback]:
    stmt = select(SugFeedback).order_by(SugFeedback.id.desc()).offset(skip).limit(limit)
    return list(db.scalars(stmt).all())


def delete_feedback(db: Session, feedback_id: int) -> bool:
    feedback = db.get(SugFeedback, feedback_id)
    if feedback is None:
        return False
    db.delete(feedback)
    db.commit()
    return True