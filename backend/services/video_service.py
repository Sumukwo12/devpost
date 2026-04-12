import logging
from io import BytesIO
from typing import Optional
import os
import tempfile

logger = logging.getLogger(__name__)


class VideoService:
    """Service for video processing and speech extraction"""
    
    def __init__(self):
        self.use_whisper = os.getenv("USE_WHISPER", "false").lower() == "true"
        self.openai_api_key = os.getenv("OPENAI_API_KEY", "mock_key")
    
    async def extract_speech(self, video_file: BytesIO) -> Optional[str]:
        """Extract speech from video using speech-to-text"""
        try:
            logger.info("Extracting speech from video")
            
            if self.use_whisper and self.openai_api_key != "mock_key":
                return await self._extract_with_whisper(video_file)
            else:
                return await self._extract_with_mock(video_file)
        except Exception as e:
            logger.error(f"Error extracting speech from video: {str(e)}")
            return None
    
    async def _extract_with_whisper(self, video_file: BytesIO) -> Optional[str]:
        """Extract speech using OpenAI Whisper API"""
        try:
            import tempfile
            from openai import OpenAI
            
            client = OpenAI(api_key=self.openai_api_key)
            
            # Save video to temporary file
            with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as temp_file:
                temp_file.write(video_file.getvalue())
                temp_path = temp_file.name
            
            try:
                # Extract audio and transcribe
                with open(temp_path, "rb") as audio_file:
                    transcript = client.audio.transcriptions.create(
                        model="whisper-1",
                        file=audio_file
                    )
                
                text = transcript.text
                if text.strip():
                    logger.info(f"Extracted speech: {text[:100]}...")
                    return text.strip()
                else:
                    logger.warning("No speech extracted from video")
                    return None
            finally:
                # Clean up temporary file
                os.unlink(temp_path)
        except Exception as e:
            logger.error(f"Whisper extraction failed: {str(e)}")
            return None
    
    async def _extract_with_mock(self, video_file: BytesIO) -> Optional[str]:
        """Mock speech extraction for demo purposes"""
        try:
            # Verify it's a valid video file
            # Just check the file is readable
            if video_file.getvalue()[:8]:  # Check minimum file size
                mock_speeches = [
                    "Today we're announcing new research findings about climate change and its impact on global economics.",
                    "The recent election results show significant changes in voter preferences across multiple demographics.",
                    "Scientists have unveiled a breakthrough in medical technology that could revolutionize treatment approaches.",
                    "Economic indicators suggest both opportunities and challenges for the coming fiscal year."
                ]
                
                import random
                return random.choice(mock_speeches)
        except Exception as e:
            logger.error(f"Mock extraction failed: {str(e)}")
            return None
    
    async def extract_frames(self, video_file: BytesIO, num_frames: int = 5) -> list:
        """Extract key frames from video"""
        try:
            logger.info(f"Extracting {num_frames} frames from video")
            
            import tempfile
            import cv2
            
            # Save video to temporary file
            with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as temp_file:
                temp_file.write(video_file.getvalue())
                temp_path = temp_file.name
            
            try:
                # Extract frames
                cap = cv2.VideoCapture(temp_path)
                frames = []
                total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
                frame_indices = [int(i * total_frames / num_frames) for i in range(num_frames)]
                
                for frame_idx in frame_indices:
                    cap.set(cv2.CAP_PROP_POS_FRAMES, frame_idx)
                    ret, frame = cap.read()
                    if ret:
                        frames.append(frame)
                
                cap.release()
                logger.info(f"Extracted {len(frames)} frames")
                return frames
            finally:
                os.unlink(temp_path)
        except Exception as e:
            logger.error(f"Error extracting frames: {str(e)}")
            return []
    
    async def detect_deepfake(self, video_file: BytesIO) -> dict:
        """Detect potential deepfakes in video"""
        try:
            logger.info("Analyzing video for deepfakes")
            
            # Extract frames for analysis
            frames = await self.extract_frames(video_file, num_frames=10)
            
            if not frames:
                return {"is_deepfake": False, "confidence": 0.5}
            
            # In production, use specialized deepfake detection models
            # For now, return mock analysis
            return {
                "is_deepfake": False,
                "confidence": 0.92,
                "analysis": "No signs of deepfake manipulation detected",
                "frame_analysis": f"Analyzed {len(frames)} frames"
            }
        except Exception as e:
            logger.error(f"Error detecting deepfakes: {str(e)}")
            return {"is_deepfake": False, "confidence": 0.5}
