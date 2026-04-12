'use client';

import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { Mail, MessageSquare, Github, Globe } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend service
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions or feedback? We&apos;d love to hear from you. Contact us for support, partnerships, or inquiries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <Input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more..."
                  className="min-h-32"
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                {submitted ? 'Message Sent!' : 'Send Message'}
              </Button>

              {submitted && (
                <div className="p-4 bg-primary/10 text-primary rounded-lg text-sm">
                  Thank you for reaching out! We&apos;ll get back to you soon.
                </div>
              )}
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Email */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Email</h3>
                  <p className="text-muted-foreground mb-1">General inquiries</p>
                  <a href="mailto:contact@clarifact.com" className="text-primary hover:underline">
                    contact@clarifact.com
                  </a>
                </div>
              </div>
            </Card>

            {/* Support */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <MessageSquare className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Support</h3>
                  <p className="text-muted-foreground mb-1">Technical issues & assistance</p>
                  <a href="mailto:support@clarifact.com" className="text-primary hover:underline">
                    support@clarifact.com
                  </a>
                </div>
              </div>
            </Card>

            {/* GitHub */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <Github className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Open Source</h3>
                  <p className="text-muted-foreground mb-1">Contributing & development</p>
                  <a href="https://github.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    github.com/clarifact
                  </a>
                </div>
              </div>
            </Card>

            {/* FAQ Link */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">FAQ</h3>
                  <p className="text-muted-foreground mb-3">Find answers to common questions</p>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/">View FAQ</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Response Time</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We typically respond to inquiries within 24 business hours. For urgent issues, please contact our support team directly. Check out our documentation for instant answers to frequently asked questions.
          </p>
          <div className="mt-6 flex gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/docs">Documentation</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/features">Features</Link>
            </Button>
          </div>
        </div>

        {/* CTA Section */}
        <section className="text-center py-12 border-t border-border mt-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users verifying information with ClariFact today
          </p>
          <Button asChild size="lg">
            <Link href="/verify">Start Verifying</Link>
          </Button>
        </section>
      </div>
    </main>
  );
}
