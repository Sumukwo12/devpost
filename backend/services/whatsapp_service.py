import logging
from typing import Optional, Dict, Any
import os
import requests

logger = logging.getLogger(__name__)


class WhatsAppService:
    """Service for WhatsApp bot integration"""
    
    def __init__(self):
        self.twilio_account_sid = os.getenv("TWILIO_ACCOUNT_SID", "")
        self.twilio_auth_token = os.getenv("TWILIO_AUTH_TOKEN", "")
        self.twilio_phone = os.getenv("TWILIO_PHONE_NUMBER", "")
        self.twilio_api_url = "https://api.twilio.com/2010-04-01"
    
    async def process_message(self, phone_number: str, message: str) -> str:
        """Process incoming WhatsApp message"""
        try:
            logger.info(f"Processing WhatsApp message from {phone_number}")
            
            # Detect message type and content
            if message.startswith('http'):
                # It's a link
                return await self._handle_link_verification(phone_number, message)
            else:
                # It's text
                return await self._handle_text_verification(phone_number, message)
        except Exception as e:
            logger.error(f"Error processing WhatsApp message: {str(e)}")
            return "Sorry, I couldn't process your request. Please try again."
    
    async def process_media(self, phone_number: str, media_url: str, media_type: str) -> str:
        """Process media (image/video) from WhatsApp"""
        try:
            logger.info(f"Processing {media_type} from {phone_number}")
            
            if media_type == 'image':
                return await self._handle_image_verification(phone_number, media_url)
            elif media_type == 'video':
                return await self._handle_video_verification(phone_number, media_url)
            else:
                return "Media type not supported. Please send text, images, or videos."
        except Exception as e:
            logger.error(f"Error processing WhatsApp media: {str(e)}")
            return "Sorry, I couldn't process your media. Please try again."
    
    async def _handle_text_verification(self, phone_number: str, text: str) -> str:
        """Handle text verification"""
        from services.verification_service import VerificationService
        
        service = VerificationService()
        result = await service.verify_text(text[:500])
        
        return self._format_whatsapp_response(result)
    
    async def _handle_link_verification(self, phone_number: str, url: str) -> str:
        """Handle link verification"""
        from services.verification_service import VerificationService
        
        service = VerificationService()
        result = await service.verify_link(url)
        
        return self._format_whatsapp_response(result)
    
    async def _handle_image_verification(self, phone_number: str, media_url: str) -> str:
        """Handle image verification"""
        try:
            # Download image
            response = requests.get(media_url)
            if response.status_code != 200:
                return "Could not download image. Please try again."
            
            from io import BytesIO
            from services.ocr_service import OCRService
            from services.verification_service import VerificationService
            
            image_file = BytesIO(response.content)
            ocr_service = OCRService()
            extracted_text = await ocr_service.extract_text(image_file)
            
            if extracted_text:
                verification_service = VerificationService()
                result = await verification_service.verify_text(extracted_text[:500])
                result["extractedText"] = extracted_text
                return self._format_whatsapp_response(result)
            else:
                return "Could not extract text from image. Please try a clearer image."
        except Exception as e:
            logger.error(f"Error handling image: {str(e)}")
            return "Error processing image. Please try again."
    
    async def _handle_video_verification(self, phone_number: str, media_url: str) -> str:
        """Handle video verification"""
        try:
            # Download video
            response = requests.get(media_url)
            if response.status_code != 200:
                return "Could not download video. Please try again."
            
            from io import BytesIO
            from services.video_service import VideoService
            from services.verification_service import VerificationService
            
            video_file = BytesIO(response.content)
            video_service = VideoService()
            extracted_speech = await video_service.extract_speech(video_file)
            
            if extracted_speech:
                verification_service = VerificationService()
                result = await verification_service.verify_text(extracted_speech[:500])
                result["extractedText"] = extracted_speech
                return self._format_whatsapp_response(result)
            else:
                return "Could not extract speech from video. Please try a clearer video."
        except Exception as e:
            logger.error(f"Error handling video: {str(e)}")
            return "Error processing video. Please try again."
    
    def _format_whatsapp_response(self, result: Dict[str, Any]) -> str:
        """Format verification result for WhatsApp"""
        
        score = result.get("truthScore", 50)
        verdict = result.get("verdict", "unknown")
        
        # Get verdict emoji
        if verdict == "likely_reliable":
            emoji = "✅"
            verdict_text = "Likely Reliable"
        elif verdict == "suspicious":
            emoji = "⚠️"
            verdict_text = "Suspicious"
        else:
            emoji = "❌"
            verdict_text = "Likely False"
        
        # Build response
        message = f"""
{emoji} *ClariFact Verification*

*Truth Score:* {score}/100
*Verdict:* {verdict_text}
*Confidence:* {result.get('confidence', 70)}%

*Analysis:*
{result.get('analysis', 'Analysis complete')}

*Sources:* {', '.join(result.get('sources', []))}

💡 _Share more content to verify!_
        """.strip()
        
        if result.get("extractedText"):
            message += f"\n\n📝 *Extracted Text:*\n{result['extractedText'][:200]}..."
        
        return message
    
    async def send_message(self, phone_number: str, message: str) -> bool:
        """Send WhatsApp message via Twilio"""
        try:
            if not self.twilio_account_sid or not self.twilio_auth_token:
                logger.warning("Twilio credentials not configured")
                return False
            
            url = f"{self.twilio_api_url}/Accounts/{self.twilio_account_sid}/Messages.json"
            
            data = {
                "From": f"whatsapp:{self.twilio_phone}",
                "To": f"whatsapp:{phone_number}",
                "Body": message
            }
            
            response = requests.post(
                url,
                data=data,
                auth=(self.twilio_account_sid, self.twilio_auth_token)
            )
            
            if response.status_code == 201:
                logger.info(f"Message sent to {phone_number}")
                return True
            else:
                logger.error(f"Failed to send message: {response.text}")
                return False
        except Exception as e:
            logger.error(f"Error sending WhatsApp message: {str(e)}")
            return False
