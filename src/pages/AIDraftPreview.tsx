import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Edit3,
  Download,
  Send,
  ArrowLeft,
  Copy,
  RotateCcw,
  CheckCircle,
  Loader2,
  MessageSquare,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  List,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';

const sampleDraft = `SALE DEED

THIS DEED OF SALE is made and executed on this ___ day of March, 2026

BETWEEN

Mr. Suresh Patel, S/o Late Shri Ramesh Patel, aged about 52 years, residing at 456, Ring Road, Bangalore - 560001, Karnataka (hereinafter referred to as the "SELLER/VENDOR" which expression shall unless repugnant to the context or meaning thereof include his heirs, executors, administrators, legal representatives and assigns of the FIRST PART)

AND

Mr. Rajesh Kumar, S/o Shri Mohan Kumar, aged about 38 years, residing at 123, MG Road, Bangalore - 560001, Karnataka (hereinafter referred to as the "BUYER/PURCHASER" which expression shall unless repugnant to the context or meaning thereof include his heirs, executors, administrators, legal representatives and assigns of the SECOND PART)

WHEREAS the Seller is the absolute owner and in possession and enjoyment of the property bearing Survey No. SY-45/2, Plot No. 45, situated at Whitefield Layout, Bangalore Urban District, Karnataka - 560066, measuring 2400 Square Feet (hereinafter referred to as the "SCHEDULE PROPERTY").

AND WHEREAS the Seller has agreed to sell and the Buyer has agreed to purchase the Schedule Property for a total sale consideration of Rs. 48,00,000/- (Rupees Forty Eight Lakhs Only).

NOW THIS DEED WITNESSETH AS FOLLOWS:

1. That in consideration of a sum of Rs. 48,00,000/- (Rupees Forty Eight Lakhs Only) paid by the Buyer to the Seller, the receipt of which the Seller hereby acknowledges, the Seller doth hereby grant, convey, sell, transfer and assign the Schedule Property to the Buyer absolutely and forever.

2. That the Seller hereby declares and confirms that the Schedule Property is free from all encumbrances, charges, liens, mortgages, litigations, attachments, acquisitions, and claims of whatsoever nature.

3. That the Seller has the absolute right, title, interest, and authority to sell, convey and transfer the Schedule Property.

4. That the Seller shall put the Buyer in physical possession of the Schedule Property on or before the date of registration of this Sale Deed.

5. That the Buyer shall bear and pay all stamp duty, registration charges, and other incidental expenses in connection with this Sale Deed.

SCHEDULE OF PROPERTY:

All that piece and parcel of land bearing Survey No. SY-45/2, Plot No. 45, measuring 2400 Square Feet, situated at Whitefield Layout, Bangalore Urban District, State of Karnataka, PIN - 560066.

Bounded as follows:
East: Plot No. 46
West: 30 feet wide road
North: Plot No. 44
South: Plot No. 48

IN WITNESS WHEREOF, the parties hereto have signed this Sale Deed on the day, month and year first above written.

SELLER/VENDOR: ___________________
(Mr. Suresh Patel)

BUYER/PURCHASER: ___________________
(Mr. Rajesh Kumar)

WITNESSES:
1. ___________________
   Name:
   Address:

2. ___________________
   Name:
   Address:`;

const aiSuggestions = [
  { id: 1, type: 'improvement', text: 'Add a clause for dispute resolution mechanism (Arbitration)' },
  { id: 2, type: 'compliance', text: 'Include RERA compliance declaration for residential property' },
  { id: 3, type: 'missing', text: 'Add tax clearance certificate reference' },
  { id: 4, type: 'improvement', text: 'Consider adding indemnity clause for title defects' },
];

