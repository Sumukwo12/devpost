'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { Shield, Upload, Link as LinkIcon, FileText } from 'lucide-react';
import VerificationForm from '@/components/VerificationForm';
import ResultCard from '@/components/ResultCard';
import Navigation from '@/components/Navigation';

export default function VerifyPage() {
  const [activeTab, setActiveTab] = useState<'text' | 'link' | 'image' | 'video'>('text');
  const [result, setResult] = useState<any>(null);

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Verify Information
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Submit text, links, images, or videos to check for misinformation and get a truth score
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {(['text', 'link', 'image', 'video'] as const).map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? 'default' : 'outline'}
              onClick={() => {
                setActiveTab(tab);
                setResult(null);
              }}
              className="flex items-center gap-2"
            >
              {tab === 'text' && <FileText className="w-4 h-4" />}
              {tab === 'link' && <LinkIcon className="w-4 h-4" />}
              {tab === 'image' && <Upload className="w-4 h-4" />}
              {tab === 'video' && <Upload className="w-4 h-4" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <VerificationForm
                type={activeTab}
                onResult={setResult}
              />
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {result ? (
              <ResultCard result={result} />
            ) : (
              <Card className="p-8 text-center border-dashed">
                <div className="bg-muted/20 rounded-lg p-12 mb-4">
                  {activeTab === 'text' && <FileText className="w-12 h-12 text-muted-foreground mx-auto" />}
                  {activeTab === 'link' && <LinkIcon className="w-12 h-12 text-muted-foreground mx-auto" />}
                  {(activeTab === 'image' || activeTab === 'video') && <Upload className="w-12 h-12 text-muted-foreground mx-auto" />}
                </div>
                <p className="text-muted-foreground">
                  {activeTab === 'text' && 'Enter text or a claim to verify'}
                  {activeTab === 'link' && 'Paste a URL to verify the link'}
                  {activeTab === 'image' && 'Upload an image to analyze and extract text'}
                  {activeTab === 'video' && 'Upload a video for analysis'}
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
