from datetime import datetime
from enum import StrEnum
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class ProductProgress(StrEnum):
    IDEA = "idea"
    PROTOTYPE_IN_PROGRESS = "prototype_in_progress"
    PROTOTYPE_READY = "prototype_ready"
    READY_FOR_REVIEW = "ready_for_review"
    AVAILABLE = "available"


class ProductCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=3, max_length=180)
    description: str = Field(min_length=20, max_length=10_000)
    progress: ProductProgress = ProductProgress.IDEA


class ProductRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    creator_id: UUID
    title: str
    description: str
    progress: ProductProgress
    is_approved_for_sale: bool
    created_at: datetime
