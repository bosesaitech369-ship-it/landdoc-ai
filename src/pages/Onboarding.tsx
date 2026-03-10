import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Shield, CheckCircle, ArrowRight, Upload, User, Phone, Mail, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import type { UserRole } from '@/types';

const steps = [
  { id: 1, title: 'Welcome', description: 'Get started with LandDoc AI' },
  { id: 2, title: 'Personal Info', description: 'Tell us about yourself' },
  { id: 3, title: 'KYC Verification', description: 'Verify your identity' },
  { id: 4, title: 'Complete', description: 'You\'re all set!' },
];

export function Onboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [role, setRole] = useState<UserRole>('individual');
  const navigate = useNavigate();

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <FileText className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold text-zinc-900">LandDoc</span>
            <span className="text-2xl font-bold text-emerald-600">AI</span>
          </div>
          <p className="text-zinc-500 text-sm">AI-Powered Land Document Management</p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step.id < currentStep
                      ? 'bg-emerald-600 text-white'
                      : step.id === currentStep
                      ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-600'
                      : 'bg-zinc-100 text-zinc-400'
                  }`}
                >
                  {step.id < currentStep ? <CheckCircle className="h-5 w-5" /> : step.id}
                </div>
                <span className={`text-xs mt-1 hidden sm:block ${step.id === currentStep ? 'text-emerald-700 font-medium' : 'text-zinc-400'}`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-lg border-zinc-200">
          {/* Step 1: Welcome */}
          {currentStep === 1 && (
            <>
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl">Welcome to LandDoc AI</CardTitle>
                <CardDescription className="text-base">
                  Simplify your land document management with AI-powered automation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <FileText className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-sm text-zinc-900">AI Drafting</h3>
                    <p className="text-xs text-zinc-500 mt-1">Generate legal documents instantly with AI</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-sm text-zinc-900">Verification</h3>
                    <p className="text-xs text-zinc-500 mt-1">Verify documents and parties securely</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-purple-50 border border-purple-100">
                    <CreditCard className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-sm text-zinc-900">Registration</h3>
                    <p className="text-xs text-zinc-500 mt-1">Calculate stamp duty and schedule registration</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium">Select your role</Label>
                  <RadioGroup value={role} onValueChange={(v) => setRole(v as UserRole)} className="grid grid-cols-2 gap-3">
                    {[
                      { value: 'individual', label: 'Individual', desc: 'Property buyer/seller' },
                      { value: 'advocate', label: 'Advocate', desc: 'Legal professional' },
                      { value: 'registrar', label: 'Registrar', desc: 'Government official' },
                      { value: 'admin', label: 'Admin', desc: 'Organization admin' },
                    ].map((r) => (
                      <div key={r.value} className="relative">
                        <RadioGroupItem value={r.value} id={r.value} className="peer sr-only" />
                        <Label
                          htmlFor={r.value}
                          className="flex flex-col p-3 rounded-lg border-2 border-zinc-200 cursor-pointer peer-data-[state=checked]:border-emerald-500 peer-data-[state=checked]:bg-emerald-50 hover:bg-zinc-50 transition-colors"
                        >
                          <span className="font-medium text-sm">{r.label}</span>
                          <span className="text-xs text-zinc-500">{r.desc}</span>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <Button onClick={() => setCurrentStep(2)} className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </>
          )}

          {/* Step 2: Personal Info */}
          {currentStep === 2 && (
            <>
              <CardHeader>
                <CardTitle className="text-xl">Personal Information</CardTitle>
                <CardDescription>Please provide your basic details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                      <Input id="firstName" placeholder="Rajesh" className="pl-10" defaultValue="Rajesh" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Kumar" defaultValue="Kumar" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                    <Input id="email" type="email" placeholder="rajesh@email.com" className="pl-10" defaultValue="rajesh.kumar@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                    <Input id="phone" placeholder="+91 98765 43210" className="pl-10" defaultValue="+91 98765 43210" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123, MG Road, Bangalore" defaultValue="123, MG Road, Bangalore" />
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setCurrentStep(1)} className="flex-1">Back</Button>
                  <Button onClick={() => setCurrentStep(3)} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 3: KYC */}
          {currentStep === 3 && (
            <>
              <CardHeader>
                <CardTitle className="text-xl">KYC Verification</CardTitle>
                <CardDescription>Verify your identity with Aadhaar and PAN</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="aadhaar">Aadhaar Number</Label>
                  <Input id="aadhaar" placeholder="XXXX-XXXX-XXXX" defaultValue="1234-5678-9012" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pan">PAN Number</Label>
                  <Input id="pan" placeholder="ABCDE1234F" defaultValue="ABCDE1234F" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border-2 border-dashed border-zinc-300 rounded-lg p-6 text-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/50 transition-colors">
                    <Upload className="h-8 w-8 text-zinc-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-zinc-700">Upload Aadhaar</p>
                    <p className="text-xs text-zinc-400 mt-1">PDF, JPG or PNG</p>
                  </div>
                  <div className="border-2 border-dashed border-zinc-300 rounded-lg p-6 text-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/50 transition-colors">
                    <Upload className="h-8 w-8 text-zinc-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-zinc-700">Upload PAN Card</p>
                    <p className="text-xs text-zinc-400 mt-1">PDF, JPG or PNG</p>
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3">
                  <p className="text-xs text-blue-700">
                    <Shield className="inline h-3 w-3 mr-1" />
                    Your documents are encrypted and securely stored. We comply with all data protection regulations.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setCurrentStep(2)} className="flex-1">Back</Button>
                  <Button onClick={() => setCurrentStep(4)} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                    Verify & Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 4: Complete */}
          {currentStep === 4 && (
            <>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle className="h-10 w-10 text-emerald-600" />
                </div>
                <CardTitle className="text-2xl">You're All Set!</CardTitle>
                <CardDescription className="text-base">
                  Your account has been created and KYC verification is in progress.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-zinc-200 p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Name</span>
                    <span className="font-medium">Rajesh Kumar</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Role</span>
                    <span className="font-medium capitalize">{role}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">KYC Status</span>
                    <span className="text-emerald-600 font-medium">Verified</span>
                  </div>
                </div>

                <Button onClick={() => navigate('/dashboard')} className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
