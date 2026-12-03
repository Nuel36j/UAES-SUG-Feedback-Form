from fastapi import APIRouter, Depends, Header, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from core.database import get_db
from core.rate_limit import RateLimiter
from core.security import (
    authenticate_admin,
    create_admin_token,
    verify_admin,
)
from crud import feedback as crud_feedback
from schemas.feedback import SugFeedbackCreate, SugFeedbackResponse

submit_limiter = RateLimiter(max_requests=20, window_seconds=3600)

# Public: students submit anonymously
public_router = APIRouter(prefix="/feedback", tags=["Feedback"])


@public_router.post(
    "/",
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(submit_limiter)],
)
def submit_feedback(
    data: SugFeedbackCreate,
    db: Session = Depends(get_db),
):
    try:
        crud_feedback.create_feedback(db, data)
    except IntegrityError:
        db.rollback()
        # duplicate submission, treat as success
    return {"message": "Thank you, your feedback has been submitted anonymously"}


# Admin login: separate router, because it can't require a token
admin_auth_router = APIRouter(prefix="/admin", tags=["Admin Feedback"])


@admin_auth_router.post("/login")
def admin_login(form: OAuth2PasswordRequestForm = Depends()):
    if not authenticate_admin(form.username, form.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
        )
    return {"access_token": create_admin_token(), "token_type": "bearer"}


# Admin only: every route here requires a valid token
admin_router = APIRouter(
    prefix="/admin/feedback",
    tags=["Admin Feedback"],
    dependencies=[Depends(verify_admin)],
)


@admin_router.get("/", response_model=list[SugFeedbackResponse])
def list_feedback(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud_feedback.get_all_feedback(db, skip=skip, limit=limit)


@admin_router.get("/{feedback_id}", response_model=SugFeedbackResponse)
def read_feedback(feedback_id: int, db: Session = Depends(get_db)):
    feedback = crud_feedback.get_feedback(db, feedback_id)
    if feedback is None:
        raise HTTPException(status_code=404, detail="Feedback not found")
    return feedback


@admin_router.delete("/{feedback_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_feedback(feedback_id: int, db: Session = Depends(get_db)):
    if not crud_feedback.delete_feedback(db, feedback_id):
        raise HTTPException(status_code=404, detail="Feedback not found")