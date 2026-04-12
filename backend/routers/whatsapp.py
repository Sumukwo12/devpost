from fastapi import APIRouter, Request, HTTPException, Form
from fastapi.responses import PlainTextResponse
import logging
from services.whatsapp_service import WhatsAppService
import os

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/whatsapp", tags=["whatsapp"])

whatsapp_service = WhatsAppService()

# Webhook verification token
WEBHOOK_TOKEN = os.getenv("WHATSAPP_WEBHOOK_TOKEN", "clarifact_webhook_token")


@router.get("/webhook")
async def verify_webhook(
    hub_mode: str = None,
    hub_challenge: str = None,
    hub_verify_token: str = None
):
    """
    Webhook verification endpoint for WhatsApp/Twilio
    """
    try:
        logger.info("Webhook verification request")
        
        if hub_verify_token != WEBHOOK_TOKEN:
            logger.warning(f"Invalid webhook token: {hub_verify_token}")
            raise HTTPException(status_code=403, detail="Invalid verification token")
        
        if hub_mode == "subscribe":
            logger.info("Webhook verified successfully")
            return PlainTextResponse(hub_challenge)
        
        raise HTTPException(status_code=400, detail="Invalid request")
    except Exception as e:
        logger.error(f"Webhook verification error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/webhook")
async def handle_webhook(request: Request):
    """
    Handle incoming WhatsApp messages
    """
    try:
        body = await request.json()
        logger.info(f"Received webhook: {body}")
        
        # Extract message data
        entry = body.get("entry", [{}])[0]
        changes = entry.get("changes", [{}])
        
        for change in changes:
            value = change.get("value", {})
            messages = value.get("messages", [])
            
            for message in messages:
                phone_number = message.get("from")
                message_type = message.get("type")
                
                if message_type == "text":
                    text_data = message.get("text", {})
                    text = text_data.get("body")
                    await handle_text_message(phone_number, text)
                
                elif message_type == "image":
                    image_data = message.get("image", {})
                    media_url = image_data.get("url")
                    await handle_image_message(phone_number, media_url)
                
                elif message_type == "video":
                    video_data = message.get("video", {})
                    media_url = video_data.get("url")
                    await handle_video_message(phone_number, media_url)
        
        return {"status": "ok"}
    except Exception as e:
        logger.error(f"Webhook error: {str(e)}")
        return {"status": "error", "message": str(e)}


async def handle_text_message(phone_number: str, text: str):
    """Handle incoming text message"""
    try:
        logger.info(f"Processing text from {phone_number}: {text[:50]}...")
        
        # Process message
        response_message = await whatsapp_service.process_message(phone_number, text)
        
        # Send response
        await whatsapp_service.send_message(phone_number, response_message)
    except Exception as e:
        logger.error(f"Error handling text message: {str(e)}")
        # Send error message
        await whatsapp_service.send_message(
            phone_number,
            "Sorry, I encountered an error processing your message. Please try again."
        )


async def handle_image_message(phone_number: str, media_url: str):
    """Handle incoming image message"""
    try:
        logger.info(f"Processing image from {phone_number}")
        
        # Process image
        response_message = await whatsapp_service.process_media(phone_number, media_url, "image")
        
        # Send response
        await whatsapp_service.send_message(phone_number, response_message)
    except Exception as e:
        logger.error(f"Error handling image message: {str(e)}")
        await whatsapp_service.send_message(
            phone_number,
            "Sorry, I encountered an error processing your image. Please try again."
        )


async def handle_video_message(phone_number: str, media_url: str):
    """Handle incoming video message"""
    try:
        logger.info(f"Processing video from {phone_number}")
        
        # Process video
        response_message = await whatsapp_service.process_media(phone_number, media_url, "video")
        
        # Send response
        await whatsapp_service.send_message(phone_number, response_message)
    except Exception as e:
        logger.error(f"Error handling video message: {str(e)}")
        await whatsapp_service.send_message(
            phone_number,
            "Sorry, I encountered an error processing your video. Please try again."
        )


@router.get("/status")
async def get_bot_status():
    """Get WhatsApp bot status"""
    return {
        "status": "active",
        "version": "1.0.0",
        "capabilities": ["text", "image", "video", "link"]
    }
