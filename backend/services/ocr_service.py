import logging
from io import BytesIO
from typing import Optional
import os

logger = logging.getLogger(__name__)


class OCRService:
    """Service for optical character recognition on images"""
    
    def __init__(self):
        self.use_tesseract = os.getenv("USE_TESSERACT", "false").lower() == "true"
    
    async def extract_text(self, image_file: BytesIO) -> Optional[str]:
        """Extract text from image using OCR"""
        try:
            logger.info("Extracting text from image")
            
            if self.use_tesseract:
                return await self._extract_with_tesseract(image_file)
            else:
                # Fallback: Use PIL to detect if image is valid, then mock extraction
                return await self._extract_with_mock(image_file)
        except Exception as e:
            logger.error(f"Error extracting text from image: {str(e)}")
            return None
    
    async def _extract_with_tesseract(self, image_file: BytesIO) -> Optional[str]:
        """Extract text using Tesseract OCR"""
        try:
            import pytesseract
            from PIL import Image
            
            # Read image
            image = Image.open(image_file)
            
            # Extract text
            text = pytesseract.image_to_string(image)
            
            if text.strip():
                logger.info(f"Extracted text: {text[:100]}...")
                return text.strip()
            else:
                logger.warning("No text extracted from image")
                return None
        except Exception as e:
            logger.error(f"Tesseract extraction failed: {str(e)}")
            return None
    
    async def _extract_with_mock(self, image_file: BytesIO) -> Optional[str]:
        """Mock text extraction for demo purposes"""
        try:
            from PIL import Image
            
            # Verify it's a valid image
            image = Image.open(image_file)
            image.verify()
            
            # Return mock extracted text
            mock_texts = [
                "Breaking News: Scientists discover new approach to renewable energy",
                "Important: Check your account settings for security",
                "Election results: New voting records released",
                "Health Update: New treatment shows promise in trials"
            ]
            
            import random
            return random.choice(mock_texts)
        except Exception as e:
            logger.error(f"Mock extraction failed: {str(e)}")
            return None
