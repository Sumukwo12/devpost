'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, HelpCircle, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ResultCardProps {
  result: {
    truthScore: number;
    verdict: 'likely_reliable' | 'suspicious' | 'likely_false';
    claims: Array<{ text: string; score: number }>;
    analysis: string;
    sources: string[];
    confidence: number;
    processedAt: string;
    content?: string;
    url?: string;
  };
}

export default function ResultCard({ result }: ResultCardProps) {
  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'likely_reliable':
        return 'text-primary bg-primary/10';
      case 'suspicious':
        return 'text-accent bg-accent/10';
      case 'likely_false':
        return 'text-destructive bg-destructive/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const getVerdictLabel = (verdict: string) => {
    switch (verdict) {
      case 'likely_reliable':
        return 'Likely Reliable';
      case 'suspicious':
        return 'Suspicious';
      case 'likely_false':
        return 'Likely False';
      default:
        return 'Unknown';
    }
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case 'likely_reliable':
        return <CheckCircle className="w-6 h-6" />;
      case 'suspicious':
        return <HelpCircle className="w-6 h-6" />;
      case 'likely_false':
        return <AlertCircle className="w-6 h-6" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Truth Score Card */}
      <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Truth Score</p>
            <h2 className="text-5xl font-bold text-foreground">{result.truthScore}</h2>
            <p className="text-xs text-muted-foreground mt-2">Out of 100</p>
          </div>
          <div className={`p-4 rounded-full ${getVerdictColor(result.verdict)}`}>
            {getVerdictIcon(result.verdict)}
          </div>
        </div>

        {/* Score Bar */}
        <div className="mb-6">
          <div className="bg-border rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                result.verdict === 'likely_reliable'
                  ? 'bg-primary'
                  : result.verdict === 'suspicious'
                  ? 'bg-accent'
                  : 'bg-destructive'
              }`}
              style={{ width: `${result.truthScore}%` }}
            />
          </div>
        </div>

        {/* Verdict */}
        <div className="flex items-center gap-4">
          <Badge className={getVerdictColor(result.verdict)} variant="outline">
            {getVerdictLabel(result.verdict)}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {result.confidence}% confidence
          </span>
        </div>
      </Card>

      {/* Claims */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Detected Claims</h3>
        <div className="space-y-3">
          {result.claims.map((claim, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between p-4 bg-muted/30 rounded-lg"
            >
              <p className="text-sm text-foreground flex-1">{claim.text}</p>
              <span className="text-sm font-semibold text-primary ml-4">
                {claim.score}%
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Analysis */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">AI Analysis</h3>
        <p className="text-muted-foreground leading-relaxed">
          {result.analysis}
        </p>
      </Card>

      {/* Sources */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Referenced Sources</h3>
        <div className="flex flex-wrap gap-2">
          {result.sources.map((source, idx) => (
            <Badge key={idx} variant="secondary">
              {source}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Input Details */}
      {(result.content || result.url) && (
        <Card className="p-6 bg-muted/30">
          <h3 className="text-sm font-semibold text-foreground mb-3">Analyzed Content</h3>
          {result.content && (
            <p className="text-sm text-muted-foreground line-clamp-3">
              {result.content}
            </p>
          )}
          {result.url && (
            <p className="text-sm text-primary hover:underline truncate">
              {result.url}
            </p>
          )}
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline" className="flex-1 gap-2">
          <Share2 className="w-4 h-4" />
          Share Result
        </Button>
        <Button variant="outline" className="flex-1">
          Download Report
        </Button>
      </div>
    </div>
  );
}
