from pydantic import BaseModel, HttpUrl, Field
from typing import List, Optional, Literal
from datetime import datetime


class TextVerificationRequest(BaseModel):
    text: str = Field(..., min_length=10, max_length=5000, description="Text to verify")


class LinkVerificationRequest(BaseModel):
    url: HttpUrl = Field(..., description="URL to verify")


class Claim(BaseModel):
    text: str
    score: int = Field(..., ge=0, le=100)


class VerificationResponse(BaseModel):
    truthScore: int = Field(..., ge=0, le=100, description="Truth score from 0-100")
    verdict: Literal["likely_reliable", "suspicious", "likely_false"]
    analysis: str
    claims: List[Claim]
    sources: List[str]
    confidence: int = Field(..., ge=0, le=100)
    processedAt: datetime = Field(default_factory=datetime.utcnow)
    extractedText: Optional[str] = None
    url: Optional[str] = None


class ClaimsExtractionResponse(BaseModel):
    claims: List[str]


class FactCheckResponse(BaseModel):
    claim: str
    verdict: Literal["true", "false", "partially_true", "unverifiable"]
    evidence: List[str]
    sources: List[str]
    confidence: int
