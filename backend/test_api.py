"""
ClariFact API Test Suite
Tests for backend verification endpoints
"""

import pytest
import json
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


class TestHealth:
    """Health check endpoint tests"""
    
    def test_health_check(self):
        """Test health check endpoint"""
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"


class TestTextVerification:
    """Text verification endpoint tests"""
    
    def test_verify_valid_text(self):
        """Test verification with valid text"""
        response = client.post(
            "/api/verify/text",
            json={"text": "The Earth is a sphere orbiting the sun"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "truthScore" in data
        assert "verdict" in data
        assert data["truthScore"] >= 0 and data["truthScore"] <= 100
    
    def test_verify_too_short_text(self):
        """Test with text too short"""
        response = client.post(
            "/api/verify/text",
            json={"text": "Short"}
        )
        assert response.status_code == 422  # Validation error
    
    def test_verify_empty_text(self):
        """Test with empty text"""
        response = client.post(
            "/api/verify/text",
            json={"text": ""}
        )
        assert response.status_code == 422


class TestLinkVerification:
    """Link verification endpoint tests"""
    
    def test_verify_valid_link(self):
        """Test verification with valid URL"""
        response = client.post(
            "/api/verify/link",
            json={"url": "https://www.example.com"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "truthScore" in data
        assert "url" in data
    
    def test_verify_invalid_url(self):
        """Test with invalid URL format"""
        response = client.post(
            "/api/verify/link",
            json={"url": "not-a-url"}
        )
        assert response.status_code == 422  # Validation error


class TestClaimsExtraction:
    """Claims extraction endpoint tests"""
    
    def test_extract_claims(self):
        """Test claim extraction"""
        response = client.post(
            "/api/extract-claims",
            data={"text": "The moon affects tides. The moon is made of cheese. NASA landed on the moon."}
        )
        assert response.status_code == 200
        data = response.json()
        assert "claims" in data
        assert len(data["claims"]) > 0
        assert isinstance(data["claims"], list)


class TestFactChecking:
    """Fact-checking endpoint tests"""
    
    def test_factcheck_claim(self):
        """Test fact-checking a claim"""
        response = client.post(
            "/api/fact-check",
            data={"claim": "Water boils at 100 degrees Celsius"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "verdict" in data
        assert data["verdict"] in ["true", "false", "partially_true", "unverifiable"]
        assert "confidence" in data


class TestSources:
    """Sources endpoint tests"""
    
    def test_get_sources(self):
        """Test getting available sources"""
        response = client.get("/api/sources")
        assert response.status_code == 200
        data = response.json()
        assert "sources" in data
        assert len(data["sources"]) > 0


class TestWhatsAppWebhook:
    """WhatsApp webhook tests"""
    
    def test_webhook_verification(self):
        """Test webhook verification"""
        response = client.get(
            "/api/whatsapp/webhook",
            params={
                "hub.mode": "subscribe",
                "hub.challenge": "test_challenge_123",
                "hub.verify_token": "clarifact_webhook_token"
            }
        )
        assert response.status_code == 200
        assert response.text == "test_challenge_123"
    
    def test_webhook_invalid_token(self):
        """Test webhook with invalid token"""
        response = client.get(
            "/api/whatsapp/webhook",
            params={
                "hub.mode": "subscribe",
                "hub.challenge": "test_challenge",
                "hub.verify_token": "invalid_token"
            }
        )
        assert response.status_code == 403
    
    def test_bot_status(self):
        """Test bot status endpoint"""
        response = client.get("/api/whatsapp/status")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "active"
        assert "capabilities" in data


class TestErrorHandling:
    """Error handling tests"""
    
    def test_invalid_endpoint(self):
        """Test invalid endpoint"""
        response = client.get("/api/invalid-endpoint")
        assert response.status_code == 404
    
    def test_method_not_allowed(self):
        """Test method not allowed"""
        response = client.get("/api/verify/text")  # Should be POST
        assert response.status_code == 405


def run_integration_tests():
    """Run full integration test"""
    # Test the complete flow
    
    # 1. Extract claims
    text = "Climate change is causing extreme weather. Scientists agree on this. Renewable energy is expensive."
    claims_response = client.post(
        "/api/extract-claims",
        data={"text": text}
    )
    assert claims_response.status_code == 200
    
    # 2. Verify extracted claims
    for claim in claims_response.json()["claims"][:1]:  # Test first claim
        verify_response = client.post(
            "/api/verify/text",
            json={"text": claim}
        )
        assert verify_response.status_code == 200
        data = verify_response.json()
        
        # 3. Fact-check the claim
        factcheck_response = client.post(
            "/api/fact-check",
            data={"claim": claim}
        )
        assert factcheck_response.status_code == 200


if __name__ == "__main__":
    # Run tests with pytest
    pytest.main([__file__, "-v"])
