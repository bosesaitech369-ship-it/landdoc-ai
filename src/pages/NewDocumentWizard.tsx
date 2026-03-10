import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  MapPin,
  Users,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Gift,
  FileSignature,
  Home,
  Briefcase,
  Landmark,
  ScrollText,
  Scale,
  Stamp,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { DocumentType } from '@/types';

const documentTypes: { type: DocumentType; label: string; icon: React.ElementType; description: string }[] = [
  { type: 'sale_deed', label: 'Sale Deed', icon: FileSignature, description: 'Transfer of property ownership through sale' },
  { type: 'gift_deed', label: 'Gift Deed', icon: Gift, description: 'Transfer of property as a gift' },
  { type: 'lease_agreement', label: 'Lease Agreement', icon: Home, description: 'Lease or rental agreement for property' },
  { type: 'mortgage_deed', label: 'Mortgage Deed', icon: Landmark, description: 'Mortgage property as security for a loan' },
  { type: 'partition_deed', label: 'Partition Deed', icon: Briefcase, description: 'Division of jointly held property' },
  { type: 'power_of_attorney', label: 'Power of Attorney', icon: Scale, description: 'Authorize someone to act on your behalf' },
  { type: 'will', label: 'Will', icon: ScrollText, description: 'Declare how your property should be distributed' },
  { type: 'release_deed', label: 'Release Deed', icon: Stamp, description: 'Release rights or claims over a property' },
];

const wizardSteps = [
  { id: 1, title: 'Document Type', icon: FileText },
  { id: 2, title: 'Land Details', icon: MapPin },
  { id: 3, title: 'Party Details', icon: Users },
  { id: 4, title: 'AI Draft', icon: Sparkles },
];

export function NewDocumentWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedType, setSelectedType] = useState<DocumentType | null>(null);
  const navigate = useNavigate();

  const progress = (currentStep / wizardSteps.length) * 100;


  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Create New Document</h1>
        <p className="text-zinc-500 text-sm">Follow the steps to create your land document with AI assistance</p>
      </div>

      {/* Step Progress */}
      <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-zinc-200">
        {wizardSteps.map((step, idx) => (
          <div key={step.id} className="flex items-center gap-2 flex-1">
            <div
              className={cn(
                'h-10 w-10 rounded-full flex items-center justify-center shrink-0 transition-colors',
                step.id < currentStep
                  ? 'bg-emerald-600 text-white'
                  : step.id === currentStep
                  ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-500'
                  : 'bg-zinc-100 text-zinc-400'
              )}
            >
              {step.id < currentStep ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <step.icon className="h-5 w-5" />
              )}
            </div>
            <span className={cn('text-sm font-medium hidden sm:block', step.id === currentStep ? 'text-emerald-700' : 'text-zinc-400')}>
              {step.title}
            </span>
            {idx < wizardSteps.length - 1 && <div className="flex-1 h-px bg-zinc-200 ml-2" />}
          </div>
        ))}
      </div>
      <Progress value={progress} className="h-1.5" />

      {/* Step 1: Select Document Type */}
      {currentStep === 1 && (
        <Card className="border-zinc-200">
          <CardHeader>
            <CardTitle className="text-lg">Select Document Type</CardTitle>
            <CardDescription>Choose the type of land document you want to create</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {documentTypes.map((doc) => (
                <button
                  key={doc.type}
                  onClick={() => setSelectedType(doc.type)}
                  className={cn(
                    'flex flex-col items-center text-center p-4 rounded-xl border-2 transition-all hover:shadow-md',
                    selectedType === doc.type
                      ? 'border-emerald-500 bg-emerald-50 shadow-md'
                      : 'border-zinc-200 hover:border-zinc-300'
                  )}
                >
                  <div className={cn(
                    'h-12 w-12 rounded-xl flex items-center justify-center mb-3',
                    selectedType === doc.type ? 'bg-emerald-100' : 'bg-zinc-100'
                  )}>
                    <doc.icon className={cn('h-6 w-6', selectedType === doc.type ? 'text-emerald-600' : 'text-zinc-500')} />
                  </div>
                  <span className="font-medium text-sm text-zinc-900">{doc.label}</span>
                  <span className="text-xs text-zinc-500 mt-1">{doc.description}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-end mt-6">
              <Button
                onClick={() => setCurrentStep(2)}
                disabled={!selectedType}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Continue to Land Details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Redirect to Land Details */}
      {currentStep === 2 && (
        <Card className="border-zinc-200">
          <CardContent className="p-12 text-center">
            <MapPin className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-zinc-900">Land Details</h3>
            <p className="text-zinc-500 mt-2">Provide details about the land property</p>
            <div className="flex justify-center gap-3 mt-6">
              <Button variant="outline" onClick={() => setCurrentStep(1)}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button onClick={() => navigate('/land-details')} className="bg-emerald-600 hover:bg-emerald-700">
                Enter Land Details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
