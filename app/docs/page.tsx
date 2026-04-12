'use client';

import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Code, Terminal, BookOpen, FileText } from 'lucide-react';

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Documentation
          </h1>
          <p className="text-lg text-muted-foreground">
            Complete API reference and integration guides for ClariFact
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6 hover:border-primary/50 transition cursor-pointer group">
            <div className="flex items-start gap-4">
              <Code className="w-8 h-8 text-primary group-hover:text-primary transition mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  REST API
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete REST API endpoints for verification, analysis, and data processing
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href="#api-endpoints">View Endpoints</Link>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:border-primary/50 transition cursor-pointer group">
            <div className="flex items-start gap-4">
              <Terminal className="w-8 h-8 text-accent group-hover:text-accent transition mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Installation
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Quick start guide for setting up ClariFact in your environment
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href="#installation">Get Started</Link>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:border-primary/50 transition cursor-pointer group">
            <div className="flex items-start gap-4">
              <BookOpen className="w-8 h-8 text-primary group-hover:text-primary transition mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Integration Guides
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Step-by-step integration guides for web apps, browser extensions, and bots
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href="#integration">Learn More</Link>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:border-primary/50 transition cursor-pointer group">
            <div className="flex items-start gap-4">
              <FileText className="w-8 h-8 text-accent group-hover:text-accent transition mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Deployment
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Production deployment guides for all platforms and services
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href="#deployment">View Guide</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* API Endpoints Section */}
        <section id="api-endpoints" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-6">REST API Endpoints</h2>
          
          <div className="space-y-6">
            {/* Text Verification */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <code className="bg-muted px-3 py-1 rounded text-sm font-mono text-primary">
                  POST /api/verify/text
                </code>
              </div>
              <p className="text-muted-foreground mb-4">
                Verify text claims and get truth scores with AI analysis
              </p>
              <pre className="bg-muted/50 p-4 rounded text-xs overflow-x-auto mb-4">
                <code>{`{
  "content": "The Earth orbits the Sun",
  "language": "en"
}`}</code>
              </pre>
              <p className="text-xs text-muted-foreground">
                Returns: truthScore (0-100), verdict, claims, analysis, sources, confidence
              </p>
            </Card>

            {/* Link Verification */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <code className="bg-muted px-3 py-1 rounded text-sm font-mono text-primary">
                  POST /api/verify/link
                </code>
              </div>
              <p className="text-muted-foreground mb-4">
                Analyze URLs for credibility, phishing, and content quality
              </p>
              <pre className="bg-muted/50 p-4 rounded text-xs overflow-x-auto mb-4">
                <code>{`{
  "url": "https://example.com/article"
}`}</code>
              </pre>
              <p className="text-xs text-muted-foreground">
                Returns: trustScore, domain info, content preview, safety checks
              </p>
            </Card>

            {/* Image Analysis */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <code className="bg-muted px-3 py-1 rounded text-sm font-mono text-primary">
                  POST /api/verify/image
                </code>
              </div>
              <p className="text-muted-foreground mb-4">
                Extract text from images with OCR and detect manipulation
              </p>
              <p className="text-xs text-muted-foreground">
                Accepts: multipart/form-data with image file
              </p>
              <p className="text-xs text-muted-foreground mt-4">
                Returns: extractedText, manipulation score, claims detected
              </p>
            </Card>

            {/* Video Analysis */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <code className="bg-muted px-3 py-1 rounded text-sm font-mono text-primary">
                  POST /api/verify/video
                </code>
              </div>
              <p className="text-muted-foreground mb-4">
                Process videos with speech-to-text and deepfake detection
              </p>
              <p className="text-xs text-muted-foreground">
                Accepts: multipart/form-data with video file
              </p>
              <p className="text-xs text-muted-foreground mt-4">
                Returns: transcript, claims, deepfake score, analysis
              </p>
            </Card>
          </div>
        </section>

        {/* Installation Section */}
        <section id="installation" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-6">Installation</h2>
          
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Frontend Setup</h3>
            <pre className="bg-muted/50 p-4 rounded text-xs overflow-x-auto mb-4 font-mono">
              <code>{`npm install
npm run dev
# Visit http://localhost:3000`}</code>
            </pre>
          </Card>

          <Card className="p-6 mt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Backend Setup</h3>
            <pre className="bg-muted/50 p-4 rounded text-xs overflow-x-auto mb-4 font-mono">
              <code>{`cd backend
pip install -r requirements.txt
python main.py
# API available at http://localhost:8000`}</code>
            </pre>
          </Card>
        </section>

        {/* Support Section */}
        <section className="text-center py-12 border-t border-border mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">Need Help?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Check the comprehensive documentation files in the project or contact support
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild variant="outline">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/verify">Try Verification</Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
