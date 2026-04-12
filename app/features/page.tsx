'use client';

import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  FileText, 
  Globe, 
  Image, 
  Video, 
  Chrome, 
  MessageCircle, 
  Zap,
  Shield,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  BarChart3
} from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      icon: FileText,
      title: 'Text Verification',
      description: 'Extract and verify claims from text with AI-powered analysis and fact-checking',
      link: '/verify?tab=text',
      color: 'text-primary'
    },
    {
      icon: Globe,
      title: 'Link Analysis',
      description: 'Check URL credibility, detect phishing, and analyze linked content reliability',
      link: '/verify?tab=link',
      color: 'text-accent'
    },
    {
      icon: Image,
      title: 'Image Detection',
      description: 'Extract text from images with OCR and detect manipulated or synthetic content',
      link: '/verify?tab=image',
      color: 'text-primary'
    },
    {
      icon: Video,
      title: 'Video Analysis',
      description: 'Process videos with speech-to-text and deepfake detection',
      link: '/verify?tab=video',
      color: 'text-accent'
    },
    {
      icon: Chrome,
      title: 'Browser Extension',
      description: 'Real-time misinformation detection as you browse the web',
      link: '/verify',
      color: 'text-primary'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Bot',
      description: 'Verify content directly in your WhatsApp conversations',
      link: '/verify',
      color: 'text-accent'
    }
  ];

  const truthScoreRanges = [
    {
      icon: CheckCircle,
      range: '67-100',
      verdict: 'Likely Reliable',
      description: 'Strong evidence supports the claim',
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      icon: HelpCircle,
      range: '34-66',
      verdict: 'Suspicious',
      description: 'Mixed signals or insufficient verification data',
      color: 'text-accent',
      bg: 'bg-accent/10'
    },
    {
      icon: AlertCircle,
      range: '0-33',
      verdict: 'Likely False',
      description: 'High probability of misinformation detected',
      color: 'text-destructive',
      bg: 'bg-destructive/10'
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            All Features
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive misinformation detection across all platforms and content types
          </p>
        </div>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Verification Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="p-6 hover:shadow-lg transition group">
                  <Icon className={`w-10 h-10 ${feature.color} mb-4 group-hover:scale-110 transition`} />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {feature.description}
                  </p>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href={feature.link}>
                      Try Now
                    </Link>
                  </Button>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Truth Score System */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Truth Score System</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {truthScoreRanges.map((range) => {
              const Icon = range.icon;
              return (
                <Card key={range.range} className={`p-6 ${range.bg} border-2`}>
                  <Icon className={`w-10 h-10 ${range.color} mb-4`} />
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {range.range}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {range.verdict}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {range.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-16 bg-card border border-border rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: 'Submit Content',
                description: 'Upload text, link, image, or video for analysis'
              },
              {
                step: '2',
                title: 'Extract Claims',
                description: 'AI automatically identifies and extracts verifiable claims'
              },
              {
                step: '3',
                title: 'Verify & Analyze',
                description: 'Cross-reference with fact-checking databases and sources'
              },
              {
                step: '4',
                title: 'Get Truth Score',
                description: 'Receive detailed report with 0-100 truth score'
              }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Analytics Features */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-8">Advanced Analytics</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <BarChart3 className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Detailed Analytics
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Track verification history, get insights on misinformation patterns, and export reports
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/verify">View Analytics</Link>
              </Button>
            </Card>

            <Card className="p-6">
              <Zap className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Real-time Detection
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get instant alerts and live updates on suspicious content across web and social media
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/verify">Enable Alerts</Link>
              </Button>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center py-12 border-t border-border">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Detect Misinformation?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start using ClariFact today to verify claims and fight misinformation
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg">
              <Link href="/verify">Start Verifying</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Learn More</Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
