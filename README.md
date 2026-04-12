# ClariFact - AI-Powered Misinformation Detection Platform

A comprehensive multi-platform system for detecting and verifying misinformation using advanced AI and fact-checking techniques.

---

## 📖 Project Showcase

### 💡 Inspiration
In an era where "fake news" and deepfakes can spread across the globe in seconds, we felt the urgent need for a unified, accessible truth-seeking tool. The inspiration for **ClariFact** was simple: truth shouldn't be buried behind complex tools or subscription walls. We wanted to build a "Swiss Army Knife" for verification that meets users exactly where they are—whether that's browsing the web, checking a WhatsApp message, or analyzing a viral image.

### 🛠️ What it does
ClariFact is an AI-powered ecosystem that detects misinformation across all common media types:
- **Text & Claims**: Analyzes statements and extracts core claims for verification.
- **Links & URLs**: Checks domain reputation, SSL status, and content credibility.
- **Images**: Uses OCR to extract embedded text and analyze for manipulation.
- **Videos**: Transcribes speech-to-text to verify spoken claims.
All inputs are distilled into a single, intuitive **Truth Score (0-100)** with detailed analysis and source attribution. It's accessible via a premium Web Dashboard, a real-time Browser Extension, and an instant-response WhatsApp Bot.

### 🏗️ How I built it
Building a multi-modal platform required a robust, high-performance stack:
- **The Brain**: A **FastAPI** backend in Python serves as the intelligence hub, orchestrating AI analysis via **OpenAI**, text extraction through **Tesseract OCR**, and audio transcription with **Whisper**.
- **The Face**: A premium **Next.js 16** frontend designed with **Tailwind CSS** and **shadcn/ui** provides a seamless, professional interface.
- **The Reach**: **Twilio Integration** powers the WhatsApp bot, while a **Chrome Extension (Manifest V3)** provides on-the-go protection.

### 🚧 Challenges I ran into
One of the biggest hurdles was **unifying data formats**. A low-quality voice note from WhatsApp, a high-resolution screenshot, and a complex political article all needed to be normalized. We spent significant time calibrating our heuristic-based scoring system to ensure it was both accurate and explainable, ensuring the system provides "Trust" rather than just a black-box percentage.

### 🏆 Accomplishments that I'm proud of
I am incredibly proud of the **platform synergy**. The fact that the same backend engine can power a web dashboard and a WhatsApp bot simultaneously—while maintaining consistent truth scores—makes the system feel like a true unified ecosystem. Achieving a sub-second response time for link verification was also a major win.

### 🎓 What I learned
This project was a deep dive into **Multi-Modal AI Pipeline Architecture**. I learned how to handle asynchronous processing for heavy media files without blocking the UI. More importantly, I learned that technology is only half the battle; designing for human trust through clear source attribution is just as vital as the logic itself.

### 🔮 What's next for ClariFact AI
The roadmap for ClariFact is ambitious:
- **Real-time Collaboration**: Community-driven verification and consensus.
- **Advanced Deepfake Detection**: Moving beyond speech-to-text into frame-by-frame visual manipulation analysis.
- **Multi-Language Support**: Expanding truth detection to over 50 global languages.
- **Blockchain Verification**: Storing verification history on-chain for immutable truth records.

---

## ✅ Project Features
- **Text Verification**: Analyze claims and detect misinformation in text with detailed analysis.
- **Link Analysis**: Check URLs for credibility, domain reputation, and phishing attempts.
- **Image OCR**: Extract and verify text from images using Tesseract OCR.
- **Video Analysis**: Process videos with speech-to-text verification using OpenAI Whisper.
- **Truth Score System**: 0-100 scale indicating reliability:
  - **0-33 (Red)**: Likely False - High confidence of misinformation.
  - **34-66 (Orange)**: Suspicious - Mixed signals or insufficient data.
  - **67-100 (Green)**: Likely Reliable - Strong evidence supports the claim.
- **Multi-Platform**: Accessible via Web App, Browser Extension, and WhatsApp Bot.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js 18+** & **npm/pnpm**
- **Python 3.9+**
- **Chrome Browser** (for extension)
- **Tesseract OCR** & **FFmpeg** (for real image/video analysis)

### 1. Installation

#### Frontend Setup
```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Accessible at http://localhost:3000
```

#### Backend Setup
```bash
cd backend
# Create and activate virtual environment
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run FastAPI server
python main.py
# Server runs at http://localhost:8000
```

### 2. Browser Extension Setup
1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `extension/` directory.

---

## 🛠️ Enabling Real AI Verification

By default, the system runs in **Mock Mode** for demonstration. To enable real AI:

### Install System Dependencies
1. **Tesseract OCR**: Download from [UB Mannheim](https://github.com/UB-Mannheim/tesseract/wiki) and add to system **PATH**.
2. **FFmpeg**: Download from [Gyan.dev](https://www.gyan.dev/ffmpeg/builds/) and add the `bin` folder to system **PATH**.

### Configure API Keys
Update `backend/.env`:
```env
OPENAI_API_KEY=sk-your-real-key-here
USE_TESSERACT=true
USE_WHISPER=true
```

---

## 📡 API Documentation

**Base URL**: `http://localhost:8000`

### Endpoints
- `GET /health`: Health check.
- `POST /api/verify/text`: Verify text claims.
  - Body: `{ "text": "Claim content..." }`
- `POST /api/verify/link`: Verify URL credibility.
  - Body: `{ "url": "https://..." }`
- `POST /api/verify/image`: Verify image content (Multipart/Form-Data).
- `POST /api/verify/video`: Verify video speech (Multipart/Form-Data).

---

## 📱 WhatsApp Bot Integration

Verify claims directly in WhatsApp via Twilio.

### Setup
1. Create a **Twilio Account** and set up a WhatsApp Sandbox.
2. Configure environment variables in `backend/.env`:
   - `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`.
3. Set your Twilio Webhook URL to: `https://your-api-domain.com/api/whatsapp/webhook`.
4. The bot supports text, images, videos, and links.

---

## 🏗️ Deployment Guide

### Frontend (Vercel)
1. Push your repository to GitHub.
2. Connect to Vercel and set `NEXT_PUBLIC_API_URL` to your backend URL.
3. Deploy.

### Backend (Railway / Render / Docker)
1. Use the provided `Dockerfile.backend`.
2. Configure environment variables on the hosting platform.
3. Ensure Tesseract and FFmpeg are available in the production environment (included in Dockerfile).

---

## 📁 Project Structure
```
ClariFact/
├── app/          # Next.js Frontend
├── backend/      # FastAPI Backend
│   ├── models/   # Pydantic Schemas
│   ├── routers/  # API Routes
│   └── services/ # Business Logic (AI, OCR, Video)
├── components/   # React UI Components
├── extension/    # Chrome Extension
└── public/       # Static Assets
```

---

© 2024 ClariFact. Fighting misinformation one verification at a time.
