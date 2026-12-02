from datetime import datetime
from typing import Annotated, Optional

from pydantic import BaseModel, ConfigDict, Field, model_validator

from models.feedback import (
    ExecutiveRole,
    FallingShortArea,
    MeetsExpectations,
    PublicityOverService,
    UpdateFrequency,
)

Rating = Annotated[Optional[int], Field(ge=1, le=10)]


class SugFeedbackBase(BaseModel):
    # Section 1: ratings, 1 to 10
    rating_overall: Rating = None
    rating_promises: Rating = None
    rating_accessibility: Rating = None
    rating_responsiveness: Rating = None
    rating_transparency: Rating = None
    rating_welfare: Rating = None
    rating_communication: Rating = None
    rating_service_delivery: Rating = None

    # Section 2: multiple choice
    meets_expectations: Optional[MeetsExpectations] = None
    falling_short_area: Optional[FallingShortArea] = None
    falling_short_executive: Optional[ExecutiveRole] = None
    publicity_over_service: Optional[PublicityOverService] = None
    update_frequency: Optional[UpdateFrequency] = None

    # Section 3: open feedback
    failed_to_deliver: Optional[str] = None
    biggest_failure: Optional[str] = None
    ignored_concerns: Optional[str] = None
    disagreed_decisions: Optional[str] = None
    stop_start_continue: Optional[str] = None
    pressing_issues: Optional[str] = None
    question_for_president: Optional[str] = None


class SugFeedbackCreate(SugFeedbackBase):
    @model_validator(mode="after")
    def at_least_one_answer(self):
        for value in self.model_dump().values():
            if isinstance(value, str):
                if value.strip():
                    return self
            elif value is not None:
                return self
        raise ValueError("Answer at least one question")


class SugFeedbackResponse(SugFeedbackBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)