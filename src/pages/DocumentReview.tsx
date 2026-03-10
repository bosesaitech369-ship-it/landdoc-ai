import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Shield,
  FileText,
  User,
  MapPin,
  ArrowLeft,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Clock,
  Eye,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const verificationChecks = [
  { id: 1, label: 'Document format compliance', status: 'pass', detail: 'Format meets Karnataka Registration Act requirements' },
  { id: 2, label: 'Party KYC verification', status: 'pass', detail: 'All parties have verified Aadhaar and PAN' },
  { id: 3, label: 'Land title verification', status: 'pass', detail: 'Title chain verified for last 30 years' },
  { id: 4, label: 'Encumbrance check', status: 'pass', detail: 'No pending encumbrances found' },
  { id: 5, label: 'Market value validation', status: 'warning', detail: 'Market value is 5% below guidance value - please verify' },
  { id: 6, label: 'Legal clause completeness', status: 'pass', detail: 'All mandatory clauses included' },
  { id: 7, label: 'Witness requirements', status: 'pending', detail: 'Awaiting witness details completion' },
  { id: 8, label: 'Stamp duty computation', status: 'pass', detail: 'Stamp duty calculated as per Karnataka Stamp Act' },
];

const reviewComments = [
  { id: 1, author: 'AI Reviewer', time: '2 hours ago', comment: 'Document structure and mandatory clauses look good. Recommend adding dispute resolution clause.', type: 'suggestion' },
  { id: 2, author: 'System', time: '1 hour ago', comment: 'KYC verification completed for all parties.', type: 'info' },
];

export function DocumentReview() {
  const navigate = useNavigate();
  const [reviewNote, setReviewNote] = useState('');

  const passCount = verificationChecks.filter((c) => c.status === 'pass').length;
  const totalChecks = verificationChecks.length;
  const score = Math.round((passCount / totalChecks) * 100);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/ai-draft')}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-zinc-900">Document Review</h1>
          <p className="text-zinc-500 text-sm">Sale Deed - Plot #45, Whitefield</p>
        </div>
        <Badge className="bg-yellow-100 text-yellow-700">
          <Clock className="h-3 w-3 mr-1" /> Under Review
        </Badge>
      </div>

      {/* Review Score */}
      <Card className="border-zinc-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="h-24 w-24 rounded-full border-8 border-emerald-200 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-600">{score}%</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-zinc-900">Verification Score</h3>
              <p className="text-sm text-zinc-500 mt-1">{passCount} of {totalChecks} checks passed</p>
              <Progress value={score} className="h-2 mt-3" />
              <div className="flex items-center gap-4 mt-3">
                <span className="flex items-center gap-1 text-xs text-emerald-600">
                  <CheckCircle className="h-3 w-3" /> {passCount} Passed
                </span>
                <span className="flex items-center gap-1 text-xs text-amber-600">
                  <AlertTriangle className="h-3 w-3" /> {verificationChecks.filter((c) => c.status === 'warning').length} Warnings
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <Clock className="h-3 w-3" /> {verificationChecks.filter((c) => c.status === 'pending').length} Pending
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="verification" className="space-y-4">
        <TabsList>
          <TabsTrigger value="verification">Verification Checks</TabsTrigger>
          <TabsTrigger value="summary">Document Summary</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
        </TabsList>

        <TabsContent value="verification" className="space-y-3">
          {verificationChecks.map((check) => (
            <Card key={check.id} className="border-zinc-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {check.status === 'pass' && <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />}
                  {check.status === 'warning' && <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />}
                  {check.status === 'fail' && <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />}
                  {check.status === 'pending' && <Clock className="h-5 w-5 text-zinc-400 mt-0.5 shrink-0" />}
                  <div className="flex-1">
                    <p className="font-medium text-sm text-zinc-900">{check.label}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{check.detail}</p>
                  </div>
                  <Badge variant="outline" className={
                    check.status === 'pass' ? 'text-emerald-600 border-emerald-200' :
                    check.status === 'warning' ? 'text-amber-600 border-amber-200' :
                    check.status === 'pending' ? 'text-zinc-400 border-zinc-200' :
                    'text-red-600 border-red-200'
                  }>
                    {check.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="summary">
          <Card className="border-zinc-200">
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-zinc-900 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-zinc-400" /> Document Info
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-zinc-500">Type</span><span>Sale Deed</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">Created</span><span>Jan 15, 2026</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">Last Updated</span><span>Mar 10, 2026</span></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-zinc-900 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-zinc-400" /> Property
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-zinc-500">Survey No.</span><span>SY-45/2</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">Area</span><span>2,400 Sq.Ft.</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">Value</span><span>Rs. 48,00,000</span></div>
                  </div>
                </div>
              </div>
              <Separator />
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-zinc-900 flex items-center gap-2">
                  <User className="h-4 w-4 text-zinc-400" /> Parties
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-blue-50 border border-blue-100">
                    <Badge className="bg-blue-100 text-blue-700 mb-1">Buyer</Badge>
                    <p className="font-medium text-sm">Rajesh Kumar</p>
                    <p className="text-xs text-zinc-500">Aadhaar: XXXX-XXXX-1234</p>
                  </div>
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-100">
                    <Badge className="bg-amber-100 text-amber-700 mb-1">Seller</Badge>
                    <p className="font-medium text-sm">Suresh Patel</p>
                    <p className="text-xs text-zinc-500">Aadhaar: XXXX-XXXX-5678</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comments" className="space-y-4">
          {reviewComments.map((comment) => (
            <Card key={comment.id} className="border-zinc-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-zinc-100 flex items-center justify-center">
                    {comment.type === 'suggestion' ? <AlertTriangle className="h-4 w-4 text-emerald-600" /> : <Shield className="h-4 w-4 text-blue-600" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{comment.author}</span>
                      <span className="text-xs text-zinc-400">{comment.time}</span>
                    </div>
                    <p className="text-sm text-zinc-600 mt-1">{comment.comment}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="border-zinc-200">
            <CardContent className="p-4">
              <Textarea
                placeholder="Add a review comment..."
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                  <MessageSquare className="h-3 w-3 mr-1" /> Add Comment
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <Card className="border-zinc-200 bg-zinc-50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => navigate('/ai-draft')}>
                <Eye className="h-4 w-4 mr-1" /> View Draft
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                <ThumbsDown className="h-4 w-4 mr-1" /> Reject
              </Button>
              <Button onClick={() => navigate('/stamp-duty')} className="bg-emerald-600 hover:bg-emerald-700">
                <ThumbsUp className="h-4 w-4 mr-1" /> Approve & Continue
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
