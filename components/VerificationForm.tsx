'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { Upload, X } from 'lucide-react';

interface VerificationFormProps {
  type: 'text' | 'link' | 'image' | 'video';
  onResult: (result: any) => void;
}

export default function VerificationForm({ type, onResult }: VerificationFormProps) {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (type === 'image' && !selectedFile.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      if (type === 'video' && !selectedFile.type.startsWith('video/')) {
        alert('Please select a video file');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let payload: any = { type };

      if (type === 'text') {
        payload.content = text;
      } else if (type === 'link') {
        payload.url = url;
      } else if (type === 'image' || type === 'video') {
        if (!file) {
          alert(`Please select a ${type}`);
          setLoading(false);
          return;
        }
        payload.file = file;
      }

      // Mock API call - will be replaced with real backend
      const mockResult = generateMockResult(payload);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      onResult(mockResult);
    } catch (error) {
      console.error('Error verifying:', error);
      alert('Error during verification. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generateMockResult = (payload: any) => {
    const truthScores = [35, 52, 78, 91, 28, 65, 84];
    const randomScore = truthScores[Math.floor(Math.random() * truthScores.length)];
    
    return {
      truthScore: randomScore,
      verdict: randomScore > 66 ? 'likely_reliable' : randomScore > 33 ? 'suspicious' : 'likely_false',
      claims: [
        { text: 'Main claim detected', score: randomScore },
        { text: 'Secondary claim', score: Math.max(0, randomScore - 15) }
      ],
      analysis: 'AI analysis shows multiple evidence points. Cross-referenced with fact-checking databases and reliable sources.',
      sources: ['Wikipedia', 'Snopes', 'FactCheck.org', 'Reuters'],
      confidence: 85,
      processedAt: new Date().toISOString(),
      ...payload
    };
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-sm font-medium text-foreground block mb-2">
          {type === 'text' && 'Enter Text or Claim'}
          {type === 'link' && 'Enter URL'}
          {type === 'image' && 'Select Image'}
          {type === 'video' && 'Select Video'}
        </label>

        {type === 'text' && (
          <Textarea
            placeholder="Paste the text or claim you want to verify..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-32"
            disabled={loading}
          />
        )}

        {type === 'link' && (
          <Input
            type="url"
            placeholder="https://example.com/article"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
          />
        )}

        {(type === 'image' || type === 'video') && (
          <div className="space-y-2">
            <input
              ref={fileInputRef}
              type="file"
              accept={type === 'image' ? 'image/*' : 'video/*'}
              onChange={handleFileChange}
              className="hidden"
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              className="w-full border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground mt-1">
                {type === 'image' ? 'PNG, JPG, GIF up to 10MB' : 'MP4, WebM up to 100MB'}
              </p>
            </button>
            {file && (
              <div className="flex items-center justify-between bg-muted/30 p-3 rounded">
                <span className="text-sm text-foreground truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  disabled={loading}
                  className="text-muted-foreground hover:text-foreground transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={loading || (!text && !url && !file)}
      >
        {loading ? (
          <>
            <Spinner className="w-4 h-4 mr-2" />
            Verifying...
          </>
        ) : (
          'Verify Now'
        )}
      </Button>

      <div className="text-xs text-muted-foreground text-center">
        <p>Processing with AI verification engine</p>
      </div>
    </form>
  );
}
