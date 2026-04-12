'use client';

import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Shield, Target, Users, Award, Zap, Lock } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Shield className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-4">
            About ClariFact
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We&apos;re on a mission to empower individuals and organizations with the tools to detect misinformation and make informed decisions in an increasingly complex information landscape.
          </p>
        </section>

        {/* Mission Section */}
        <section className="mb-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-4">
              ClariFact leverages advanced artificial intelligence and fact-checking databases to verify claims, analyze content credibility, and provide truth scores that help users distinguish reliable information from misinformation.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              In an era of deepfakes, manipulated media, and coordinated disinformation campaigns, reliable tools for verification are essential for maintaining informed societies.
            </p>
            <p className="text-lg text-muted-foreground">
              Our platform is designed to be accessible, easy to use, and available across all devices and platforms—from web browsers to mobile apps and social media integrations.
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-border flex items-center justify-center min-h-96">
            <Target className="w-32 h-32 text-primary/50" />
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Accuracy</h3>
              <p className="text-muted-foreground">
                We prioritize accuracy and reliability in every verification using cutting-edge AI and trusted fact-checking databases.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Users className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Accessibility</h3>
              <p className="text-muted-foreground">
                ClariFact is designed for everyone—simple enough for casual users, powerful enough for researchers and journalists.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Privacy</h3>
              <p className="text-muted-foreground">
                We protect user privacy with encrypted communications and never sell personal data to third parties.
              </p>
            </Card>
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-16 bg-card border border-border rounded-lg p-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Choose ClariFact</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Get results in seconds, not minutes. Our optimized AI models process information instantly.'
              },
              {
                icon: Target,
                title: 'Multi-Format Analysis',
                description: 'Verify text, links, images, and videos all in one place with unified truth scoring.'
              },
              {
                icon: Award,
                title: 'Trusted Sources',
                description: 'Cross-reference with verified fact-checking databases and credible news sources.'
              },
              {
                icon: Shield,
                title: 'Advanced Detection',
                description: 'Detect deepfakes, image manipulation, phishing attempts, and synthetic media.'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4">
                  <Icon className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Approach</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="text-4xl font-bold text-primary mb-4">AI-Powered</div>
              <p className="text-muted-foreground">
                Leveraging machine learning and natural language processing to understand context and detect nuanced misinformation patterns.
              </p>
            </Card>

            <Card className="p-6">
              <div className="text-4xl font-bold text-accent mb-4">Transparent</div>
              <p className="text-muted-foreground">
                Users always see how we arrived at verdicts with detailed analysis, source citations, and confidence scores.
              </p>
            </Card>

            <Card className="p-6">
              <div className="text-4xl font-bold text-primary mb-4">Evolving</div>
              <p className="text-muted-foreground">
                Continuously updated with new fact-checking data and improved detection algorithms to stay ahead of evolving tactics.
              </p>
            </Card>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8 border border-border">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">By The Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">4</div>
              <p className="text-muted-foreground">Content Types</p>
              <p className="text-sm text-muted-foreground">Verified Daily</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">1000+</div>
              <p className="text-muted-foreground">Fact-Checking</p>
              <p className="text-sm text-muted-foreground">Sources</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <p className="text-muted-foreground">Accuracy</p>
              <p className="text-sm text-muted-foreground">Rate</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">3</div>
              <p className="text-muted-foreground">Platform</p>
              <p className="text-sm text-muted-foreground">Types</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center py-12 border-t border-border">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Join Us in the Fight Against Misinformation
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start verifying information today and help build a more informed society
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg">
              <Link href="/verify">Start Verifying</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/features">Explore Features</Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