export function AIDraftPreview() {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(true);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [draftContent, setDraftContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [aiComment, setAiComment] = useState('');

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setGenerationProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsGenerating(false);
            setDraftContent(sampleDraft);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isGenerating]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/party-details')}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-zinc-900">AI Draft Preview</h1>
          <p className="text-zinc-500 text-sm">Review and edit the AI-generated document draft</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-100 text-emerald-700">
            <Sparkles className="h-3 w-3 mr-1" /> AI Generated
          </Badge>
        </div>
      </div>

      {/* Generation Progress */}
      {isGenerating && (
        <Card className="border-zinc-200">
          <CardContent className="p-8 text-center">
            <Loader2 className="h-12 w-12 text-emerald-600 mx-auto mb-4 animate-spin" />
            <h3 className="text-lg font-semibold text-zinc-900">Generating Your Document</h3>
            <p className="text-zinc-500 text-sm mt-1">AI is analyzing your inputs and drafting the document...</p>
            <div className="mt-4 max-w-sm mx-auto">
              <Progress value={generationProgress} className="h-2" />
              <p className="text-xs text-zinc-400 mt-2">{generationProgress}% complete</p>
            </div>
            <div className="mt-4 flex justify-center gap-2 text-xs text-zinc-400">
              <span>Analyzing land details...</span>
              <span>&middot;</span>
              <span>Verifying party information...</span>
              <span>&middot;</span>
              <span>Generating legal clauses...</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Draft Content */}
      {!isGenerating && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Draft */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="border-zinc-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Document Draft</CardTitle>
                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <>
                        <div className="flex items-center gap-1 border border-zinc-200 rounded-lg p-1">
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><Bold className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><Italic className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><Underline className="h-3 w-3" /></Button>
                          <Separator orientation="vertical" className="h-4" />
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><AlignLeft className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><AlignCenter className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><List className="h-3 w-3" /></Button>
                        </div>
                        <Button size="sm" onClick={() => setIsEditing(false)} className="bg-emerald-600 hover:bg-emerald-700">
                          <CheckCircle className="h-3 w-3 mr-1" /> Done
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                          <Edit3 className="h-3 w-3 mr-1" /> Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <Copy className="h-3 w-3 mr-1" /> Copy
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3 mr-1" /> Export
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Textarea
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                    className="min-h-96 font-mono text-sm leading-relaxed"
                    rows={30}
                  />
                ) : (
                  <div className="prose prose-sm max-w-none bg-zinc-50 rounded-lg p-6 border border-zinc-100">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-zinc-800 leading-relaxed">
                      {draftContent}
                    </pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* AI Sidebar */}
          <div className="space-y-4">
            <Card className="border-zinc-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  AI Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiSuggestions.map((suggestion) => (
                  <div key={suggestion.id} className="p-3 rounded-lg border border-zinc-100 hover:bg-zinc-50 transition-colors cursor-pointer">
                    <div className="flex items-start gap-2">
                      <Badge variant="outline" className="text-xs shrink-0">
                        {suggestion.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-zinc-600 mt-1.5">{suggestion.text}</p>
                    <Button variant="ghost" size="sm" className="mt-2 h-7 text-xs text-emerald-600 hover:text-emerald-700 p-0">
                      Apply suggestion
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-zinc-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-blue-600" />
                  Ask AI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Ask AI to modify the draft, add clauses, or explain sections..."
                  value={aiComment}
                  onChange={(e) => setAiComment(e.target.value)}
                  rows={3}
                  className="text-sm"
                />
                <Button size="sm" className="mt-2 w-full bg-blue-600 hover:bg-blue-700">
                  <Sparkles className="h-3 w-3 mr-1" /> Ask AI
                </Button>
              </CardContent>
            </Card>

            <Card className="border-zinc-200">
              <CardContent className="p-4 space-y-3">
                <Button variant="outline" size="sm" className="w-full">
                  <RotateCcw className="h-3 w-3 mr-1" /> Regenerate Draft
                </Button>
                <Button onClick={() => navigate('/document-review')} className="w-full bg-emerald-600 hover:bg-emerald-700" size="sm">
                  <Send className="h-3 w-3 mr-1" /> Submit for Review
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
