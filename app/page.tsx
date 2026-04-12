import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Shield, Zap, Globe, Smartphone } from "lucide-react";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        {/* Modern Video Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://player.vimeo.com/external/517614068.sd.mp4?s=1862900726b28f7476722d765790be680f555d4d" type="video/mp4" />
          </video>
          {/* Enhanced Overlay for readability */}
          <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px] z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 z-20"></div>
        </div>

        <div className="relative z-30 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance mb-6 text-foreground">
              Detect Misinformation with <span className="text-primary">Confidence</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              ClariFact uses advanced AI and fact-checking to verify claims, images, and videos. Get truth scores and detailed analysis instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/verify">Start Verifying</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 hidden md:flex items-center justify-center">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 aspect-square flex items-center justify-center backdrop-blur-sm border border-white/10 shadow-2xl">
              <div className="text-center">
                <Shield className="w-24 h-24 text-primary mx-auto mb-4" />
                <p className="text-sm text-muted-foreground">AI-Powered Verification</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Powerful Verification Features
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Analyze text, links, images, and videos to detect misinformation and get truth scores
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-background border border-border rounded-lg p-6">
              <Zap className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Text & Claim Analysis</h3>
              <p className="text-muted-foreground">Extract and verify claims with AI-powered analysis and fact-checking databases</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6">
              <Globe className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Link Verification</h3>
              <p className="text-muted-foreground">Check URL credibility, detect phishing attempts, and analyze linked content</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6">
              <Shield className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Image Detection</h3>
              <p className="text-muted-foreground">Extract text from images with OCR and detect manipulated or synthetic content</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6">
              <Smartphone className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Video Analysis</h3>
              <p className="text-muted-foreground">Process videos with speech-to-text and deepfake detection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section id="platforms" className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Available on All Platforms
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Verify misinformation wherever you are
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 text-foreground">Web App</h3>
            <p className="text-muted-foreground mb-4">Full-featured verification portal</p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/verify">Open Web App</Link>
            </Button>
          </div>
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <Smartphone className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 text-foreground">Browser Extension</h3>
            <p className="text-muted-foreground mb-4">Real-time detection as you browse</p>
            <Button variant="outline" className="w-full" disabled>
              Coming Soon
            </Button>
          </div>
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 text-foreground">WhatsApp Bot</h3>
            <p className="text-muted-foreground mb-4">Verify directly in your chats</p>
            <Button variant="outline" className="w-full" disabled>
              Coming Soon
            </Button>
          </div>
        </div>
      </section>

      {/* Truth Score Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5 border-y border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Truth Score System
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Every verification generates a truth score from 0-100
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-destructive mb-2">0-33</div>
              <p className="font-semibold text-foreground mb-2">Likely False</p>
              <p className="text-sm text-muted-foreground">High probability of misinformation detected</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-2">34-66</div>
              <p className="font-semibold text-foreground mb-2">Suspicious</p>
              <p className="text-sm text-muted-foreground">Mixed signals or insufficient verification data</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">67-100</div>
              <p className="font-semibold text-foreground mb-2">Likely Reliable</p>
              <p className="text-sm text-muted-foreground">Strong evidence supports the claim</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
          Start Verifying Today
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of users fighting misinformation with AI-powered fact-checking
        </p>
        <Button asChild size="lg" className="px-8">
          <Link href="/verify">Begin Verification</Link>
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="ClariFact Logo" className="h-6 w-auto" />
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering truth detection with AI and fact-checking
            </p>
            <div className="text-sm text-muted-foreground">
              © 2024 ClariFact. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
