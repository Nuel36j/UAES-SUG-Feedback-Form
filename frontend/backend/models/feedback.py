import enum
from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime

from sqlalchemy import DateTime, Enum, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.sql import func
from core.database import Base


class MeetsExpectations(enum.Enum):
    YES = "yes"
    PARTIALLY = "partially"
    NO = "no"
    NOT_SURE = "not_sure"


class FallingShortArea(enum.Enum):
    STUDENT_WELFARE = "student_welfare"
    ACADEMIC_ADVOCACY = "academic_advocacy"
    COMMUNICATION = "communication"
    PROJECT_EXECUTION = "project_execution"
    TRANSPARENCY_ACCOUNTABILITY = "transparency_accountability"
    STUDENT_REPRESENTATION = "student_representation"
    OTHER = "other"


class ExecutiveRole(enum.Enum):
    PRESIDENT = "president"
    VICE_PRESIDENT = "vice_president"
    SECRETARY_GENERAL = "secretary_general"
    ASSISTANT_SECRETARY_GENERAL = "assistant_secretary_general"
    PRO_DIRECTOR_OF_INFORMATION = "pro_director_of_information"
    DIRECTOR_OF_TREASURY = "director_of_treasury"
    DIRECTOR_OF_FINANCE = "director_of_finance"
    DIRECTOR_OF_WELFARE = "director_of_welfare"
    DIRECTOR_OF_SPORTS = "director_of_sports"
    DIRECTOR_OF_SOCIALS = "director_of_socials"
    DIRECTOR_OF_TRANSPORT = "director_of_transport"
    DIRECTOR_OF_ACADEMICS = "director_of_academics"


class PublicityOverService(enum.Enum):
    YES = "yes"
    NO = "no"
    TO_SOME_EXTENT = "to_some_extent"
    NOT_SURE = "not_sure"


class UpdateFrequency(enum.Enum):
    VERY_OFTEN = "very_often"
    OCCASIONALLY = "occasionally"
    RARELY = "rarely"
    NEVER = "never"


class SugFeedback(Base):
    __tablename__ = "sug_feedback"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    # Section 1: ratings, 1 to 10
    rating_overall: Mapped[Optional[int]] = mapped_column(Integer)          # 1
    rating_promises: Mapped[Optional[int]] = mapped_column(Integer)         # 2
    rating_accessibility: Mapped[Optional[int]] = mapped_column(Integer)    # 3
    rating_responsiveness: Mapped[Optional[int]] = mapped_column(Integer)   # 4
    rating_transparency: Mapped[Optional[int]] = mapped_column(Integer)     # 5
    rating_welfare: Mapped[Optional[int]] = mapped_column(Integer)          # 6
    rating_communication: Mapped[Optional[int]] = mapped_column(Integer)    # 7
    rating_service_delivery: Mapped[Optional[int]] = mapped_column(Integer) # 8

    # Section 2: multiple choice
    meets_expectations: Mapped[Optional[MeetsExpectations]] = mapped_column(
        Enum(MeetsExpectations, native_enum=False)
    )  # 9
    falling_short_area: Mapped[Optional[FallingShortArea]] = mapped_column(
        Enum(FallingShortArea, native_enum=False)
    )  # 10
    falling_short_executive: Mapped[Optional[ExecutiveRole]] = mapped_column(
        Enum(ExecutiveRole, native_enum=False)
    )  # 11
    publicity_over_service: Mapped[Optional[PublicityOverService]] = mapped_column(
        Enum(PublicityOverService, native_enum=False)
    )  # 12
    update_frequency: Mapped[Optional[UpdateFrequency]] = mapped_column(
        Enum(UpdateFrequency, native_enum=False)
    )  # 13

    # Section 3: open feedback
    failed_to_deliver: Mapped[Optional[str]] = mapped_column(Text)      # 14
    biggest_failure: Mapped[Optional[str]] = mapped_column(Text)        # 15
    ignored_concerns: Mapped[Optional[str]] = mapped_column(Text)       # 16
    disagreed_decisions: Mapped[Optional[str]] = mapped_column(Text)    # 17
    stop_start_continue: Mapped[Optional[str]] = mapped_column(Text)    # 18
    pressing_issues: Mapped[Optional[str]] = mapped_column(Text)        # 19
    question_for_president: Mapped[Optional[str]] = mapped_column(Text) # 20