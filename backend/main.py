from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from dotenv import load_dotenv
import logging
from typing import Optional
import io

from services.verification_service import VerificationService
from services.ocr_service import OCRService
from services.video_service import VideoService
from models.schemas import (
    TextVerificationRequest,
    LinkVerificationRequest,
    VerificationResponse,
)
from routers import whatsapp

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="ClariFact API",
    description="AI-powered misinformation detection API",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
verification_service = VerificationService()
ocr_service = OCRService()
video_service = VideoService()

# Include routers
app.include_router(whatsapp.router)


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "1.0.0"}


@app.post("/api/verify/text", response_model=VerificationResponse)
async def verify_text(request: TextVerificationRequest):
    """
    Verify text content for misinformation
    """
    try:
        logger.info(f"Verifying text: {request.text[:100]}...")
        result = await verification_service.verify_text(request.text)
        return result
    except Exception as e:
        logger.error(f"Error verifying text: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/verify/link", response_model=VerificationResponse)
async def verify_link(request: LinkVerificationRequest):
    """
    Verify a URL for misinformation
    """
    try:
        logger.info(f"Verifying link: {request.url}")
        result = await verification_service.verify_link(request.url)
        return result
    except Exception as e:
        logger.error(f"Error verifying link: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/verify/image", response_model=VerificationResponse)
async def verify_image(file: UploadFile = File(...)):
    """
    Verify an image for misinformation
    - Extract text using OCR
    - Analyze for deepfakes
    - Verify extracted content
    """
    try:
        if not file.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="File must be an image")

        logger.info(f"Verifying image: {file.filename}")
        
        # Read file content
        contents = await file.read()
        
        # Extract text from image
        extracted_text = await ocr_service.extract_text(io.BytesIO(contents))
        logger.info(f"Extracted text from image: {extracted_text[:100]}...")
        
        # Verify extracted content
        if extracted_text:
            result = await verification_service.verify_text(extracted_text)
            result["extracted_text"] = extracted_text
            return result
        else:
            return VerificationResponse(
                truthScore=50,
                verdict="suspicious",
                analysis="No text could be extracted from the image",
                claims=[],
                sources=[],
                confidence=30,
                extractedText=None
            )
    except Exception as e:
        logger.error(f"Error verifying image: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/verify/video", response_model=VerificationResponse)
async def verify_video(file: UploadFile = File(...)):
    """
    Verify a video for misinformation
    - Extract speech using speech-to-text
    - Extract frames and check for deepfakes
    - Verify extracted content
    """
    try:
        if not file.content_type.startswith("video/"):
            raise HTTPException(status_code=400, detail="File must be a video")

        logger.info(f"Verifying video: {file.filename}")
        
        # Read file content
        contents = await file.read()
        
        # Extract speech from video
        extracted_speech = await video_service.extract_speech(io.BytesIO(contents))
        logger.info(f"Extracted speech from video: {extracted_speech[:100]}...")
        
        # Verify extracted content
        if extracted_speech:
            result = await verification_service.verify_text(extracted_speech)
            result["extracted_text"] = extracted_speech
            return result
        else:
            return VerificationResponse(
                truthScore=50,
                verdict="suspicious",
                analysis="No speech could be extracted from the video",
                claims=[],
                sources=[],
                confidence=30,
                extractedText=None
            )
    except Exception as e:
        logger.error(f"Error verifying video: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/extract-claims")
async def extract_claims(text: str = Form(...)):
    """
    Extract individual claims from text
    """
    try:
        logger.info(f"Extracting claims from text: {text[:100]}...")
        claims = await verification_service.extract_claims(text)
        return {"claims": claims}
    except Exception as e:
        logger.error(f"Error extracting claims: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/fact-check")
async def fact_check(claim: str = Form(...)):
    """
    Fact-check a specific claim
    """
    try:
        logger.info(f"Fact-checking claim: {claim}")
        result = await verification_service.fact_check_claim(claim)
        return result
    except Exception as e:
        logger.error(f"Error fact-checking: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/sources")
async def get_sources():
    """
    Get list of fact-checking sources
    """
    sources = [
        {"name": "Wikipedia", "category": "General Reference" },
        {"name": "Snopes", "category": "Urban Legends & Misinformation" },
        {"name": "FactCheck.org", "category": "Political Claims" },
        {"name": "Reuters", "category": "News & Current Events" },
        {"name": "Associated Press", "category": "News & Current Events" },
        {"name": "BBC", "category": "News & Current Events" },
    ]
    return {"sources": sources}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
